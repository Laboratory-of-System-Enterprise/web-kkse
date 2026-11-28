"use client"

import * as React from "react"

/**
 * Paper Tear Portal Reveal:
 * Starts as a clean full-screen poster ("LABORATORY OF SYSTEM / ENTERPRISE").
 * As the user scrolls, a crack runs across the middle of the word and the
 * Dutch White paper sheet tears in two, pulling all the way off the top and
 * bottom of the viewport to physically uncover the website section and Navbar
 * underneath, with a subtle forward zoom-in depth effect as you enter the tear.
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
  /** Height of the pinned stage. A definite length, never a percentage. */
  height?: string
  /** Extra scroll distance the tear plays over, on top of `height`. */
  scrollDistance?: string
  /** 0..1. Drive the tear yourself instead of from scroll (1 = fully torn). */
  progress?: number
  /** Show the "scroll" hint before the tear starts. */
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

/** How far through the pinned scroll we are: 0 at the top, 1 when the stage lets go. */
export function scrollProgress(top: number, height: number, viewport: number) {
  const range = height - viewport
  if (range <= 0) return top <= 0 ? 1 : 0
  return clamp01(-top / range)
}

/** One scroll value drives the crack, full-screen tear opening, and depth entry. */
export function stages(p: number) {
  return {
    crack: smooth(0.02, 0.14, p), // a crack runs out from the middle of the word while the paper is still whole
    open: smooth(0.14, 0.88, p), // the sheet tears and pulls completely off top & bottom
    enter: smooth(0.14, 0.86, p), // the revealed section behind zooms gently forward (0.93 -> 1.0)
    shake: smooth(0.11, 0.16, p) * (1 - smooth(0.18, 0.26, p)), // the jolt of the rip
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
 * At open = 1, both halves pull completely past the top and bottom edges of any screen.
 */
export function pieceMotion(open: number) {
  // Slight acceleration curve so it starts tearing intimately, then clears the viewport cleanly
  const travel = open * (0.75 + 0.25 * open)
  return {
    top: { dx: -24 * travel, dy: -560 * travel, rot: -3.2 * open },
    bottom: { dx: 26 * travel, dy: 560 * travel, rot: 2.6 * open },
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
const FRAME = "36 44 928 468"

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
  children,
}: {
  id: string
  side: "top" | "bottom"
  line: Pt[]
  open: number
  children: React.ReactNode
}) {
  const up = side === "top"
  const m = pieceMotion(open)[side]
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
      {/* the half's realistic drop shadow cast onto the revealed section below */}
      {open > 0 ? (
        <path
          d={d(line, false)}
          fill="none"
          stroke="#2A0E12"
          strokeOpacity={0.38 * Math.min(1, open * 4) * (1 - open * 0.4)}
          strokeWidth={26}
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

export default function TigerTearReveal({
  word = "ENTERPRISE",
  tagline = "LABORATORY OF SYSTEM",
  ink = "#722F37",
  paper = "#EFDFBB",
  taglineColor = "#4E1D23",
  fontFamily = '"Anton", Impact, "Bebas Neue", "Oswald", "Arial Narrow", "Arial Black", sans-serif',
  height = "100svh",
  scrollDistance = "140svh",
  progress,
  hint = true,
  className = "",
  children,
}: TigerTearRevealProps) {
  const rootRef = React.useRef<HTMLElement | null>(null)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const reduced = usePrefersReducedMotion()
  const id = "ttr" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const line = React.useMemo(() => tearLine(), [])
  const [pState, setPState] = React.useState<number>(progress ?? 0)

  const controlled = progress !== undefined
  const cfg = React.useRef({ progress, controlled, reduced })
  cfg.current = { progress, controlled, reduced }

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage) return
    let raf = 0
    let visible = true
    let p = cfg.current.progress ?? 0
    let lastP = -1

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(tick)
    })
    io.observe(root)

    function tick() {
      raf = 0
      if (!visible) return
      const c = cfg.current
      const target = c.controlled
        ? clamp01(c.progress ?? 0)
        : scrollProgress(root!.getBoundingClientRect().top, root!.offsetHeight, stage!.offsetHeight)
      p = c.reduced ? (target > 0.3 ? 1 : 0) : p + (target - p) * 0.15
      if (Math.abs(target - p) < 0.0004) p = target

      if (Math.abs(p - lastP) > 1e-4) {
        lastP = p
        setPState(p)
        const openNow = smooth(0.14, 0.88, p)
        window.dispatchEvent(new CustomEvent("lse-tear-open", { detail: openNow }))
      }
      if (Math.abs(target - p) > 1e-4) {
        raf = requestAnimationFrame(tick)
      }
    }

    const onScrollOrResize = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    window.addEventListener("scroll", onScrollOrResize, { passive: true })
    window.addEventListener("resize", onScrollOrResize, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener("scroll", onScrollOrResize)
      window.removeEventListener("resize", onScrollOrResize)
    }
  }, [])

  const s = stages(pState)
  const shake = reduced ? 0 : Math.sin(pState * 900) * 5 * s.shake
  const crackReach = s.crack * 620
  const crack = line.filter(([x]) => Math.abs(x - CX) <= crackReach)

  // Subtle camera zoom-in on the revealed section behind the tear (0.93 -> 1.0)
  const enterScale = 0.93 + 0.07 * s.enter

  const sheet = (
    <>
      <rect x={-FAR} y={-FAR} width={FAR * 2 + VIEW_W} height={FAR * 2} fill={paper} />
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
      className={"relative w-full " + className}
      style={{
        height: controlled ? height : "calc(" + height + " + " + scrollDistance + ")",
        background: "#FAF5EA",
      }}
    >
      <div
        ref={stageRef}
        className="sticky top-0 w-full overflow-hidden"
        style={{ height }}
      >
        {/* ===============================================================
            LAYER 1 (UNDERNEATH THE PAPER): THE REVEALED FIRST SECTION
            Completely hidden before the paper starts tearing open (s.open <= 0.01)
           =============================================================== */}
        <div
          className="absolute inset-0 z-10 h-full w-full overflow-hidden will-change-transform"
          style={{
            opacity: s.open > 0.01 ? 1 : 0,
            visibility: s.open > 0.01 ? "visible" : "hidden",
            transform: `scale(${enterScale.toFixed(4)})`,
            transformOrigin: "center center",
          }}
        >
          {children}
        </div>

        {/* ===============================================================
            LAYER 2 (FRONT PAPER POSTER): RIPS APART ON SCROLL
           =============================================================== */}
        {s.open < 0.995 && (
          <svg
            viewBox={FRAME}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={(tagline ? tagline + ". " : "") + word}
            className="pointer-events-none absolute inset-0 z-30 h-full w-full"
            style={{
              overflow: "visible",
              display: "block",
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
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>

            <g transform={"translate(" + shake.toFixed(2) + " " + (shake * 0.4).toFixed(2) + ")"}>
              {/* Whole sheet before tear, then two halves pulling apart to reveal the page underneath */}
              {s.open > 0 ? (
                <>
                  <Half id={id} side="top" line={line} open={s.open}>
                    {sheet}
                  </Half>
                  <Half id={id} side="bottom" line={line} open={s.open}>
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
                  strokeWidth={2}
                  strokeLinejoin="bevel"
                />
              ) : null}
            </g>
          </svg>
        )}

        {hint && !controlled && s.open < 0.25 ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-7 z-40 flex flex-col items-center gap-1.5"
            style={{ color: ink, opacity: Math.max(0, 0.55 - s.crack * 3.2) }}
          >
            {/* Minimalist Mouse Capsule with Gliding Wheel Dot */}
            <div
              className="flex h-7 w-[18px] items-start justify-center rounded-full border p-1"
              style={{ borderColor: ink }}
            >
              <span
                className="block h-1.5 w-1 rounded-full animate-bounce motion-reduce:animate-none"
                style={{ background: ink }}
              />
            </div>
            {/* Subtle Fine Downward Chevron */}
            <svg viewBox="0 0 12 7" className="h-1.5 w-2.5 opacity-75" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 1l5 5 5-5" />
            </svg>
          </div>
        ) : null}
      </div>
    </section>
  )
}
