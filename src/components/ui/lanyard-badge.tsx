"use client"

import * as React from "react"

/**
 * Lanyard Badge — an event/identity badge hanging from a patterned lanyard.
 *
 * Two strands come down from above the frame and meet at a side-release
 * buckle; a short strap and a ring hold the card. The strap is a verlet rope
 * drawn as a textured ribbon on a 2D canvas (the ornament, script line and
 * label are generated procedurally). The card is real HTML turned in 3D with
 * CSS, so both faces can hold arbitrary React nodes or use the built-in design.
 *
 * Drag the card and the strap pulls taut; flick it sideways and it spins on
 * the ring; tap it (or press Enter) to flip it over.
 */

export interface LanyardBadgeProps {
  /** Card front. Replaces the built-in front entirely. */
  front?: React.ReactNode
  /** Card back. Replaces the built-in back entirely. */
  back?: React.ReactNode
  /** Built-in front: the main title. */
  title?: string
  /** Built-in front: the line under the title. */
  subtitle?: string
  /** Built-in back: the wearer's name. */
  name?: string
  /** Built-in back: the wearer's role. */
  role?: string
  /** Script line printed along the strap. */
  strapText?: string
  /** Condensed label printed along the strap, between the script lines. */
  strapLabel?: string
  /** Optional transparent logo URL rendered as a subtle monochrome watermark on the strap. */
  strapLogoUrl?: string
  /** Strap colour, #rrggbb. */
  strapColor?: string
  /** Ornament and print colour, on the strap and the built-in card. */
  inkColor?: string
  /** Built-in card stock colour. */
  cardColor?: string
  /** Show the flip toggle button. */
  flipButton?: boolean
  /** Position of the built-in flip toggle button. */
  flipButtonPosition?: "top-right" | "bottom-center"
  /** Custom labels for the flip toggle button. */
  flipLabels?: { showBack: string; showFront: string }
  /** Controls shadows and flip button contrast for dark or light canvas backgrounds. */
  surfaceTone?: "dark" | "light"
  /** Space reserved below the hanging card (px) before pulling buckle upward. */
  bottomReserve?: number
  /** Card width in px. Height follows at 3:2, strap width at a tenth. */
  cardWidth?: number
  /** Root height. A definite length — never a percentage. */
  height?: string
  /** Pause physics and canvas animation loop when visually occluded. */
  paused?: boolean
  /** Extra root class names. */
  className?: string
}

// #region physics
export type Pt = { x: number; y: number; px: number; py: number; w: number }
export type Link = [number, number, number]
export type Spin = { a: number; v: number }

/** Verlet step. `w` is inverse mass; 0 pins a point in place. */
export function integrate(pts: Pt[], dt: number, gravity: number, damping: number) {
  for (const p of pts) {
    if (!p.w) continue
    const vx = (p.x - p.px) * damping
    const vy = (p.y - p.py) * damping
    p.px = p.x
    p.py = p.y
    p.x += vx
    p.y += vy + gravity * dt * dt
  }
}

/** Relax distance constraints, heavier points moving less. */
export function solve(pts: Pt[], links: Link[], iterations: number) {
  for (let k = 0; k < iterations; k++) {
    for (const [i, j, rest] of links) {
      const a = pts[i]
      const b = pts[j]
      const ws = a.w + b.w
      if (!ws) continue
      const dx = b.x - a.x
      const dy = b.y - a.y
      const d = Math.hypot(dx, dy) || 1e-6
      const f = (d - rest) / (d * ws)
      a.x += dx * f * a.w
      a.y += dy * f * a.w
      b.x -= dx * f * b.w
      b.y -= dy * f * b.w
    }
  }
}

/**
 * The card's turn on the ring. The strap's own twist is the spring pulling it
 * back to `target`; `drive` is whatever is twisting it right now.
 */
export function spinStep(s: Spin, target: number, dt: number, drive: number) {
  s.v += (-(s.a - target) * 18 - s.v * 3.2 + drive) * dt
  s.a += s.v * dt
}

