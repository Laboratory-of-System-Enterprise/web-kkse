"use client"

import * as React from "react"

/**
 * Enterprise Blueprint Tear Reveal:
 * The page starts as a clean editorial poster ("LABORATORY OF SYSTEM / ENTERPRISE").
 * Scroll, and a crack runs out from the middle of the word, the sheet tears
 * in two along it, and the halves pull apart. From behind the torn Dutch White
 * paper, an interactive Enterprise Architecture Blueprint (LSE Circuit Monogram
 * Core + TOGAF 10, SAP S/4HANA, Celonis Process Mining & BPMN 2.0 nodes) rises
 * into the gap and tracks your pointer with 3D parallax; click to trigger a
 * blueprint telemetry pulse. Scroll back up and the paper closes seamlessly.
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
  /** Primary blueprint accent / glow colour. */
  eyeColor?: string
  /** Blueprint deep background colour. */
  furColor?: string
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
}

// #region tear
export type Pt = [number, number]

/** Seeded PRNG (mulberry32), so the tear and blueprint circuit nodes are deterministic. */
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

/** Overshoot ease: the blueprint nodes pop in and settle cleanly. */
export function easeOutBack(t: number) {
  const c = 1.70158
  const u = clamp01(t) - 1
  return 1 + (c + 1) * u * u * u + c * u * u
}

/** How far through the pinned scroll we are: 0 at the top, 1 when the stage lets go. */
export function scrollProgress(top: number, height: number, viewport: number) {
  const range = height - viewport
  if (range <= 0) return top <= 0 ? 1 : 0
  return clamp01(-top / range)
}

/** One scroll value drives five beats. */
export function stages(p: number) {
  return {
    crack: smooth(0.03, 0.2, p), // a crack runs out from the middle of the word
    open: smooth(0.18, 0.62, p), // the sheet tears and the halves pull apart
    rise: smooth(0.26, 0.74, p), // the blueprint core rises from behind
    pop: smooth(0.54, 0.86, p), // nodes activate and lock onto pointer
    shake: smooth(0.16, 0.22, p) * (1 - smooth(0.26, 0.36, p)), // the jolt of the rip
  }
}

/**
 * The tear, left to right across the whole sheet: a slight rising diagonal,
 * a slow wander, fine fibres and the odd big tooth. `x` always increases.
 */
