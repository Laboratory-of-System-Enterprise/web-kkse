"use client"

import * as React from "react"
import { ScrollCueSymbol } from "@/components/ui/scroll-cue"

/**
 * Paper Tear Portal Reveal (Scroll-Gated Edition):
 * - Starts as a full-screen Dutch White poster ("LABORATORY OF SYSTEM / ENTERPRISE")
 *   with no navbar and no buttons.
 * - No matter how fast the user scrolls, the page scroll is locked at the top
 *   until the crack phase and full paper-rip animation complete at a smooth,
 *   controlled cinematic speed.
 * - As the paper tears in two and clears the top & bottom of the viewport,
 *   Section 1 and the Navbar are revealed underneath.
 * - Leftover wheel momentum from a fast scroll flick is absorbed for 400ms
 *   upon completion so the user always lands cleanly on Section 1 before
 *   subsequent scrolling moves down to the next sections.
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
  // Linear/accelerating open curve so the paper never slows to a crawl near the screen edge
  const openRaw = clamp01((p - 0.18) / 0.82)
  const open = openRaw * (0.8 + 0.2 * openRaw)
  return {
    crack: smooth(0.01, 0.18, p), // Phase 1 (0.01..0.18): crack shoots across ENTERPRISE while paper is whole
    open, // Phase 2 (0.18..1.00): paper splits and exits the screen edge right at open = 1.0
    enter: smooth(0.18, 1.0, p), // Revealed section zooms forward (0.94 -> 1.0)
    shake: smooth(0.13, 0.19, p) * (1 - smooth(0.2, 0.3, p)),
  }
}

/**
 * The tear, left to right across the whole sheet: a slight rising diagonal,
 * a slow wander, fine fibres and the odd big tooth. `x` always increases.
 */