/** How far the card swings from hanging straight down, in radians. Right is positive. */
export function swingAngle(top: Pt, bottom: Pt) {
  return Math.atan2(bottom.x - top.x, bottom.y - top.y)
}
// #endregion

const DISPLAY = '"Archivo Black", "Anton", "Arial Narrow", Impact, sans-serif'
const SCRIPT = '"Segoe Script", "Brush Script MT", "Snell Roundhand", cursive'

/** Creates a monochrome ink-tinted copy of a transparent logo for subtle strap watermarks. */
function makeTintedLogo(img: HTMLImageElement, ink: string): HTMLCanvasElement | null {
  if (!img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return null
  const t = document.createElement("canvas")
  const size = 96
  t.width = size
  t.height = size
  const tctx = t.getContext("2d")
  if (!tctx) return null
  const scale = Math.min(size / img.naturalWidth, size / img.naturalHeight)
  const w = img.naturalWidth * scale
  const h = img.naturalHeight * scale
  tctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h)
  tctx.globalCompositeOperation = "source-in"
  tctx.fillStyle = ink
  tctx.fillRect(0, 0, size, size)
  return t
}

/**
 * The printed strap, `length` css px long, laid out along the canvas height so
 * each rope segment can crop its own slice. Returns a canvas in device px.
 */
function makeStrap(
  length: number,
  width: number,
  dpr: number,
  opts: { color: string; ink: string; text: string; label: string; logoImg?: HTMLImageElement | null; plain?: boolean },
) {
  const c = document.createElement("canvas")
  c.width = Math.max(1, Math.round(width * dpr))
  c.height = Math.max(1, Math.round(length * dpr))
  const ctx = c.getContext("2d")!
  // strap space: x runs down the strap, y runs across it
  ctx.setTransform(0, dpr, -dpr, 0, c.width, 0)
  ctx.fillStyle = opts.color
  ctx.fillRect(0, 0, length, width)
  ctx.strokeStyle = ctx.fillStyle = opts.ink

  if (!opts.plain) {
    const tinted = opts.logoImg ? makeTintedLogo(opts.logoImg, opts.ink) : null
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, length, width)
    ctx.clip()
    ctx.textBaseline = "middle"
    const scriptFont = "400 " + Math.round(width * 0.5) + "px " + SCRIPT
    const labelFont = "700 " + Math.round(width * 0.34) + "px " + DISPLAY
    ctx.font = scriptFont
    const scriptW = ctx.measureText(opts.text).width
    ctx.font = labelFont
    const labelW = ctx.measureText(opts.label).width
    const gap = width * 0.65
    let x = width * 0.35
    let flip = 1
    while (x < length) {
      if (tinted) {
        ctx.save()
        ctx.globalAlpha = 0.28
        ctx.translate(x + width * 0.9, width * (0.5 + flip * 0.14))
        ctx.rotate(flip * 0.25)
        const s = width * 1.25
        ctx.drawImage(tinted, -s / 2, -s / 2, s, s)
        ctx.restore()
        x += width * 2.1
      }
      ctx.globalAlpha = 0.95
      ctx.font = scriptFont
      ctx.fillText(opts.text, x, width * 0.52)
      x += scriptW + gap
      if (opts.label) {
        ctx.font = labelFont
        ctx.fillText("-  " + opts.label + "  -", x, width * 0.53)
        x += labelW + ctx.measureText("-    -").width + gap
      }
      flip = -flip
    }
    ctx.restore()
  }

  // woven edges catch a little light
  ctx.globalAlpha = 0.35
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(0, 1.5)
  ctx.lineTo(length, 1.5)
  ctx.moveTo(0, width - 1.5)
  ctx.lineTo(length, width - 1.5)
  ctx.stroke()
  return c
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const h = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener("change", h)
    return () => mq.removeEventListener("change", h)
  }, [])
  return reduced
}

