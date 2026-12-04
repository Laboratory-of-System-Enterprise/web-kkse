"use client"

import * as React from "react"
import { ScrollCueSymbol } from "@/components/ui/scroll-cue"

/**
 * Paper Tear Portal Reveal (GPU-Composited Zero-Rerender Edition):
 * - Starts as a full-screen Dutch White poster ("LABORATORY OF SYSTEM / ENTERPRISE").
 * - Geometry & torn-edge SVG paths are memoized once at mount and pre-warmed on
 *   two independent GPU-promoted SVG layers (`top` & `bottom`).
 * - During crack & tear animation, `requestAnimationFrame` drives pure GPU
 *   `transform: translate3d(...) rotate(...)` + `strokeDashoffset` directly via DOM refs
 *   with ZERO React re-renders of `children` and ZERO SVG Gaussian blur filter pass.
 */

export interface TigerTearRevealProps {
  /** The big word that gets torn. */
  word?: string
  /** Small line above the word. Empty hides it. */
  tagline?: string
  /** Word colour. */
  ink?: string
  /** Paper colour, the sheet that tears. */
  paper?: string
  /** Tagline colour. */
  taglineColor?: string
  /** Font stack for the word. It is stretched to a fixed width, so any bold face fits. */
  fontFamily?: string
  /** Height of the revealed section. */
  height?: string
  /** Unused legacy prop kept for compatibility. */
  scrollDistance?: string
  /** 0..1. Drive the tear yourself instead of from scroll (1 = fully torn). */
  progress?: number
  /** Show the minimalist scroll indicator before the tear starts. */
  hint?: boolean
  /** Extra root class names. */
  className?: string
  /** The section content revealed behind the tearing paper sheet. */
  children?: React.ReactNode
}

// #region tear
export type Pt = [number, number]

/** Seeded PRNG (mulberry32), so the tear is deterministic. */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const clamp01 = (x: number) => (x <= 0 ? 0 : x > 1 ? 1 : x)

