"use client"

import * as React from "react"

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
  return {
    crack: smooth(0.01, 0.2, p), // Phase 1 (0.01..0.20): crack shoots across ENTERPRISE while paper is whole
    open: smooth(0.2, 0.98, p), // Phase 2 (0.20..0.98): paper splits and pulls completely off top & bottom
    enter: smooth(0.2, 0.96, p), // Revealed section zooms gently forward (0.94 -> 1.0)
    shake: smooth(0.14, 0.21, p) * (1 - smooth(0.22, 0.32, p)), // subtle jolt right as the paper gives way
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
  const travel = open * (0.72 + 0.28 * open)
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

  const controlled = progress !== undefined

  React.useEffect(() => {
    if (controlled) {
      const cp = clamp01(progress ?? 0)
      setPState(cp)
      window.dispatchEvent(new CustomEvent("lse-tear-open", { detail: smooth(0.2, 0.98, cp) }))
      return
    }

    let currentP = window.scrollY > 40 ? 1 : 0
    let targetP = currentP
    let rafId = 0
    let completedAt = currentP >= 1 ? performance.now() - 1000 : 0
    let arrivedTopAt = 0
    let touchY = 0

    const broadcast = (p: number) => {
      setPState(p)
      const openNow = smooth(0.2, 0.98, p)
      window.dispatchEvent(new CustomEvent("lse-tear-open", { detail: openNow }))
    }

    broadcast(currentP)

    const tick = () => {
      rafId = 0
      const diff = targetP - currentP
      if (Math.abs(diff) > 0.0004) {
        // Speed cap guarantees that even on an instant 5000px scroll flick,
        // the crack phase (0..0.20) and paper rip phase (0.20..1.0) ALWAYS play smoothly in full!
        const isCracking = currentP < 0.2 && targetP > currentP
        const maxStep = isCracking ? 0.014 : 0.022
        const damped = diff * 0.14
        const step =
          diff > 0
            ? Math.min(maxStep, Math.max(0.004, damped))
            : Math.max(-maxStep * 1.2, Math.min(-0.004, damped))

        if (Math.abs(diff) <= Math.abs(step)) {
          currentP = targetP
        } else {
          currentP = clamp01(currentP + step)
        }

        if (currentP >= 0.999 && completedAt === 0) {
          currentP = 1
          completedAt = performance.now()
        } else if (currentP < 0.98) {
          completedAt = 0
        }

        broadcast(currentP)
        rafId = requestAnimationFrame(tick)
      } else {
        currentP = targetP
        if (currentP >= 0.999 && completedAt === 0) {
          currentP = 1
          completedAt = performance.now()
        }
        broadcast(currentP)
      }
    }

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick)
    }

    const onWheel = (e: WheelEvent) => {
      const now = performance.now()

      // Case 1: Tear is not yet complete (currentP < 1) -> lock scroll at top and drive tear proportionally!
      if (currentP < 0.999) {
        e.preventDefault()
        if (window.scrollY > 0) window.scrollTo(0, 0)

        // Normalize wheel delta (deltaMode 1 = lines, 2 = pages, 0 = pixels)
        const pixelDelta =
          e.deltaMode === 1 ? e.deltaY * 36 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY

        // Strictly proportional to user's scroll (~1800px total scroll distance for full 0..1 tear)
        // Clamped per single event so one giant mouse flick doesn't skip the crack phase
        const stepDelta = Math.max(-0.18, Math.min(0.18, pixelDelta * 0.00055))
        targetP = clamp01(targetP + stepDelta)
        startLoop()
        return
      }

      // Case 2: Tear JUST finished within the last 360ms -> absorb leftover fast-scroll inertia
      // so the user lands squarely on Section 1 + Navbar before scrolling to Section 2!
      if (e.deltaY > 0 && now - completedAt < 360) {
        e.preventDefault()
        if (window.scrollY > 0) window.scrollTo(0, 0)
        return
      }

      // Case 3: User is at the top of Section 1 (scrollY <= 2) and scrolls UP -> close the torn paper proportionally!
      if (window.scrollY <= 2 && e.deltaY < 0) {
        if (now - arrivedTopAt < 220) {
          e.preventDefault()
          return
        }
        e.preventDefault()
        const pixelDelta =
          e.deltaMode === 1 ? e.deltaY * 36 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY
        const stepDelta = Math.max(-0.18, Math.min(-0.01, pixelDelta * 0.00055))
        completedAt = 0
        targetP = clamp01(currentP + stepDelta)
        startLoop()
      }
    }

    const onScroll = () => {
      const now = performance.now()
      // Prevent native scrollbar drag from skipping past Section 1 while the tear is still playing
      if (currentP < 0.999 || (now - completedAt < 360 && completedAt > 0)) {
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
        const jump = e.key === "ArrowDown" ? 0.12 : 0.35
        targetP = clamp01(targetP + jump)
        startLoop()
      } else if (window.scrollY <= 2 && currentP > 0 && upKeys.includes(e.key)) {
        e.preventDefault()
        completedAt = 0
        const jump = e.key === "ArrowUp" ? 0.12 : e.key === "Home" ? 1 : 0.35
        targetP = clamp01(targetP - jump)
        startLoop()
      }
    }

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) touchY = e.touches[0].clientY
    }

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return
      const currentY = e.touches[0].clientY
      const dy = touchY - currentY
      touchY = currentY
      const now = performance.now()

      if (currentP < 0.999) {
        e.preventDefault()
        targetP = clamp01(targetP + dy * 0.0014)
        startLoop()
        return
      }

      if (dy > 0 && now - completedAt < 360) {
        e.preventDefault()
        return
      }

      if (window.scrollY <= 2 && dy < 0) {
        e.preventDefault()
        completedAt = 0
        targetP = clamp01(targetP + dy * 0.0014)
        startLoop()
      }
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

  // Subtle camera zoom-in on the revealed section behind the tear (0.94 -> 1.0)
  const enterScale = 0.94 + 0.06 * s.enter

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
        className="relative z-10 h-full w-full overflow-hidden will-change-transform"
        style={{
          opacity: s.open > 0.005 ? 1 : 0,
          visibility: s.open > 0.005 ? "visible" : "hidden",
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
          className="pointer-events-none fixed inset-0 z-[60] h-screen w-screen"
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
            {/* Whole sheet during the crack phase (s.open === 0), then two halves parting */}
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
                strokeWidth={2.2}
                strokeLinejoin="bevel"
              />
            ) : null}
          </g>
        </svg>
      )}

      {hint && !controlled && s.open < 0.15 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-7 z-[65] flex flex-col items-center gap-1.5"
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
          <svg
            viewBox="0 0 12 7"
            className="h-1.5 w-2.5 opacity-75"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M1 1l5 5 5-5" />
          </svg>
        </div>
      ) : null}
    </section>
  )
}