export function tearLine(seed = 11, from = -3000, to = 4000, step = 10, cx = 500, cy = 318, angle = -6): Pt[] {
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
 * Calibrated to the SVG viewBox (y: 17..539, tear line cy=318) so the last torn
 * paper teeth exit the top & bottom of the viewport at the EXACT instant open === 1.0.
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
const FAR = 4000
const FRAME = "20 34 960 478"

const d = (pts: Pt[], close = true) =>
  "M" + pts.map(([x, y]) => x.toFixed(1) + " " + y.toFixed(1)).join("L") + (close ? "Z" : "")

// Where the paper curls back over the gap: [x along the tear, half-width, depth].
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

function Half({
  id,
  side,
  line,
  open,
  travelScale,
  children,
}: {
  id: string
  side: "top" | "bottom"
  line: Pt[]
  open: number
  travelScale: number
  children: React.ReactNode
}) {
  const up = side === "top"
  const m = pieceMotion(open, travelScale)[side]
  const shape = up
    ? [[line[0][0], -FAR] as Pt, [line[line.length - 1][0], -FAR] as Pt, ...[...line].reverse()]
    : [...line, [line[line.length - 1][0], FAR] as Pt, [line[0][0], FAR] as Pt]
  const widths = fibreWidths(line.length, open, up ? 5 : 8)
  const core = line.concat(line.map(([x, y], i) => [x, y + (up ? -widths[i] : widths[i])] as Pt).reverse())
  const curls = CURLS[side].map(([cx, hw, depth]) => {
    const pts = line.filter(([x]) => Math.abs(x - cx) <= hw)
    const back = pts.map(([x, y]) => {
      const s = Math.cos(((x - cx) / hw) * (Math.PI / 2))
      return [x + (up ? 6 : -6) * s * open, y + (up ? 1 : -1) * depth * s * s * Math.min(1, open * 2.5)] as Pt
    })
    return d(pts.concat(back.reverse()))
  })
  const transform =
    "translate(" + m.dx.toFixed(2) + " " + m.dy.toFixed(2) + ") rotate(" + m.rot.toFixed(3) + " " + CX + " " + CY + ")"
  const clip = id + "-" + side
  return (
    <g transform={transform}>
      {/* Realistic drop shadow cast onto the revealed section below */}
      {open > 0 ? (
        <path
          d={d(line, false)}
          fill="none"
          stroke="#2A0E12"
          strokeOpacity={0.36 * Math.min(1, open * 4) * (1 - open * 0.45)}
          strokeWidth={24}
          transform={"translate(0 " + (up ? 12 : -12) + ")"}
          filter={"url(#" + id + "-soft)"}
        />
      ) : null}
      <clipPath id={clip}>
        <path d={d(shape)} />
      </clipPath>
      <g clipPath={"url(#" + clip + ")"}>{children}</g>
      {open > 0 ? (
        <>
          <path d={d(core)} fill="#FAF5EA" />
          {curls.map((c, i) => (
            <path key={i} d={c} fill={"url(#" + id + "-curl-" + side + ")"} stroke="#FAF5EA" strokeWidth={1} />
          ))}
        </>
      ) : null}
    </g>
  )
}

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
  const id = "ttr" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const line = React.useMemo(() => tearLine(), [])
  const [pState, setPState] = React.useState<number>(progress ?? 0)
  const [travelScale, setTravelScale] = React.useState(1)
  const openCurtainRef = React.useRef<() => void>(() => {})

  const controlled = progress !== undefined

  React.useEffect(() => {
    const updateTravelScale = () => {
      const vw = window.innerWidth || 1000
      const vh = window.innerHeight || 600
      // Scale vertical clear distance on portrait screens so both halves exit viewport edges smoothly
      const viewBoxAspect = 960 / 478
      const viewportAspect = vw / vh
      if (viewportAspect < viewBoxAspect) {
        const visibleSvgH = vh / (vw / 960)
        setTravelScale(Math.max(1, Math.min(4.2, (visibleSvgH / 478) * 1.12)))
      } else {
        setTravelScale(1)
      }
    }
    updateTravelScale()
    window.addEventListener("resize", updateTravelScale, { passive: true })
    return () => window.removeEventListener("resize", updateTravelScale)
  }, [])

  React.useEffect(() => {
    if (controlled) {
      const cp = clamp01(progress ?? 0)
      setPState(cp)
      window.dispatchEvent(new CustomEvent("lse-tear-open", { detail: smooth(0.2, 0.98, cp) }))
      return
    }

    let currentP = window.scrollY > 10 ? 1 : 0
    let targetP = currentP
    let rafId = 0
    let arrivedTopAt = 0
    let touchY = 0

    const broadcast = (p: number) => {
      setPState(p)
      const openRaw = clamp01((p - 0.18) / 0.82)
      const openNow = openRaw * (0.8 + 0.2 * openRaw)
      window.dispatchEvent(new CustomEvent("lse-tear-open", { detail: openNow }))
    }

    broadcast(currentP)

    const tick = () => {
      rafId = 0
      // Once scrolling down reaches the final 10% at the edge of the screen (>= 0.90),
      // auto-finish to 1.0 so the paper never stops right at the screen rim without showing Navbar!
      if (targetP >= 0.9 && targetP > currentP) {
        targetP = 1
      }
      const diff = targetP - currentP
      if (Math.abs(diff) > 0.0004) {
        const isCracking = currentP < 0.18 && targetP > currentP
        const maxStep = isCracking ? 0.018 : 0.034
        const damped = diff * 0.24
        const step =
          diff > 0
            ? Math.min(maxStep, Math.max(0.006, damped))
            : Math.max(-maxStep * 1.2, Math.min(-0.006, damped))

        if (Math.abs(diff) <= Math.abs(step)) {
          currentP = targetP
        } else {
          currentP = clamp01(currentP + step)
        }

        if (currentP >= 0.992) {
          currentP = 1
          targetP = 1
        }

        broadcast(currentP)
        if (Math.abs(targetP - currentP) > 0.0004) {
          rafId = requestAnimationFrame(tick)
        }
      } else {
        currentP = targetP >= 0.992 ? 1 : targetP
        broadcast(currentP)
      }
    }

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick)
    }

    const onWheel = (e: WheelEvent) => {
      const now = performance.now()

      // Case 1: Tear is still visible on screen (currentP < 1) -> drive tear proportionally;
      // the exact instant the paper edges exit the screen (currentP === 1), native scrolling takes over!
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

      // Case 2: User is at the top of Section 1 (scrollY <= 2) and scrolls UP -> bring the torn paper back!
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

    window.addEventListener("wheel", onWheel, { passive: false })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("touchstart", onTouchStart, { passive: true })
    window.addEventListener("touchmove", onTouchMove, { passive: false })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("touchstart", onTouchStart)
      window.removeEventListener("touchmove", onTouchMove)
    }
  }, [controlled, progress])

  const s = stages(pState)
  const shake = Math.sin(pState * 900) * 5 * s.shake
  const crackReach = s.crack * 620
  const crack = line.filter(([x]) => Math.abs(x - CX) <= crackReach)

  const enterScale = 1

  const sheet = (
    <>
      <rect x={-FAR} y={-FAR} width={FAR * 2 + VIEW_W} height={FAR * 2} fill={paper} />
      <g filter={`url(#${id}-lse-tint)`} aria-hidden="true">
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

  return (
    <section
      ref={rootRef}
      className={"relative w-full overflow-hidden " + className}
      style={{
        height,
        background: "#EFDFBB",
      }}
    >
      {/* ===============================================================
          LAYER 1 (UNDERNEATH THE PAPER): THE REVEALED FIRST SECTION
          Hidden until the crack finishes and the paper begins parting
         =============================================================== */}
      <div
        className="relative z-10 h-full w-full overflow-hidden"
        style={{
          opacity: s.open > 0.005 ? 1 : 0,
          transform: `scale(${enterScale.toFixed(4)})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </div>

      {/* ===============================================================
          LAYER 2 (FIXED FULL-SCREEN PAPER CURTAIN):
          Stays locked over the viewport until the crack + tear finishes!
         =============================================================== */}
      {s.open < 0.998 && (
        <svg
          viewBox={FRAME}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={(tagline ? tagline + ". " : "") + word}
          className="fixed inset-0 z-[60] h-full w-full pointer-events-auto"
          style={{
            overflow: "visible",
            display: "block",
            touchAction: "none",
          }}
        >
          <defs>
            <linearGradient id={id + "-curl-top"} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FAF5EA" />
              <stop offset="1" stopColor="#D8C398" />
            </linearGradient>
            <linearGradient id={id + "-curl-bottom"} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#FAF5EA" />
              <stop offset="1" stopColor="#D8C398" />
            </linearGradient>
            <filter id={id + "-soft"} x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <filter id={id + "-lse-tint"} x="0%" y="0%" width="100%" height="100%">
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.447  0 0 0 0 0.184  0 0 0 0 0.216  0 0 0 0.075 0"
              />
            </filter>
          </defs>

          <g transform={"translate(" + shake.toFixed(2) + " " + (shake * 0.4).toFixed(2) + ")"}>
            {/* Whole sheet during the crack phase (s.open === 0), then two halves parting */}
            {s.open > 0 ? (
              <>
                <Half id={id} side="top" line={line} open={s.open} travelScale={travelScale}>
                  {sheet}
                </Half>
                <Half id={id} side="bottom" line={line} open={s.open} travelScale={travelScale}>
                  {sheet}
                </Half>
              </>
            ) : (
              sheet
            )}

            {/* The initial crack running across the middle ONLY while the sheet is still whole (s.open === 0) */}
            {s.crack > 0 && s.open <= 0.001 && crack.length > 1 ? (
              <path
                d={d(crack, false)}
                fill="none"
                stroke="#3B1419"
                strokeWidth={2.2}
                strokeLinejoin="bevel"
              />
            ) : null}
          </g>
        </svg>
      )}

      {hint && !controlled && s.open < 0.15 ? (
        <div
          className="pointer-events-none fixed inset-x-0 bottom-7 z-[65] flex justify-center"
          style={{ color: ink, opacity: Math.max(0, 0.72 - s.crack * 3.2) }}
        >
          <button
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