const OCT_VERTICES = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2 + Math.PI / 8
  return `${(Math.cos(a) * 66).toFixed(1)},${(Math.sin(a) * 66).toFixed(1)}`
}).join(" ")

export function EnterpriseBlueprint({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const spokes = Array.from({ length: 8 }, (_, i) => i * 45)
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15)
  return (
    <svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" strokeWidth={1.35} className={className} style={style} aria-hidden="true">
      {/* Concentric architecture layers */}
      <circle r={95} />
      <circle r={80} strokeDasharray="6 4" />
      <polygon points={OCT_VERTICES} />
      <circle r={42} />
      <circle r={18} strokeDasharray="3 3" />

      {/* Outer calibration ticks */}
      {ticks.map((a) => (
        <line key={"t" + a} x1={0} y1={-95} x2={0} y2={a % 45 === 0 ? -87 : -91} transform={"rotate(" + a + ")"} />
      ))}

      {/* Orthogonal & diagonal system bus traces + BPMN diamond nodes */}
      {spokes.map((a) => (
        <g key={"s" + a} transform={"rotate(" + a + ")"}>
          <line x1={0} y1={-18} x2={0} y2={-95} />
          <polygon points="0,-84 4.5,-79.5 0,-75 -4.5,-79.5" fill="currentColor" stroke="none" />
          <circle cx={0} cy={-42} r={2.4} fill="currentColor" stroke="none" />
        </g>
      ))}

      {/* Core enterprise diamond */}
      <polygon points="0,-9 9,0 0,9 -9,0" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function ProcessFlowVector({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 200" fill="none" stroke="currentColor" strokeWidth={1.4} className={className} style={style} aria-hidden="true">
      {/* Process mining start diamond node */}
      <polygon points="12,4 18,10 12,16 6,10" />
      <line x1={12} y1={16} x2={12} y2={188} strokeDasharray="5 3" />
      {/* Intermediate gateway nodes */}
      <circle cx={12} cy={64} r={2.2} fill="currentColor" stroke="none" />
      <rect x={9.5} y={124} width={5} height={5} transform="rotate(45 12 126.5)" fill="currentColor" stroke="none" />
      {/* Directional flow chevrons */}
      <path d="M5 178 L12 186 L19 178 M6 188 L12 195 L18 188" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function LanyardBadge({
  front,
  back,
  title = "Laboratory of System Enterprise",
  subtitle = "Jurusan Sistem Informasi · FTI UNAND",
  name = "Tim Asisten Lab",
  role = "EA · ERP · Process Mining",
  strapText = "laboratory of system",
  strapLabel = "LSE UNAND",
  strapLogoUrl,
  strapColor = "#722F37",
  inkColor = "#D8C398",
  cardColor = "#FAF5EA",
  flipButton = true,
  flipButtonPosition = "top-right",
  flipLabels = { showBack: "Lihat Belakang", showFront: "Lihat Depan" },
  surfaceTone = "dark",
  bottomReserve = 64,
  cardWidth = 240,
  height = "100dvh",
  paused = false,
  className = "",
}: LanyardBadgeProps) {
  const rootRef = React.useRef<HTMLElement | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const cardRef = React.useRef<HTMLDivElement | null>(null)
  const innerRef = React.useRef<HTMLDivElement | null>(null)
  const reduced = usePrefersReducedMotion()
  const flipRef = React.useRef<() => void>(() => {})
  const pausedRef = React.useRef(paused)
  const syncPausedRef = React.useRef<() => void>(() => {})

  // Mirrors the 3D turn for UI labels and survives effect re-initialization
  const [showBack, setShowBack] = React.useState(false)
  const backRef = React.useRef(showBack)
  backRef.current = showBack

  const cw = cardWidth
  const ch = Math.round(cardWidth * 1.5)
  const ringR = Math.max(7, Math.round(cw * 0.036))
  const clipH = Math.round(cw * 0.1)

  const look = React.useRef({ strapText, strapLabel, strapLogoUrl, strapColor, inkColor })
  look.current = { strapText, strapLabel, strapLogoUrl, strapColor, inkColor }
  const lookKey = [strapText, strapLabel, strapLogoUrl ?? "", strapColor, inkColor].join("|")

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const card = cardRef.current
    const inner = innerRef.current
    const ctx = canvas?.getContext("2d")
    if (!root || !canvas || !card || !inner || !ctx) return

    let disposed = false
    let logoImg: HTMLImageElement | null = null

    const sw = Math.max(14, Math.round(cw * 0.1))
    const lowLen = sw * 2.2
    const arm = ringR * 2 + clipH + ch * 0.55
    const N = 14

    let pts: Pt[] = []
    let links: Link[] = []
    let left: number[] = []
    let right: number[] = []
    let low: number[] = []
    let iB = 0
    let iT = 0
    let iC = 0
    let strandRest = 1
    let dpr = 1
    let W = 1
    let H = 1
    let strapTex: HTMLCanvasElement | null = null
    let plainTex: HTMLCanvasElement | null = null
    const spin: Spin = { a: 0, v: 0 }
    let spinTarget = backRef.current ? Math.PI : 0
    spin.a = spinTarget

    const add = (x: number, y: number, w: number) => {
      pts.push({ x, y, px: x, py: y, w })
      return pts.length - 1
    }
    const strand = (from: number, to: number, n: number, slack: number) => {
      const a = pts[from]
      const b = pts[to]
      const rest = (Math.hypot(b.x - a.x, b.y - a.y) * slack) / n
      const ids = [from]
      for (let i = 1; i < n; i++) ids.push(add(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n, 1))
      ids.push(to)
      for (let i = 0; i < n; i++) links.push([ids[i], ids[i + 1], rest])
      return { ids, rest }
    }

    const rebuildTextures = () => {
      const c = look.current
      const opts = { color: c.strapColor, ink: c.inkColor, text: c.strapText, label: c.strapLabel, logoImg }
      strapTex = makeStrap(strandRest * N + 4, sw, dpr, opts)
      plainTex = makeStrap(lowLen + 4, sw * 0.8, dpr, { ...opts, plain: true })
    }

    if (look.current.strapLogoUrl) {
      const img = new Image()
      logoImg = img
      img.onload = () => {
        if (disposed || !strapTex) return
        rebuildTextures()
        draw()
      }
      img.src = look.current.strapLogoUrl
    }

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = Math.max(1, root.clientWidth)
      H = Math.max(1, root.clientHeight)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)

      pts = []
      links = []
      const cx = W / 2
      const spread = Math.min(W * 0.16, cw * 0.55)
      const top = -sw * 2
      // Keep the hanging card safely between the top anchor/navbar and the bottom control
      const bY = Math.max(H * 0.14, Math.min(H * 0.38, H - (lowLen + ringR * 2 + clipH + ch) - bottomReserve))

      const aL = add(cx - spread, top, 0)
      iB = add(cx, bY, 1.4)
      const l = strand(aL, iB, N, 1.03)
      const aR = add(cx + spread, top, 0)
      const r = strand(aR, iB, N, 1.03)
      iT = add(cx, bY + lowLen, 0.8)
      const lo = strand(iB, iT, 3, 1)
      iC = add(cx, bY + lowLen + arm, 0.25)
      links.push([iT, iC, arm])
      left = l.ids
      right = r.ids
      low = lo.ids
      strandRest = l.rest

      rebuildTextures()

      if (reduced) {
        for (let i = 0; i < 900; i++) {
          integrate(pts, STEP, GRAVITY, 0.98)
          solve(pts, links, ITER)
        }
      } else {
        // Gentle entrance motion so the badge feels responsive when revealed
        pts[iC].x += cw * 0.42
        pts[iC].px = pts[iC].x - 1.5
        spin.v = 4.2
      }
    }

    const STEP = 1 / 120
    const GRAVITY = 2400
    const ITER = 18

    // ---- drawing ---------------------------------------------------------
    const ribbon = (ids: number[], tex: HTMLCanvasElement, rest: number, light: number) => {
      const Wt = tex.width
      for (let i = 0; i < ids.length - 1; i++) {
        const a = pts[ids[i]]
        const b = pts[ids[i + 1]]
        const dx = (b.x - a.x) * dpr
        const dy = (b.y - a.y) * dpr
        const len = Math.hypot(dx, dy) || 1e-6
        const tx = dx / len
        const ty = dy / len
        const nx = ty
        const ny = -tx
        const v0 = i * rest * dpr
        const dv = rest * dpr
        const k = len / dv
        ctx.setTransform(nx, ny, tx * k, ty * k, a.x * dpr - (nx * Wt) / 2 - tx * k * v0, a.y * dpr - (ny * Wt) / 2 - ty * k * v0)
        const src = Math.min(dv + 1.5, tex.height - v0)
        if (src > 0) ctx.drawImage(tex, 0, v0, Wt, src, 0, v0, Wt, src)
        const shade = 0.22 * (1 - Math.max(0, nx * light))
        ctx.fillStyle = "rgba(0,0,0," + shade.toFixed(3) + ")"
        ctx.fillRect(0, v0, Wt, dv + 1)
      }
    }

    const metal = (x0: number, y0: number, x1: number, y1: number) => {
      const g = ctx.createLinearGradient(x0, y0, x1, y1)
      g.addColorStop(0, "#FAF5EA")
      g.addColorStop(0.45, "#D8C398")
      g.addColorStop(0.55, "#9A8767")
      g.addColorStop(1, "#EFDFBB")
      return g
    }

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (!strapTex || !plainTex) return
      ctx.imageSmoothingEnabled = true
      ribbon(left, strapTex, strandRest, -1)
      ribbon(right, strapTex, strandRest, 1)
      ribbon(low, plainTex, lowLen / 3, 0)

      // Side-release buckle aligned with the lower strap segment
      const B = pts[iB]
      const T = pts[iT]
      const ang = Math.atan2(T.x - B.x, T.y - B.y)
      const u = sw / 20
      ctx.setTransform(dpr, 0, 0, dpr, B.x * dpr, B.y * dpr)
      ctx.rotate(-ang)
      ctx.shadowColor = "rgba(0,0,0,0.35)"
      ctx.shadowBlur = 6 * dpr
      ctx.shadowOffsetY = 2 * dpr
      ctx.fillStyle = metal(-16 * u, 0, 16 * u, 0)
      ctx.beginPath()
      ctx.roundRect(-15 * u, -14 * u, 30 * u, 17 * u, 3 * u)
      ctx.fill()
      ctx.beginPath()
      ctx.roundRect(-11 * u, 1 * u, 22 * u, 15 * u, [2 * u, 2 * u, 6 * u, 6 * u])
      ctx.fill()
      ctx.shadowColor = "transparent"
      ctx.fillStyle = "rgba(40,22,25,0.55)"
      ctx.fillRect(-10 * u, -9 * u, 20 * u, 2.2 * u)
      ctx.fillRect(-5 * u, 6 * u, 10 * u, 3 * u)
      ctx.strokeStyle = "rgba(255,255,255,0.65)"
      ctx.lineWidth = 0.8 * u
      ctx.beginPath()
      ctx.moveTo(-13 * u, -12.5 * u)
      ctx.lineTo(13 * u, -12.5 * u)
      ctx.stroke()

      // Split ring
      ctx.setTransform(dpr, 0, 0, dpr, T.x * dpr, (T.y + ringR * 0.8) * dpr)
      ctx.lineWidth = Math.max(2.5, ringR * 0.38)
      ctx.strokeStyle = metal(-ringR, -ringR, ringR, ringR)
      ctx.beginPath()
      ctx.arc(0, 0, ringR, 0, Math.PI * 2)
      ctx.stroke()
    }

    const place = () => {
      const T = pts[iT]
      const C = pts[iC]
      const swing = swingAngle(T, C)
      card.style.transform =
        "translate3d(" + (T.x - cw / 2).toFixed(2) + "px," + (T.y + ringR).toFixed(2) + "px,0) rotate(" + (-swing).toFixed(4) + "rad)"
      inner.style.transform = "perspective(1100px) rotateY(" + spin.a.toFixed(4) + "rad)"
      const edge = 1 - Math.abs(Math.cos(spin.a))
      inner.style.setProperty("--lyd-dim", (edge * 0.5).toFixed(3))
      inner.style.setProperty("--lyd-shine", (50 + Math.sin(spin.a) * 70 + swing * 90).toFixed(1) + "%")
    }

    // ---- interaction -----------------------------------------------------
    type Drag = { id: number; ox: number; oy: number; tx: number; ty: number; sx: number; sy: number; moved: boolean }
    let drag: Drag | null = null
    const local = (e: PointerEvent) => {
      const r = root.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top]
    }
    const flip = () => {
      spinTarget = spinTarget === 0 ? Math.PI : 0
      setShowBack(spinTarget !== 0)
    }
    flipRef.current = flip

    const onDown = (e: PointerEvent) => {
      if (e.button > 0) return
      const [x, y] = local(e)
      const T = pts[iT]
      drag = { id: e.pointerId, ox: T.x - x, oy: T.y - y, tx: T.x, ty: T.y, sx: x, sy: y, moved: false }
      pts[iT].w = 0
      card.setPointerCapture(e.pointerId)
      card.style.cursor = "grabbing"
    }
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      const [x, y] = local(e)
      drag.tx = x + drag.ox
      drag.ty = y + drag.oy
      if (Math.hypot(x - drag.sx, y - drag.sy) > 5) drag.moved = true
    }
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      if (!drag.moved) flip()
      drag = null
      pts[iT].w = 0.8
      card.style.cursor = "grab"
    }
    card.addEventListener("pointerdown", onDown)
    card.addEventListener("pointermove", onMove)
    card.addEventListener("pointerup", onUp)
    card.addEventListener("pointercancel", onUp)

    // ---- loop (automatically pauses when scrolled offscreen or tab hidden) -
    let raf = 0
    let acc = 0
    let last = performance.now()
    let t = 0
    let inView = true
    let docVisible = !document.hidden

    const tick = (now: number) => {
      raf = 0
      if (!inView || !docVisible || pausedRef.current) return

      acc += Math.min(0.05, (now - last) / 1000)
      last = now
      let steps = 0
      while (acc >= STEP && steps < 8) {
        acc -= STEP
        steps++
        t += STEP
        if (drag) {
          const T = pts[iT]
          T.px = T.x
          T.py = T.y
          T.x += (drag.tx - T.x) * 0.35
          T.y += (drag.ty - T.y) * 0.35
        }
        const C = pts[iC]
        if (!reduced && !drag) {
          C.x += (22 * Math.sin(t * 0.7) + 12 * Math.sin(t * 1.9)) * STEP * STEP
        }
        integrate(pts, STEP, GRAVITY, 0.992)
        solve(pts, links, ITER)
        const vx = (C.x - C.px) / STEP
        spinStep(spin, spinTarget, STEP, vx * 0.03 + (reduced ? 0 : 0.6 * Math.sin(t * 0.5)))
      }
      draw()
      place()
      raf = requestAnimationFrame(tick)
    }

    const startRaf = () => {
      if (!raf && inView && docVisible && !pausedRef.current) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }

    const stopRaf = () => {
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    syncPausedRef.current = () => {
      if (pausedRef.current) stopRaf()
      else startRaf()
    }

    build()
    draw()
    place()
    startRaf()

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        inView = entry.isIntersecting
        if (inView) startRaf()
        else stopRaf()
      },
      { threshold: 0.01 },
    )
    io.observe(root)

    const onVisibilityChange = () => {
      docVisible = !document.hidden
      if (docVisible) startRaf()
      else stopRaf()
    }
    document.addEventListener("visibilitychange", onVisibilityChange)

    const observer = new ResizeObserver(() => {
      const widthDelta = Math.abs(root.clientWidth - W)
      const heightDelta = Math.abs(root.clientHeight - H)
      // Ignore small height-only jitter (e.g. mobile browser URL bar sliding) so physics & canvas don't reset while scrolling
      if (widthDelta < 2 && heightDelta < 120) return
      build()
      draw()
      place()
    })
    observer.observe(root)

    return () => {
      disposed = true
      syncPausedRef.current = () => {}
      stopRaf()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVisibilityChange)
      observer.disconnect()
      card.removeEventListener("pointerdown", onDown)
      card.removeEventListener("pointermove", onMove)
      card.removeEventListener("pointerup", onUp)
      card.removeEventListener("pointercancel", onUp)
    }
  }, [reduced, cw, ch, ringR, clipH, bottomReserve, lookKey])

  React.useEffect(() => {
    pausedRef.current = paused
    syncPausedRef.current()
  }, [paused])

  const isLight = surfaceTone === "light"
  const face: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    borderRadius: cw * 0.06,
    overflow: "hidden",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    border: isLight ? "1px solid rgba(114, 47, 55, 0.14)" : undefined,
    boxShadow: isLight
      ? "0 20px 44px -10px rgba(78, 29, 35, 0.24), 0 4px 12px rgba(78, 29, 35, 0.12)"
      : "0 22px 48px -12px rgba(10,3,5,0.55), 0 4px 10px rgba(0,0,0,0.28)",
  }
  const shade = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background:
          "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.28) 50%, transparent 65%) var(--lyd-shine, 50%) 0 / 250% 100% no-repeat, rgba(0,0,0,var(--lyd-dim, 0))",
      }}
    />
  )
  const slot = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        top: cw * 0.05,
        left: "50%",
        width: cw * 0.2,
        height: cw * 0.035,
        transform: "translateX(-50%)",
        borderRadius: 999,
        background: "rgba(36,11,14,0.38)",
        boxShadow: "inset 0 1px 2px rgba(0,0,0,0.5)",
      }}
    />
  )
  const s = cw / 240

  const defaultFront = (
    <div className="relative h-full w-full" style={{ background: cardColor, color: inkColor }}>
      <EnterpriseBlueprint className="absolute" style={{ width: 300 * s, right: -130 * s, top: 100 * s, maxWidth: "none" }} />
      <EnterpriseBlueprint className="absolute" style={{ width: 210 * s, left: -40 * s, bottom: -70 * s, maxWidth: "none", opacity: 0.8 }} />
      <ProcessFlowVector className="absolute" style={{ width: 16 * s, height: 250 * s, left: 26 * s, top: 110 * s, transform: "rotate(-14deg)", maxWidth: "none" }} />
      <div className="absolute" style={{ left: 22 * s, top: 34 * s, right: 22 * s }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 22 * s, lineHeight: 1.05, textTransform: "uppercase", letterSpacing: "0.01em", color: strapColor }}>
          {title}
        </div>
        <div style={{ fontSize: 7 * s, marginTop: 6 * s, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.85, color: strapColor }}>
          {subtitle}
        </div>
      </div>
    </div>
  )
  const defaultBack = (
    <div className="relative h-full w-full" style={{ background: cardColor }}>
      <EnterpriseBlueprint className="absolute" style={{ width: 150 * s, right: -30 * s, top: 30 * s, color: inkColor, opacity: 0.6, maxWidth: "none" }} />
      <div className="absolute" style={{ left: 22 * s, top: 70 * s, color: strapColor }}>
        <EnterpriseBlueprint style={{ width: 26 * s, color: inkColor }} />
        <div style={{ width: 16 * s, height: 2 * s, background: strapColor, margin: 14 * s + "px 0 " + 8 * s + "px" }} />
        <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 17 * s, lineHeight: 1.05, textTransform: "uppercase" }}>{name}</div>
        <div style={{ fontSize: 7 * s, marginTop: 3 * s, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.7 }}>{role}</div>
      </div>
      <div className="absolute overflow-hidden" style={{ left: 0, right: 0, bottom: 0, height: "44%", background: strapColor, borderTopLeftRadius: 40 * s, color: cardColor }}>
        <EnterpriseBlueprint className="absolute" style={{ width: 230 * s, left: -20 * s, top: -40 * s, opacity: 0.2, color: inkColor, maxWidth: "none" }} />
        <ProcessFlowVector className="absolute" style={{ width: 14 * s, height: 220 * s, left: 150 * s, top: -40 * s, transform: "rotate(62deg)", color: inkColor, opacity: 0.45, maxWidth: "none" }} />
      </div>
    </div>
  )

  return (
    <section
      ref={rootRef}
      className={"relative w-full overflow-hidden select-none " + className}
      style={{ height }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", display: "block", pointerEvents: "none" }}
      />
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label="Kartu ID Laboratorium. Seret untuk mengayun, klik atau tekan Enter untuk membalik."
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            flipRef.current()
          }
        }}
        aria-pressed={showBack}
        className={
          "absolute left-0 top-0 outline-none focus-visible:ring-2 " +
          (isLight ? "focus-visible:ring-[#722F37]" : "focus-visible:ring-[#EFDFBB]")
        }
        style={{ width: cw, height: ch + ringR + clipH, transformOrigin: "50% 0", cursor: "grab", touchAction: "none", willChange: "transform" }}
      >
        {/* Badge clip: hooks the ring and clamps onto the card */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            width: cw * 0.075,
            height: clipH + cw * 0.05,
            transform: "translateX(-50%)",
            borderRadius: cw * 0.02,
            background: "linear-gradient(90deg, #FAF5EA, #B8A382 50%, #EFDFBB)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.4)",
            zIndex: 2,
          }}
        />
        <div
          ref={innerRef}
          style={{ position: "absolute", left: 0, right: 0, top: ringR + clipH * 0.6, height: ch, transformStyle: "preserve-3d" }}
        >
          <div style={face}>
            {front ?? defaultFront}
            {slot}
            {shade}
          </div>
          <div style={{ ...face, transform: "rotateY(180deg)" }}>
            {back ?? defaultBack}
            {slot}
            {shade}
          </div>
        </div>
      </div>

      {flipButton && (
        <button
          type="button"
          onClick={() => flipRef.current()}
          aria-pressed={showBack}
          className={
            (flipButtonPosition === "bottom-center"
              ? "absolute bottom-4 left-1/2 -translate-x-1/2 "
              : "absolute right-4 top-4 ") +
            "z-20 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 " +
            (isLight
              ? "border-[#722F37]/20 bg-[#FAF5EA]/90 text-[#722F37] shadow-sm hover:border-[#722F37]/45 hover:bg-[#722F37] hover:text-[#FAF5EA] focus-visible:ring-[#722F37]"
              : "border-[#EFDFBB]/25 bg-[#1B0709]/80 text-[#FAF5EA] shadow-md hover:border-[#EFDFBB]/50 hover:bg-[#722F37] focus-visible:ring-[#EFDFBB]")
          }
        >
          <svg
            viewBox="0 0 24 24"
            width={15}
            height={15}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="transition-transform duration-500 motion-reduce:transition-none"
            style={{ transform: showBack ? "scaleX(-1)" : "none" }}
          >
            <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" />
            <path d="M3 21v-5h5" />
          </svg>
          {showBack ? flipLabels.showFront : flipLabels.showBack}
        </button>
      )}
    </section>
  )
}