export function tearLine(seed = 11, from = -800, to = 1800, step = 9, cx = 500, cy = 318, angle = -7): Pt[] {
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

/** Where each half goes as the tear opens. Both are still at open = 0. */
export function pieceMotion(open: number) {
  return {
    top: { dx: -10 * open, dy: -82 * open, rot: -2.6 * open },
    bottom: { dx: 12 * open, dy: 78 * open, rot: 2.1 * open },
  }
}

/** Width of the white paper core exposed along a torn edge. */
export function fibreWidths(n: number, open: number, seed = 5) {
  const r = rng(seed)
  const k = Math.min(1, open * 4)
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

/** Build deterministic CAD grid lines and circuit traces for the blueprint background. */
function buildBlueprintGrid() {
  let fineGrid = ""
  let majorGrid = ""
  for (let x = -900; x <= 900; x += 30) {
    const line = `M${x} -360L${x} 360`
    if (x % 120 === 0) majorGrid += line
    else fineGrid += line
  }
  for (let y = -360; y <= 360; y += 30) {
    const line = `M-900 ${y}L900 ${y}`
    if (y % 120 === 0) majorGrid += line
    else fineGrid += line
  }

  // Orthogonal PCB / Enterprise Data Bus traces radiating from the center core (0,0)
  const buses = [
    "M-620 -42 L-380 -42 L-350 -14 L-68 -14",
    "M-620 -10 L-410 -10 L-385 12 L-68 12",
    "M-620 28 L-340 28 L-310 0 L-68 0",
    "M-580 58 L-240 58 L-205 26 L-68 26",
    "M620 -42 L380 -42 L350 -14 L68 -14",
    "M620 -10 L410 -10 L385 12 L68 12",
    "M620 28 L340 28 L310 0 L68 0",
    "M580 58 L240 58 L205 26 L68 26",
    // Top & bottom architectural trunk lines
    "M-460 -85 L-180 -85 L-145 -52 L145 -52 L180 -85 L460 -85",
    "M-460 85 L-180 85 L-145 52 L145 52 L180 85 L460 85",
  ].join(" ")

  // Fine radial degree ticks for the central core compass
  let ticks = ""
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2
    const r0 = i % 6 === 0 ? 58 : 61
    const r1 = 66
    ticks +=
      "M" +
      (Math.cos(a) * r0).toFixed(1) +
      " " +
      (Math.sin(a) * r0).toFixed(1) +
      "L" +
      (Math.cos(a) * r1).toFixed(1) +
      " " +
      (Math.sin(a) * r1).toFixed(1)
  }

  return { fineGrid, majorGrid, buses, ticks }
}

// ---------------------------------------------------------------- Enterprise Blueprint Interior

const BlueprintCanvas = React.memo(function BlueprintCanvas({
  id,
  bg,
}: {
  id: string
  bg: string
}) {
  const { fineGrid, majorGrid, buses } = React.useMemo(buildBlueprintGrid, [])
  return (
    <g>
      {/* Deep Wine Blueprint Base */}
      <rect x={-2600} y={-420} width={5200} height={840} fill={bg} />
      <rect x={-2600} y={-420} width={5200} height={840} fill={"url(#" + id + "-shade)"} />
      <rect x={-2600} y={-420} width={5200} height={840} fill={"url(#" + id + "-vignette)"} />

      {/* CAD Engineering Grid */}
      <path d={fineGrid} stroke="#EFDFBB" strokeWidth={0.6} strokeOpacity={0.07} />
      <path d={majorGrid} stroke="#EFDFBB" strokeWidth={1} strokeOpacity={0.15} />

      {/* Soft ambient glow behind the 3 main interactive hubs */}
      <g filter={"url(#" + id + "-soft)"}>
        <ellipse cx={0} cy={0} rx={110} ry={68} fill="#722F37" opacity={0.65} />
        <ellipse cx={-165} cy={2} rx={85} ry={48} fill="#8C3C46" opacity={0.45} />
        <ellipse cx={165} cy={-2} rx={85} ry={48} fill="#8C3C46" opacity={0.45} />
      </g>

      {/* Main Enterprise Data Bus Circuit Lines */}
      <path d={buses} fill="none" stroke="#EFDFBB" strokeWidth={1.3} strokeOpacity={0.28} />
      <path
        d={buses}
        fill="none"
        stroke="#E8C988"
        strokeWidth={1.8}
        strokeDasharray="10 26"
        strokeOpacity={0.65}
      />

      {/* Technical Blueprint Coordinates & Metadata Strips */}
      <g
        fill="#EFDFBB"
        opacity={0.45}
        style={{ font: '600 7.5px "JetBrains Mono", monospace', letterSpacing: "0.22em" }}
      >
        <text x={-390} y={-96}>
          SYS.ARCH // TOGAF-10.ADM // B.D.A.T
        </text>
        <text x={165} y={-96}>
          LAB.B304 // UNIVERSITAS ANDALAS
        </text>
        <text x={-390} y={106}>
          NODE.01: SAP S/4HANA ERP CLUSTER
        </text>
        <text x={155} y={106}>
          NODE.02: CELONIS EMS &amp; BPMN 2.0
        </text>
      </g>
    </g>
  )
})

function BlueprintInteractiveNodes({
  id,
  look,
  pop,
  pulse,
  accent,
}: {
  id: string
  look: Pt
  pop: number
  pulse: number
  accent: string
}) {
  const { ticks } = React.useMemo(buildBlueprintGrid, [])
  const px = look[0] * 14
  const py = look[1] * 8
  const scale = 0.88 + 0.12 * pop + pulse * 0.05

  return (
    <g>
      {/* =========================================================
          FAR LEFT SATELLITE NODE (-315, 4): TOGAF 10 ARCHITECTURE
         ========================================================= */}
      <g transform={`translate(${(-315 + px * 0.45).toFixed(2)} ${(4 + py * 0.45).toFixed(2)}) scale(${scale.toFixed(3)})`}>
        <rect
          x={-54}
          y={-32}
          width={108}
          height={64}
          rx={10}
          fill="#1B090C"
          fillOpacity={0.88}
          stroke="#EFDFBB"
          strokeWidth={1.4}
          strokeOpacity={0.55}
        />
        {/* 4 BDAT Layer Diamonds */}
        <g transform="translate(-32 0)" fill="none" stroke={accent} strokeWidth={1.5}>
          <polygon points="0,-14 12,-7 0,0 -12,-7" fill="#722F37" fillOpacity={0.6} />
          <polygon points="0,-5 12,2 0,9 -12,2" fill="#722F37" fillOpacity={0.4} />
          <polygon points="0,4 12,11 0,18 -12,11" fill="#722F37" fillOpacity={0.25} />
        </g>
        <text
          x={-8}
          y={-8}
          fill="#EFDFBB"
          style={{ font: '800 10px "Plus Jakarta Sans", sans-serif', letterSpacing: "0.08em" }}
        >
          TOGAF 10
        </text>
        <text
          x={-8}
          y={5}
          fill={accent}
          style={{ font: '600 7.5px "JetBrains Mono", monospace', letterSpacing: "0.08em" }}
        >
          ARCHIMATE 3.2
        </text>
        <text
          x={-8}
          y={17}
          fill="#EFDFBB"
          opacity={0.65}
          style={{ font: '500 6.5px "JetBrains Mono", monospace', letterSpacing: "0.06em" }}
        >
          B·D·A·T LAYER
        </text>
      </g>

      {/* =========================================================
          LEFT ORBITAL HUB (-156, 2): SAP S/4HANA & ODOO ERP
         ========================================================= */}
      <g transform={`translate(${(-156 + px * 0.85).toFixed(2)} ${(2 + py * 0.85).toFixed(2)}) scale(${scale.toFixed(3)})`}>
        {/* Outer Ring */}
        <circle r={48} fill="#160709" fillOpacity={0.92} stroke="#EFDFBB" strokeWidth={1.6} strokeOpacity={0.7} />
        <circle
          r={41}
          fill="none"
          stroke={accent}
          strokeWidth={1.2}
          strokeDasharray="16 8"
          transform={`rotate(${(look[0] * 45).toFixed(1)})`}
        />
        {/* Inner Cursor-Tracking Module Core */}
        <g transform={`translate(${(look[0] * 7).toFixed(2)} ${(look[1] * 5).toFixed(2)})`}>
          <circle r={28} fill={"url(#" + id + "-node-grad)"} stroke="#EFDFBB" strokeWidth={1.2} strokeOpacity={0.85} />
          {/* Connected ERP Hex/Nodes Icon */}
          <circle cx={0} cy={-11} r={3} fill="#EFDFBB" />
          <circle cx={-10} cy={6} r={3} fill="#EFDFBB" />
          <circle cx={10} cy={6} r={3} fill="#EFDFBB" />
          <path d="M0 -8 L-8 4 M0 -8 L8 4 M-7 6 L7 6" stroke="#EFDFBB" strokeWidth={1.4} />
          <text
            x={0}
            y={20}
            textAnchor="middle"
            fill="#EFDFBB"
            style={{ font: '800 7.5px "JetBrains Mono", monospace', letterSpacing: "0.08em" }}
          >
            SAP · ERP
          </text>
        </g>
        {/* Top/Bottom Pill Labels */}
        <rect x={-36} y={-55} width={72} height={14} rx={7} fill="#722F37" stroke="#EFDFBB" strokeWidth={1} />
        <text
          x={0}
          y={-45.5}
          textAnchor="middle"
          fill="#EFDFBB"
          style={{ font: '700 7px "JetBrains Mono", monospace', letterSpacing: "0.1em" }}
        >
          S/4HANA · ODOO
        </text>
      </g>

      {/* =========================================================
          CENTER FLAGSHIP HUB (0, 0): LSE CIRCUIT MONOGRAM 'E'
         ========================================================= */}
      <g transform={`translate(${(px * 1.15).toFixed(2)} ${(py * 1.15).toFixed(2)}) scale(${(scale * 1.05).toFixed(3)})`}>
        {/* Pulse Wave on Click */}
        {pulse > 0.01 ? (
          <circle
            r={68 + (1 - pulse) * 55}
            fill="none"
            stroke="#EFDFBB"
            strokeWidth={2.5 * pulse}
            strokeOpacity={pulse}
          />
        ) : null}

        {/* Outer Architectural Compass Ring */}
        <circle r={68} fill="#140608" fillOpacity={0.95} stroke="#EFDFBB" strokeWidth={2} />
        <path d={ticks} stroke="#EFDFBB" strokeWidth={1.1} opacity={0.55} />
        <circle r={54} fill={"url(#" + id + "-core-grad)"} stroke={accent} strokeWidth={1.6} />

        {/* Inner Cursor-Tracking LSE Monogram Crest */}
        <g transform={`translate(${(look[0] * 9).toFixed(2)} ${(look[1] * 6).toFixed(2)})`}>
          {/* Official LSE Geometric Circuit 'E' Emblem */}
          <path
            d="M16 -24 H-12 C-19 -24 -23 -19 -23 -13 C-23 -7 -19 -3 -12 -3 H8 L-18 18 C-21 21 -19 25 -14 25 H18"
            fill="none"
            stroke="#EFDFBB"
            strokeWidth={6.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Circuit Trace Nodes inside the Emblem */}
          <circle cx={16} cy={-24} r={3.5} fill={accent} stroke="#140608" strokeWidth={1.2} />
          <circle cx={-8} cy={-13} r={3} fill={accent} />
          <circle cx={13} cy={-3} r={3.2} fill={accent} stroke="#140608" strokeWidth={1.2} />
          <circle cx={-18} cy={7} r={3} fill="#EFDFBB" />
          <circle cx={18} cy={25} r={3.5} fill={accent} stroke="#140608" strokeWidth={1.2} />
        </g>

        {/* Core Crown Tag */}
        <rect x={-46} y={-76} width={92} height={16} rx={8} fill="#EFDFBB" />
        <text
          x={0}
          y={-65.5}
          textAnchor="middle"
          fill="#722F37"
          style={{ font: '800 8px "JetBrains Mono", monospace', letterSpacing: "0.14em" }}
        >
          LSE CORE · B.304
        </text>
      </g>

      {/* =========================================================
          RIGHT ORBITAL HUB (156, -2): CELONIS PROCESS MINING
         ========================================================= */}
      <g transform={`translate(${(156 + px * 0.85).toFixed(2)} ${(-2 + py * 0.85).toFixed(2)}) scale(${scale.toFixed(3)})`}>
        <circle r={48} fill="#160709" fillOpacity={0.92} stroke="#EFDFBB" strokeWidth={1.6} strokeOpacity={0.7} />
        <circle
          r={41}
          fill="none"
          stroke={accent}
          strokeWidth={1.2}
          strokeDasharray="16 8"
          transform={`rotate(${(-look[0] * 45).toFixed(1)})`}
        />
        <g transform={`translate(${(look[0] * 7).toFixed(2)} ${(look[1] * 5).toFixed(2)})`}>
          <circle r={28} fill={"url(#" + id + "-node-grad)"} stroke="#EFDFBB" strokeWidth={1.2} strokeOpacity={0.85} />
          {/* Process Flow Directed Graph Icon */}
          <circle cx={-12} cy={-3} r={3.2} fill="#EFDFBB" />
          <rect x={-4} y={-8} width={9} height={10} rx={2} fill="none" stroke="#EFDFBB" strokeWidth={1.6} />
          <circle cx={12} cy={-3} r={3.2} fill={accent} />
          <path d="M-8.5 -3 H-4 M5 -3 H8.5" stroke="#EFDFBB" strokeWidth={1.5} />
          <text
            x={0}
            y={20}
            textAnchor="middle"
            fill="#EFDFBB"
            style={{ font: '800 7.5px "JetBrains Mono", monospace', letterSpacing: "0.08em" }}
          >
            CELONIS
          </text>
        </g>
        <rect x={-42} y={-55} width={84} height={14} rx={7} fill="#722F37" stroke="#EFDFBB" strokeWidth={1} />
        <text
          x={0}
          y={-45.5}
          textAnchor="middle"
          fill="#EFDFBB"
          style={{ font: '700 7px "JetBrains Mono", monospace', letterSpacing: "0.1em" }}
        >
          PROCESS MINING
        </text>
      </g>

      {/* =========================================================
          FAR RIGHT SATELLITE NODE (315, -4): BPMN 2.0 & WORKFLOW
         ========================================================= */}
      <g transform={`translate(${(315 + px * 0.45).toFixed(2)} ${(-4 + py * 0.45).toFixed(2)}) scale(${scale.toFixed(3)})`}>
        <rect
          x={-54}
          y={-32}
          width={108}
          height={64}
          rx={10}
          fill="#1B090C"
          fillOpacity={0.88}
          stroke="#EFDFBB"
          strokeWidth={1.4}
          strokeOpacity={0.55}
        />
        {/* BPMN Gateway Diamond */}
        <g transform="translate(-32 0)">
          <polygon
            points="0,-13 13,0 0,13 -13,0"
            fill="#722F37"
            fillOpacity={0.65}
            stroke={accent}
            strokeWidth={1.5}
          />
          <path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke="#EFDFBB" strokeWidth={1.5} />
        </g>
        <text
          x={-10}
          y={-8}
          fill="#EFDFBB"
          style={{ font: '800 10px "Plus Jakarta Sans", sans-serif', letterSpacing: "0.08em" }}
        >
          BPMN 2.0
        </text>
        <text
          x={-10}
          y={5}
          fill={accent}
          style={{ font: '600 7.5px "JetBrains Mono", monospace', letterSpacing: "0.08em" }}
        >
          CAMUNDA · RPA
        </text>
        <text
          x={-10}
          y={17}
          fill="#EFDFBB"
          opacity={0.65}
          style={{ font: '500 6.5px "JetBrains Mono", monospace', letterSpacing: "0.06em" }}
        >
          WORKFLOW ENGINE
        </text>
      </g>
    </g>
  )
}

// ---------------------------------------------------------------- the paper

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
  // the white paper core along the edge, on this half's side of it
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
      {/* the half's own shadow on the blueprint */}
      {open > 0 ? (
        <path
          d={d(line, false)}
          fill="none"
          stroke="#000"
          strokeOpacity={0.55 * Math.min(1, open * 3)}
          strokeWidth={22}
          transform={"translate(0 " + (up ? 10 : -10) + ")"}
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

type Frame = { p: number; look: Pt; blink: number; squint: number }

export default function TigerTearReveal({
  word = "ENTERPRISE",
  tagline = "LABORATORY OF SYSTEM",
  ink = "#722F37",
  paper = "#EFDFBB",
  taglineColor = "#4E1D23",
  eyeColor = "#E8C988",
  furColor = "#240B0F",
  fontFamily = '"Anton", Impact, "Bebas Neue", "Oswald", "Arial Narrow", "Arial Black", sans-serif',
  height = "100svh",
  scrollDistance = "160svh",
  progress,
  hint = true,
  className = "",
}: TigerTearRevealProps) {
  const rootRef = React.useRef<HTMLElement | null>(null)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const reduced = usePrefersReducedMotion()
  const id = "ttr" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const line = React.useMemo(() => tearLine(), [])
  const [f, setF] = React.useState<Frame>({ p: progress ?? 0, look: [0, 0], blink: 0, squint: 0 })

  const controlled = progress !== undefined
  const cfg = React.useRef({ progress, controlled, reduced })
  cfg.current = { progress, controlled, reduced }
  const pointer = React.useRef<{ x: number; y: number } | null>(null)
  const squintAt = React.useRef(-1e9)

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage) return
    let raf = 0
    let visible = true
    let p = cfg.current.progress ?? 0
    let look: Pt = [0, 0]
    let idle: Pt = [0, 0]
    let nextIdle = 0
    let nextBlink = performance.now() + 2500
    let last: Frame | null = null

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(tick)
    })
    io.observe(root)

    function tick(now: number) {
      raf = 0
      if (!visible) return
      const c = cfg.current
      const target = c.controlled
        ? clamp01(c.progress ?? 0)
        : scrollProgress(root!.getBoundingClientRect().top, root!.offsetHeight, stage!.offsetHeight)
      p = c.reduced ? (target > 0.3 ? 1 : 0) : p + (target - p) * 0.14
      if (Math.abs(target - p) < 0.0005) p = target

      // where the blueprint parallax tracks: the pointer if active, else a gentle scan
      let want: Pt
      if (pointer.current) {
        const r = stage!.getBoundingClientRect()
        want = [
          Math.max(-1, Math.min(1, (pointer.current.x - r.left - r.width / 2) / (r.width * 0.35))),
          Math.max(-1, Math.min(1, (pointer.current.y - r.top - r.height * 0.58) / (r.height * 0.35))),
        ]
      } else {
        if (now > nextIdle && !c.reduced) {
          const g = rng(Math.floor(now))
          idle = [(g() - 0.5) * 0.9, (g() - 0.5) * 0.6]
          nextIdle = now + 1600 + g() * 1800
        }
        want = c.reduced ? [0, 0] : idle
      }
      look = [look[0] + (want[0] - look[0]) * 0.14, look[1] + (want[1] - look[1]) * 0.14]

      let blink = 0
      if (!c.reduced) {
        const since = now - nextBlink
        if (since > 0) blink = since < 90 ? since / 90 : since < 200 ? 1 - (since - 90) / 110 : 0
        if (since > 200) nextBlink = now + 2600 + Math.random() * 3200
      }
      const squint = c.reduced ? 0 : Math.max(0, 1 - (now - squintAt.current) / 900)

      const next: Frame = { p, look, blink, squint }
      if (
        !last ||
        Math.abs(next.p - last.p) > 1e-4 ||
        Math.abs(next.look[0] - last.look[0]) > 1e-3 ||
        Math.abs(next.look[1] - last.look[1]) > 1e-3 ||
        next.blink !== last.blink ||
        next.squint !== last.squint
      ) {
        last = next
        setF(next)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  const s = stages(f.p)
  const pop = reduced ? s.pop : easeOutBack(s.pop)
  const rise = (1 - s.rise) * 110
  const shake = reduced ? 0 : Math.sin(f.p * 900) * 6 * s.shake
  const crackReach = s.crack * 620
  const crack = line.filter(([x]) => Math.abs(x - CX) <= crackReach)
  const blueprintTransform =
    "translate(" + CX + " " + (CY + rise).toFixed(2) + ") rotate(-7) scale(" + (1.28 - 0.06 * s.rise).toFixed(4) + ")"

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
      style={{ height: controlled ? height : "calc(" + height + " + " + scrollDistance + ")", background: paper, overflow: "clip" }}
    >
      <div
        ref={stageRef}
        className="sticky top-0 w-full overflow-hidden"
        style={{ height, cursor: s.pop > 0.9 ? "crosshair" : undefined }}
        onPointerMove={(e) => (pointer.current = { x: e.clientX, y: e.clientY })}
        onPointerLeave={() => (pointer.current = null)}
        onPointerDown={() => s.pop > 0.5 && (squintAt.current = performance.now())}
      >
        <svg
          viewBox={FRAME}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={(tagline ? tagline + ". " : "") + word + ", revealing the Laboratory of System Enterprise architecture blueprint."}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none", display: "block" }}
        >
          <defs>
            <linearGradient id={id + "-shade"} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0F0406" stopOpacity={0.6} />
              <stop offset="0.5" stopColor="#722F37" stopOpacity={0.2} />
              <stop offset="1" stopColor="#0F0406" stopOpacity={0.65} />
            </linearGradient>
            <radialGradient id={id + "-vignette"} cx="0.5" cy="0.5" r="0.5" gradientTransform="translate(0.5 0.5) scale(0.35 1) translate(-0.5 -0.5)">
              <stop offset="0.4" stopColor="#120406" stopOpacity={0} />
              <stop offset="1" stopColor="#0A0203" stopOpacity={0.7} />
            </radialGradient>
            <radialGradient id={id + "-core-grad"}>
              <stop offset="0" stopColor="#9A3F4B" />
              <stop offset="0.55" stopColor="#722F37" />
              <stop offset="1" stopColor="#3B1419" />
            </radialGradient>
            <radialGradient id={id + "-node-grad"}>
              <stop offset="0" stopColor="#722F37" />
              <stop offset="1" stopColor="#2B0E12" />
            </radialGradient>
            <linearGradient id={id + "-curl-top"} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FAF5EA" />
              <stop offset="1" stopColor="#D8C398" />
            </linearGradient>
            <linearGradient id={id + "-curl-bottom"} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#FAF5EA" />
              <stop offset="1" stopColor="#D8C398" />
            </linearGradient>
            <filter id={id + "-soft"} x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <filter id={id + "-glow"} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g transform={"translate(" + shake.toFixed(2) + " " + (shake * 0.4).toFixed(2) + ")"}>
            {/* behind the torn paper: the interactive Enterprise Architecture Blueprint */}
            {s.open > 0 ? (
              <g transform={blueprintTransform}>
                <BlueprintCanvas id={id} bg={furColor} />
                <g filter={s.pop > 0.02 ? "url(#" + id + "-glow)" : undefined}>
                  <BlueprintInteractiveNodes
                    id={id}
                    look={f.look}
                    pop={pop}
                    pulse={f.squint}
                    accent={eyeColor}
                  />
                </g>
              </g>
            ) : null}

            {/* the sheet: whole until it tears, then in two halves that part along the tear */}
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

            {/* the crack, running out from the middle before it gives way */}
            {s.crack > 0 && s.open < 0.15 && crack.length > 1 ? (
              <path d={d(crack, false)} fill="none" stroke="#3B1419" strokeWidth={2.4} strokeLinejoin="bevel" opacity={1 - s.open / 0.15} />
            ) : null}
          </g>
        </svg>

        {hint && !controlled ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.35em]"
            style={{ color: taglineColor, opacity: Math.max(0, 0.7 - s.crack * 3) }}
          >
            scroll
            <span className="block h-6 w-px animate-pulse motion-reduce:animate-none" style={{ background: taglineColor }} />
          </div>
        ) : null}
      </div>
    </section>
  )
}