export function smooth(a: number, b: number, x: number) {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** One progress value (0..1) drives the crack, full-screen tear opening, and depth entry. */
export function stages(p: number) {
  const openRaw = clamp01((p - 0.18) / 0.82)
  const open = openRaw * (0.8 + 0.2 * openRaw)
  return {
    crack: smooth(0.01, 0.18, p),
    open,
    enter: smooth(0.18, 1.0, p),
    shake: smooth(0.13, 0.19, p) * (1 - smooth(0.2, 0.3, p)),
  }
}

/**
 * The tear, left to right across the whole sheet: a slight rising diagonal,
 * a slow wander, fine fibres and the odd big tooth. `x` always increases.
 */
export function tearLine(seed = 11, from = -1200, to = 2200, step = 14, cx = 500, cy = 318, angle = -6): Pt[] {
  const r = rng(seed)
  const slope = Math.tan((angle * Math.PI) / 180)
  const out: Pt[] = []
  for (let x = from; x <= to; x += step) {
    const fibre = (r() - 0.5) * 5
    const tooth = r() < 0.09 ? (r() - 0.5) * 26 : 0
    const wander = Math.sin(x * 0.019 + seed) * 10 + Math.sin(x * 0.053 + seed * 2) * 4
    out.push([x, cy + (x - cx) * slope + wander + fibre + tooth])
  }
  return out
}

/**
 * Where each half goes as the tear opens.
 */
export function pieceMotion(open: number, travelScale = 1) {
  return {
    top: { dx: -18 * open, dy: -418 * open * travelScale, rot: -2.4 * open },
    bottom: { dx: 20 * open, dy: 325 * open * travelScale, rot: 2.0 * open },
  }
}

/** Width of the white paper core exposed along a torn edge. */
export function fibreWidths(n: number, open: number, seed = 5) {
  const r = rng(seed)
  const k = Math.min(1, open * 5)
  return Array.from({ length: n }, (_, i) => k * (2.5 + 6 * (0.5 + 0.5 * Math.sin(i * 0.37 + seed)) * (0.6 + r() * 0.8)))
}
// #endregion

// ---------------------------------------------------------------- geometry

const VIEW_W = 1000
const CX = 500
const CY = 318
const FAR = 2000
const FRAME_X = 20
const FRAME_Y = 34
const FRAME_W = 960
const FRAME_H = 478
const FRAME = `${FRAME_X} ${FRAME_Y} ${FRAME_W} ${FRAME_H}`
const FRAME_CENTER_Y = FRAME_Y + FRAME_H / 2 // 273

const d = (pts: Pt[], close = true) =>
  "M" + pts.map(([x, y]) => x.toFixed(1) + " " + y.toFixed(1)).join("L") + (close ? "Z" : "")

const CURLS: Record<"top" | "bottom", [number, number, number][]> = {
  top: [
    [300, 44, 30],
    [575, 30, 20],
    [790, 52, 34],
  ],
  bottom: [
    [205, 50, 32],
    [470, 34, 22],
    [690, 40, 28],
  ],
}

interface StaticHalfGeom {
  clipD: string
  lineD: string
  coreD: string
  curlsD: string[]
}

function buildHalfGeom(side: "top" | "bottom", line: Pt[]): StaticHalfGeom {
  const up = side === "top"
  const shape = up
    ? [[line[0][0], -FAR] as Pt, [line[line.length - 1][0], -FAR] as Pt, ...[...line].reverse()]
    : [...line, [line[line.length - 1][0], FAR] as Pt, [line[0][0], FAR] as Pt]
  const widths = fibreWidths(line.length, 1, up ? 5 : 8)
  const core = line.concat(line.map(([x, y], i) => [x, y + (up ? -widths[i] : widths[i])] as Pt).reverse())
  const curlsD = CURLS[side].map(([cx, hw, depth]) => {
    const pts = line.filter(([x]) => Math.abs(x - cx) <= hw)
    const back = pts.map(([x, y]) => {
      const s = Math.cos(((x - cx) / hw) * (Math.PI / 2))
      return [x + (up ? 6 : -6) * s, y + (up ? 1 : -1) * depth * s * s] as Pt
    })
    return d(pts.concat(back.reverse()))
  })
  return {
    clipD: d(shape),
    lineD: d(line, false),
    coreD: d(core),
    curlsD,
  }
}

const SheetArt = React.memo(function SheetArt({
  paper,
  tagline,
  taglineColor,
  word,
  ink,
  fontFamily,
}: {
  paper: string
  tagline: string
  taglineColor: string
  word: string
  ink: string
  fontFamily: string
}) {
  return (
    <>
      <rect x={-1200} y={-FAR} width={3400} height={FAR * 2} fill={paper} />
      <g opacity={0.08} aria-hidden="true">
        <image
          href="/images/lse-logo.png"
          x={820}
          y={-20}
          width={310}
          height={310}
          transform="rotate(-12 975 135)"
        />
        <image
          href="/images/lse-logo.png"
          x={-110}
          y={280}
          width={270}
          height={270}
          transform="rotate(16 25 415)"
        />
      </g>
      {tagline ? (
        <text
          x={CX}
          y={150}
          textAnchor="middle"
          fill={taglineColor}
          style={{ font: '700 32px "Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif', letterSpacing: "0.42em" }}
        >
          {tagline}
        </text>
      ) : null}
      <text
        x={CX}
        y={404}
        textAnchor="middle"
        textLength={880}
        lengthAdjust="spacingAndGlyphs"
        fill={ink}
        style={{ fontFamily, fontSize: 250, fontWeight: 400, letterSpacing: 0 }}
      >
        {word}
      </text>
    </>
  )
})

const HalfLayer = React.memo(function HalfLayer({
  svgRef,
  id,
  side,
  geom,
  children,
}: {
  svgRef: React.RefObject<SVGSVGElement>
  id: string
  side: "top" | "bottom"
  geom: StaticHalfGeom
  children: React.ReactNode
}) {
  const up = side === "top"
  const clipId = `${id}-${side}`
  const gradId = `${id}-curl-${side}`
  return (
    <svg
      ref={svgRef}
      viewBox={FRAME}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full will-change-transform [backface-visibility:hidden] [transform:translateZ(0)]"
      style={{
        overflow: "visible",
        display: "block",
        opacity: 0,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1={up ? "0" : "1"} x2="0" y2={up ? "1" : "0"}>
          <stop offset="0" stopColor="#FAF5EA" />
          <stop offset="1" stopColor="#D8C398" />
        </linearGradient>
        <clipPath id={clipId}>
          <path d={geom.clipD} />
        </clipPath>
      </defs>

      {/* Lightweight layered soft drop shadow (no expensive runtime feGaussianBlur filter) */}
      <path
        d={geom.lineD}
        fill="none"
        stroke="#2A0E12"
        strokeOpacity={0.07}
        strokeWidth={22}
        transform={`translate(0 ${up ? 10 : -10})`}
      />
      <path
        d={geom.lineD}
        fill="none"
        stroke="#2A0E12"
        strokeOpacity={0.14}
        strokeWidth={9}
        transform={`translate(0 ${up ? 6 : -6})`}
      />

      <g clipPath={`url(#${clipId})`}>{children}</g>
      <path d={geom.coreD} fill="#FAF5EA" />
      {geom.curlsD.map((c, i) => (
        <path key={i} d={c} fill={`url(#${gradId})`} stroke="#FAF5EA" strokeWidth={1} />
      ))}
    </svg>
  )
})

// ---------------------------------------------------------------- component

export default function TigerTearReveal({
  word = "ENTERPRISE",
  tagline = "LABORATORY OF SYSTEM",
  ink = "#722F37",
  paper = "#EFDFBB",
  taglineColor = "#4E1D23",
  fontFamily = '"Anton", Impact, "Bebas Neue", "Oswald", "Arial Narrow", "Arial Black", sans-serif',
  height = "100svh",
  progress,
  hint = true,
  className = "",
  children,
}: TigerTearRevealProps) {
  const rootRef = React.useRef<HTMLElement | null>(null)
  const heroLayerRef = React.useRef<HTMLDivElement | null>(null)
  const wholeSvgRef = React.useRef<SVGSVGElement | null>(null)
  const topSvgRef = React.useRef<SVGSVGElement | null>(null)
  const bottomSvgRef = React.useRef<SVGSVGElement | null>(null)
  const crackLeftRef = React.useRef<SVGPathElement | null>(null)
  const crackRightRef = React.useRef<SVGPathElement | null>(null)
  const hintWrapRef = React.useRef<HTMLDivElement | null>(null)
  const hintBtnRef = React.useRef<HTMLButtonElement | null>(null)
  const hasScrolledRef = React.useRef<boolean>(false)

  const id = "ttr" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const controlled = progress !== undefined

  const geom = React.useMemo(() => {
    const line = tearLine(11, -1200, 2200, 14)
    const leftPts = line.filter(([x]) => x <= CX && x >= -160).reverse()
    const rightPts = line.filter(([x]) => x >= CX && x <= 1160)
    return {
      top: buildHalfGeom("top", line),
      bottom: buildHalfGeom("bottom", line),
      crackLeftD: leftPts.length > 1 ? d(leftPts, false) : "",
      crackRightD: rightPts.length > 1 ? d(rightPts, false) : "",
    }
  }, [])

  const [curtainMounted, setCurtainMounted] = React.useState<boolean>(() => {
    if (progress !== undefined) return stages(clamp01(progress)).open < 0.998
    return true
  })

  const viewportMetricsRef = React.useRef({ svgScale: 1, travelScale: 1, originYOffsetPx: 0 })
  const openCurtainRef = React.useRef<() => void>(() => {})
  const progressRef = React.useRef<number>(progress ?? 0)
  const lastEventAtRef = React.useRef<number>(0)
  const wasHeroVisibleRef = React.useRef<boolean>(false)
  const wasCurtainDoneRef = React.useRef<boolean>(false)

  const applyVisual = React.useCallback((p: number) => {
    progressRef.current = p
    const s = stages(p)
    const done = s.open >= 0.998
    const heroShown = s.open > 0.005
    setCurtainMounted((prev) => (prev === !done ? prev : !done))

    if (heroLayerRef.current) {
      heroLayerRef.current.style.opacity = heroShown ? "1" : "0"
      heroLayerRef.current.style.willChange = done ? "auto" : "opacity"
    }

    if (hintWrapRef.current) {
      const hidden = hasScrolledRef.current || s.crack > 0.01 || heroShown || !hint || controlled
      hintWrapRef.current.style.display = !controlled && hint && s.open < 0.15 ? "flex" : "none"
      hintWrapRef.current.style.opacity = hidden ? "0" : "0.72"
      if (hintBtnRef.current) {
        hintBtnRef.current.style.pointerEvents = hidden ? "none" : "auto"
      }
    }

    const now = performance.now()
    const heroVisibilityChanged = heroShown !== wasHeroVisibleRef.current
    const curtainDoneChanged = done !== wasCurtainDoneRef.current
    if (heroVisibilityChanged) {
      wasHeroVisibleRef.current = heroShown
    }
    if (curtainDoneChanged) {
      wasCurtainDoneRef.current = done
    }
    if (heroVisibilityChanged || curtainDoneChanged || now - lastEventAtRef.current > 32 || p === 0 || p >= 0.998 || done) {
      lastEventAtRef.current = now
      window.dispatchEvent(new CustomEvent("lse-tear-open", { detail: s.open }))
    }

    if (done) return

    const { svgScale, travelScale, originYOffsetPx } = viewportMetricsRef.current
    const shake = Math.sin(p * 900) * 5 * s.shake
    const shakeX = shake * svgScale
    const shakeY = shake * 0.4 * svgScale

    if (s.open <= 0.0005) {
      if (wholeSvgRef.current) {
        wholeSvgRef.current.style.opacity = "1"
        wholeSvgRef.current.style.pointerEvents = "auto"
        wholeSvgRef.current.style.transform =
          s.shake > 0.001 ? `translate3d(${shakeX.toFixed(2)}px, ${shakeY.toFixed(2)}px, 0)` : ""
      }
      if (topSvgRef.current) topSvgRef.current.style.opacity = "0"
      if (bottomSvgRef.current) bottomSvgRef.current.style.opacity = "0"

      const dashOffset = (1000 * (1 - s.crack)).toFixed(1)
      if (crackLeftRef.current) {
        crackLeftRef.current.style.opacity = s.crack > 0.002 ? "1" : "0"
        crackLeftRef.current.style.strokeDashoffset = dashOffset
      }
      if (crackRightRef.current) {
        crackRightRef.current.style.opacity = s.crack > 0.002 ? "1" : "0"
        crackRightRef.current.style.strokeDashoffset = dashOffset
      }
      return
    }

    if (wholeSvgRef.current) {
      wholeSvgRef.current.style.opacity = "0"
      wholeSvgRef.current.style.pointerEvents = "none"
    }
    const motion = pieceMotion(s.open, travelScale)
    const origin = `50% calc(50% + ${originYOffsetPx.toFixed(2)}px)`

    if (topSvgRef.current) {
      topSvgRef.current.style.opacity = "1"
      topSvgRef.current.style.transformOrigin = origin
      topSvgRef.current.style.transform = `translate3d(${(motion.top.dx * svgScale + shakeX).toFixed(2)}px, ${(
        motion.top.dy * svgScale +
        shakeY
      ).toFixed(2)}px, 0) rotate(${motion.top.rot.toFixed(3)}deg)`
    }

    if (bottomSvgRef.current) {
      bottomSvgRef.current.style.opacity = "1"
      bottomSvgRef.current.style.transformOrigin = origin
      bottomSvgRef.current.style.transform = `translate3d(${(motion.bottom.dx * svgScale + shakeX).toFixed(2)}px, ${(
        motion.bottom.dy * svgScale +
        shakeY
      ).toFixed(2)}px, 0) rotate(${motion.bottom.rot.toFixed(3)}deg)`
    }
  }, [controlled, hint])

  React.useEffect(() => {
    const syncMetrics = () => {
      const vw = window.innerWidth || 1000
      const vh = window.innerHeight || 600
      const svgScale = Math.min(vw / FRAME_W, vh / FRAME_H)
      const viewBoxAspect = FRAME_W / FRAME_H
      const viewportAspect = vw / vh
      const travelScale =
        viewportAspect < viewBoxAspect
          ? Math.max(1, Math.min(4.2, ((vh / (vw / FRAME_W)) / FRAME_H) * 1.12))
          : 1
      const originYOffsetPx = (CY - FRAME_CENTER_Y) * svgScale
      viewportMetricsRef.current = { svgScale, travelScale, originYOffsetPx }
      applyVisual(progressRef.current)
    }
    syncMetrics()
    window.addEventListener("resize", syncMetrics, { passive: true })
    return () => window.removeEventListener("resize", syncMetrics)
  }, [applyVisual])

  React.useEffect(() => {
    if (controlled) {
      applyVisual(clamp01(progress ?? 0))
      return
    }

    let currentP = window.scrollY > 10 ? 1 : 0
    let targetP = currentP
    let rafId = 0
    let lastTime = 0
    let arrivedTopAt = 0
    let touchY = 0

    const markUserScrolled = () => {
      if (hasScrolledRef.current) return
      hasScrolledRef.current = true
      ;(window as Window & { __lseHasScrolled?: boolean }).__lseHasScrolled = true
      window.dispatchEvent(new Event("lse-user-scrolled"))
      if (hintWrapRef.current) {
        hintWrapRef.current.style.opacity = "0"
      }
      if (hintBtnRef.current) {
        hintBtnRef.current.style.pointerEvents = "none"
      }
    }

    if (window.scrollY > 4) {
      markUserScrolled()
    }

    applyVisual(currentP)

    const tick = (now: number) => {
      rafId = 0
      const dtMs = lastTime ? Math.min(34, Math.max(4, now - lastTime)) : 16.67
      lastTime = now
      const stepMult = dtMs / 16.6667

      if (targetP >= 0.9 && targetP > currentP) {
        targetP = 1
      }
      const diff = targetP - currentP
      if (Math.abs(diff) > 0.0004) {
        const isCracking = currentP < 0.18 && targetP > currentP
        const maxStep = (isCracking ? 0.022 : 0.04) * stepMult
        const alpha = 1 - Math.pow(1 - 0.24, stepMult)
        const damped = diff * alpha
        const step =
          diff > 0
            ? Math.min(maxStep, Math.max(0.006 * stepMult, damped))
            : Math.max(-maxStep * 1.2, Math.min(-0.006 * stepMult, damped))

        if (Math.abs(diff) <= Math.abs(step)) {
          currentP = targetP
        } else {
          currentP = clamp01(currentP + step)
        }

        if (diff > 0 && currentP >= 0.992) {
          currentP = 1
          targetP = 1
        }

        applyVisual(currentP)
        if (Math.abs(targetP - currentP) > 0.0004) {
          rafId = requestAnimationFrame(tick)
        } else {
          lastTime = 0
        }
      } else {
        currentP = targetP >= 0.992 ? 1 : targetP
        lastTime = 0
        applyVisual(currentP)
      }
    }

    const startLoop = () => {
      if (!rafId) {
        lastTime = 0
        rafId = requestAnimationFrame(tick)
      }
    }

    const onWheel = (e: WheelEvent) => {
      const now = performance.now()
      if (Math.abs(e.deltaY) > 0) markUserScrolled()

      if (currentP < 0.999) {
        e.preventDefault()
        if (window.scrollY > 0) window.scrollTo(0, 0)

        const pixelDelta =
          e.deltaMode === 1 ? e.deltaY * 36 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY

        const stepDelta = Math.max(-0.22, Math.min(0.22, pixelDelta * 0.00075))
        targetP = clamp01(targetP + stepDelta)
        startLoop()
        return
      }

      if (window.scrollY <= 2 && e.deltaY < 0) {
        if (now - arrivedTopAt < 160) {
          e.preventDefault()
          return
        }
        e.preventDefault()
        const pixelDelta =
          e.deltaMode === 1 ? e.deltaY * 36 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY
        const stepDelta = Math.max(-0.22, Math.min(-0.01, pixelDelta * 0.00075))
        targetP = clamp01(currentP + stepDelta)
        startLoop()
      }
    }

    const onScroll = () => {
      const now = performance.now()
      if (window.scrollY > 4) markUserScrolled()
      if (currentP < 0.999) {
        if (window.scrollY > 0) {
          window.scrollTo(0, 0)
        }
      }
      if (window.scrollY <= 2 && currentP >= 0.999) {
        if (arrivedTopAt === 0) arrivedTopAt = now
      } else if (window.scrollY > 15) {
        arrivedTopAt = 0
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const downKeys = ["ArrowDown", "PageDown", " "]
      const upKeys = ["ArrowUp", "PageUp", "Home"]
      if (currentP < 0.999 && downKeys.includes(e.key)) {
        markUserScrolled()
        e.preventDefault()
        const jump = e.key === "ArrowDown" ? 0.14 : 0.38
        targetP = clamp01(targetP + jump)
        startLoop()
      } else if (window.scrollY <= 2 && currentP > 0 && upKeys.includes(e.key)) {
        e.preventDefault()
        const jump = e.key === "ArrowUp" ? 0.14 : e.key === "Home" ? 1 : 0.38
        targetP = clamp01(targetP - jump)
        startLoop()
      }
    }

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) touchY = e.touches[0].clientY
    }

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return
      const now = performance.now()
      const currentY = e.touches[0].clientY
      const dy = touchY - currentY
      touchY = currentY
      if (Math.abs(dy) >= 4) markUserScrolled()

      if (currentP < 0.999) {
        e.preventDefault()
        targetP = clamp01(targetP + dy * 0.0036)
        startLoop()
        return
      }

      if (window.scrollY <= 2 && dy < -3) {
        if (arrivedTopAt === 0 || now - arrivedTopAt < 240) {
          return
        }
        e.preventDefault()
        targetP = clamp01(targetP + dy * 0.0036)
        startLoop()
      }
    }

    openCurtainRef.current = () => {
      if (currentP >= 0.999) return
      targetP = 1
      startLoop()
    }

    const onForceOpen = (e: Event) => {
      const immediate = Boolean((e as CustomEvent<{ immediate?: boolean }>).detail?.immediate)
      if (immediate) {
        cancelAnimationFrame(rafId)
        rafId = 0
        currentP = 1
        targetP = 1
        markUserScrolled()
        applyVisual(1)
        return
      }
      openCurtainRef.current()
    }

    window.addEventListener("lse-open-curtain", onForceOpen)
    window.addEventListener("wheel", onWheel, { passive: false })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("touchstart", onTouchStart, { passive: true })
    window.addEventListener("touchmove", onTouchMove, { passive: false })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("lse-open-curtain", onForceOpen)
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("touchstart", onTouchStart)
      window.removeEventListener("touchmove", onTouchMove)
    }
  }, [applyVisual, controlled, progress])

  const sheetNode = React.useMemo(
    () => (
      <SheetArt
        paper={paper}
        tagline={tagline}
        taglineColor={taglineColor}
        word={word}
        ink={ink}
        fontFamily={fontFamily}
      />
    ),
    [paper, tagline, taglineColor, word, ink, fontFamily],
  )

  return (
    <section
      ref={rootRef}
      className={"relative w-full overflow-hidden " + className}
      style={{
        height,
        background: "#EFDFBB",
      }}
    >
      {/* Revealed Hero underneath */}
      <div
        ref={heroLayerRef}
        className="relative z-10 h-full w-full overflow-hidden"
        style={{
          opacity: 0,
          willChange: "opacity",
        }}
      >
        {children}
      </div>

      {/* GPU-composited curtain layers */}
      {curtainMounted && (
        <>
          {/* Whole poster + crack stroke during phase 1 */}
          <svg
            ref={wholeSvgRef}
            viewBox={FRAME}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={(tagline ? tagline + ". " : "") + word}
            className="fixed inset-0 z-[60] h-full w-full pointer-events-auto will-change-transform [backface-visibility:hidden] [transform:translateZ(0)]"
            style={{
              overflow: "visible",
              display: "block",
              touchAction: "none",
            }}
          >
            {sheetNode}
            {geom.crackLeftD && (
              <path
                ref={crackLeftRef}
                d={geom.crackLeftD}
                pathLength={1000}
                strokeDasharray="1000"
                strokeDashoffset="1000"
                fill="none"
                stroke="#3B1419"
                strokeWidth={2.2}
                strokeLinejoin="bevel"
                style={{ opacity: 0 }}
              />
            )}
            {geom.crackRightD && (
              <path
                ref={crackRightRef}
                d={geom.crackRightD}
                pathLength={1000}
                strokeDasharray="1000"
                strokeDashoffset="1000"
                fill="none"
                stroke="#3B1419"
                strokeWidth={2.2}
                strokeLinejoin="bevel"
                style={{ opacity: 0 }}
              />
            )}
          </svg>

          {/* Pre-warmed Top & Bottom torn halves moved purely on GPU via CSS transform */}
          <HalfLayer svgRef={topSvgRef} id={id} side="top" geom={geom.top}>
            {sheetNode}
          </HalfLayer>
          <HalfLayer svgRef={bottomSvgRef} id={id} side="bottom" geom={geom.bottom}>
            {sheetNode}
          </HalfLayer>
        </>
      )}

      {hint && !controlled && curtainMounted ? (
        <div
          ref={hintWrapRef}
          className="pointer-events-none fixed inset-x-0 bottom-7 z-[65] flex justify-center transition-opacity duration-200"
          style={{ color: ink, opacity: 0.72 }}
        >
          <button
            ref={hintBtnRef}
            type="button"
            onClick={() => openCurtainRef.current()}
            aria-label="Gulir untuk membuka halaman"
            className="pointer-events-auto rounded-full p-1 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#722F37]/50"
          >
            <ScrollCueSymbol />
          </button>
        </div>
      ) : null}
    </section>
  )
}
