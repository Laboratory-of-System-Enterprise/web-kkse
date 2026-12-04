"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { LseLogoShadow } from "@/components/ui/lse-logo-shadow";
import { SlideTabs } from "@/components/ui/slide-tabs";

export type PictureFrameStyle = "wine" | "walnut" | "cream" | "black" | "oak" | "white";

export interface PictureRailItem {
  id: string;
  /** Accessible name, caption and detail title. */
  title: string;
  artist?: string;
  year?: string;
  /** Artwork shown behind the glass. */
  image: string;
  /** Width ÷ height of the artwork. Defaults to 0.8 (a 4:5 portrait). */
  aspect?: number;
  /** Frame moulding. Defaults to "wine". */
  frame?: PictureFrameStyle;
  /** Adds a bevel-cut mat board around the artwork. */
  mat?: boolean;
  /** Extra wire length in frame units (about -0.1 to 0.3). At 0 every frame hangs on one centre line. */
  drop?: number;
  /** Short wall-label text such as a tag or agenda label. */
  tag?: string;
  /** Lines printed on the gallery label on the back: edition, size, medium… */
  details?: string[];
}

export interface PictureRailGalleryLabels {
  front: string;
  back: string;
  close: string;
  /** Hint printed on the lit print's wall label. */
  open: string;
}

export interface PictureRailGalleryProps extends React.ComponentProps<"section"> {
  items: PictureRailItem[];
  eyebrow?: string;
  heading?: string;
  /** Shown under the wall while no print is lit. */
  caption?: string;
  /** Call to action rendered under the caption. */
  action?: React.ReactNode;
  /** Lights the prints one by one until the visitor interacts. */
  autoplay?: boolean;
  /** Milliseconds each print stays lit during autoplay. */
  interval?: number;
  /** Layout mode: "auto" switches to carousel on narrow viewports; "carousel" always enables horizontal sliding. */
  mode?: "auto" | "carousel" | "rail";
  /** Lit print. Pass a number or null to control it; leave it undefined to let the gallery manage it. */
  active?: number | null;
  onActiveChange?: (index: number | null) => void;
  onOpenChange?: (index: number | null) => void;
  labels?: PictureRailGalleryLabels;
}

const DEFAULT_LABELS: PictureRailGalleryLabels = { front: "Front", back: "Back", close: "Close", open: "Lift to view" };
const PERSPECTIVE = 1200;
const GAP = 0.3;
const BREATH = 0.1;
const MARGIN = 0.05;
const EDGE = 36;
const RAIL_MIN_UNIT = 90;
const RAIL_MAX_UNIT = 150;
const CAROUSEL_MAX_UNIT = 216;
const LIFT_SCALE = 0.06;
/**
 * Native 1x GPU-composited sizing avoids 4x texture bloat and CSS zoom/scale re-rasterization churn
 * during page deck scrolling.
 */
const SUPERSAMPLE = 1;
const LIFT_GROW = 1.12;
const LIFT_Z = 26;
const TILT_X = -6;
const TILT_Y = 6.5;
const SWING_MAX = 14;
const SWING_DAMP = 2.2;
const SWING_G = 3900;
const SWING_COUPLING = 0.08;
/** The hand drives the dragged hook directly, so its wire answers about twice as strongly as a nudged neighbour. */
const DRAG_COUPLING = 0.16;
const NEIGHBOUR_KICK = 12;
const DEG = 180 / Math.PI;

const CLAMP_METAL = "linear-gradient(to bottom, #F4E9CE 0%, #D8C398 42%, #9A7D56 100%)";
const CLAMP_WINE = "linear-gradient(to bottom, #8C3C46 0%, #722F37 52%, #4E1D23 100%)";
const WARM = "#FAF5EA";
const PAPER = "#FAF5EA";
const INK = "#4E1D23";

function normalizeFrame(style: PictureFrameStyle | undefined): "wine" | "walnut" | "cream" {
  if (style === "walnut" || style === "oak") return "walnut";
  if (style === "cream" || style === "white") return "cream";
  return "wine";
}

/** When the input happened, not when a busy main thread got to it (falls back to now for epoch-style stamps). */
function stamp(event: { timeStamp: number }) {
  const now = performance.now();
  return event.timeStamp > 0 && event.timeStamp <= now + 1 ? event.timeStamp : now;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

/** Real walls are never perfect: each frame rests a little crooked (±1.5°). */
function restTilt(i: number) {
  return ((((i * 37 + 11) % 7) - 3) * 0.5);
}

type Shape = { frame: PictureFrameStyle; mold: number; mat: number; matB: number; w: number; h: number };

function shapeOf(item: PictureRailItem): Shape {
  const aspect = clamp(item.aspect ?? 0.8, 0.4, 2.5);
  const frame = normalizeFrame(item.frame);
  const mold = frame === "walnut" ? 0.066 : frame === "cream" ? 0.058 : 0.054;
  const mat = item.mat ? 0.1 : 0;
  const matB = item.mat ? 0.018 : 0;
  const iw = Math.sqrt(aspect);
  return { frame, mold, mat, matB, w: iw + 2 * (mold + mat), h: 1 / iw + 2 * (mold + mat) + matB };
}

type Layout = { width: number; unit: number; carousel: boolean; railTop: number; railT: number; pivotY: number; tops: number[]; stageH: number };

function layoutFor(shapes: Shape[], drops: number[], width: number, mode: "auto" | "carousel" | "rail" = "auto"): Layout {
  const n = shapes.length;
  const sumW = shapes.reduce((sum, s) => sum + s.w, 0);
  const maxW = shapes.reduce((m, s) => Math.max(m, s.w), 0);
  const fit = n ? (width - 2 * EDGE) / (sumW + Math.max(0, n - 1) * GAP + 2 * BREATH + maxW * (LIFT_GROW - 1)) : RAIL_MAX_UNIT;
  const carousel = mode === "carousel" ? true : mode === "rail" ? false : fit < RAIL_MIN_UNIT;
  const maxUnit = width > 1500 ? Math.min(270, Math.round(width * 0.15)) : CAROUSEL_MAX_UNIT;
  const unit = carousel
    ? width > 0 && width < 640
      ? clamp(width * 0.34, 118, 155)
      : clamp(width * 0.19, 100, maxUnit)
    : Math.min(RAIL_MAX_UNIT, fit);
  const railTop = 6;
  const railT = Math.round(clamp(unit * 0.11, 9, 16));
  const pivotY = railTop + railT + Math.round(unit * 0.045) + 2;
  const maxH = shapes.reduce((m, s) => Math.max(m, s.h), 0) * unit;
  const centre = pivotY + unit * 0.22 + maxH / 2;
  const tops = shapes.map((s, i) => Math.round(Math.max(pivotY + unit * 0.08, centre - (s.h * unit) / 2 + clamp(drops[i] ?? 0, -0.15, 0.6) * unit)));
  const bottom = shapes.reduce((m, s, i) => Math.max(m, (tops[i] ?? 0) + s.h * unit), pivotY);
  return { width, unit, carousel, railTop, railT, pivotY, tops, stageH: Math.round(bottom + 34) };
}

type Sim = {
  x: number[]; vx: number[]; tx: number[];
  sw: number[]; vsw: number[];
  e: number[]; ve: number[]; te: number[];
  ty: number[]; vty: number[]; tty: number[];
  drag: number; grab: number; free: number; last: number; raf: number;
  /** Each hook's position at the last frame and its smoothed real velocity (px/s): what the wire feels. */
  hx: number[]; hv: number[];
};

function emptySim(): Sim {
  return { x: [], vx: [], tx: [], sw: [], vsw: [], e: [], ve: [], te: [], ty: [], vty: [], tty: [], drag: -1, grab: 0, free: 0, last: 0, raf: 0, hx: [], hv: [] };
}

/** Pivot (the rail hook) to the frame's centre, in px. Longer wires swing slower. */
function pendulum(lay: Layout, shape: Shape, i: number) {
  return Math.max(30, (lay.tops[i] ?? 0) - lay.pivotY + (shape.h * lay.unit) / 2);
}

/** Horizontal reach of a hanging frame from its hook, swing and lift included: [left, right]. */
function reach(s: Sim, lay: Layout, shape: Shape, i: number) {
  const e = clamp(s.e[i] ?? 0, 0, 1);
  const half = (shape.w * lay.unit * (1 + (LIFT_GROW - 1) * e)) / 2;
  const top = (lay.tops[i] ?? 0) - lay.pivotY;
  const bottom = top + shape.h * lay.unit;
  const r = (s.sw[i] ?? 0) / DEG;
  const c = Math.cos(r);
  const sn = Math.sin(r);
  return [Math.min(-half * c - top * sn, -half * c - bottom * sn), Math.max(half * c - top * sn, half * c - bottom * sn)] as const;
}

/** Frames can't pass through each other or the rail ends: push apart and share momentum (the step turns the resulting hook motion into swing). */
function resolveContacts(s: Sim, lay: Layout, list: Shape[], margin: number) {
  const n = list.length;
  if (n <= 1) return;
  const order = lay.carousel
    ? Array.from({ length: n }, (_, i) => i).sort((a, b) => (s.x[a] ?? 0) - (s.x[b] ?? 0))
    : Array.from({ length: n }, (_, i) => i);
  for (let pass = 0; pass < 3; pass++) {
    for (let k = 0; k < n - 1; k++) {
      const ia = order[k]!;
      const ib = order[k + 1]!;
      const a = list[ia];
      const b = list[ib];
      if (!a || !b) continue;
      const overlap = (s.x[ia] ?? 0) + reach(s, lay, a, ia)[1] - ((s.x[ib] ?? 0) + reach(s, lay, b, ib)[0]) + margin;
      if (overlap <= 0) continue;
      if (ia === s.drag) s.x[ib] = (s.x[ib] ?? 0) + overlap;
      else if (ib === s.drag) s.x[ia] = (s.x[ia] ?? 0) - overlap;
      else { s.x[ia] = (s.x[ia] ?? 0) - overlap / 2; s.x[ib] = (s.x[ib] ?? 0) + overlap / 2; }
      const va = s.vx[ia] ?? 0;
      const vb = s.vx[ib] ?? 0;
      if (va > vb) {
        const shared = (va + vb) / 2;
        if (ia !== s.drag) s.vx[ia] = shared;
        if (ib !== s.drag) s.vx[ib] = shared;
      }
    }
  }
  if (!lay.carousel && n > 0) {
    const lo = 6;
    const hi = lay.width - 6;
    const first = list[0];
    const last = list[n - 1];
    if (first) {
      const l0 = reach(s, lay, first, 0)[0];
      if ((s.x[0] ?? 0) + l0 < lo) { s.x[0] = lo - l0; s.vx[0] = Math.abs(s.vx[0] ?? 0) * 0.3; }
    }
    for (let i = 0; i < n - 1; i++) {
      const a = list[i];
      const b = list[i + 1];
      if (!a || !b) continue;
      const min = (s.x[i] ?? 0) + reach(s, lay, a, i)[1] - reach(s, lay, b, i + 1)[0] + margin;
      if ((s.x[i + 1] ?? 0) < min) s.x[i + 1] = min;
    }
    if (last) {
      const rn = reach(s, lay, last, n - 1)[1];
      if ((s.x[n - 1] ?? 0) + rn > hi) { s.x[n - 1] = hi - rn; s.vx[n - 1] = -Math.abs(s.vx[n - 1] ?? 0) * 0.3; }
    }
    for (let i = n - 2; i >= 0; i--) {
      const a = list[i];
      const b = list[i + 1];
      if (!a || !b) continue;
      const max = (s.x[i + 1] ?? 0) + reach(s, lay, b, i + 1)[0] - reach(s, lay, a, i)[1] - margin;
      if ((s.x[i] ?? 0) > max) s.x[i] = max;
    }
  }
}

export function PictureRailGallery({
  items,
  eyebrow,
  heading,
  caption,
  action,
  autoplay = false,
  interval = 2600,
  mode = "auto",
  active: activeProp,
  onActiveChange,
  onOpenChange,
  labels = DEFAULT_LABELS,
  className,
  ...rest
}: PictureRailGalleryProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const count = items.length;
  const controlled = activeProp !== undefined;
  const stageRef = React.useRef(null as HTMLDivElement | null);
  const hangs = React.useRef([] as (HTMLDivElement | null)[]);
  const backs = React.useRef([] as (HTMLDivElement | null)[]);
  const swings = React.useRef([] as (HTMLSpanElement | null)[]);
  const slots = React.useRef([] as (HTMLButtonElement | null)[]);
  const tilts = React.useRef([] as (HTMLSpanElement | null)[]);
  const lights = React.useRef([] as (HTMLSpanElement | null)[]);
  const glares = React.useRef([] as (HTMLSpanElement | null)[]);
  const dims = React.useRef([] as (HTMLSpanElement | null)[]);
  const shadows = React.useRef([] as (HTMLSpanElement | null)[]);
  const washes = React.useRef([] as (HTMLSpanElement | null)[]);
  const sim = React.useRef(emptySim());
  const shapes = React.useMemo(() => items.map(shapeOf), [items]);
  const drops = React.useMemo(() => items.map((item) => item.drop ?? 0), [items]);
  const [width, setWidth] = React.useState(0);
  const layout = React.useMemo(() => layoutFor(shapes, drops, width, mode), [shapes, drops, width, mode]);
  const [activeState, setActiveState] = React.useState<number | null>(() => (mode === "carousel" && count > 0 ? Math.floor(count / 2) : null));
  const requested = React.useRef(undefined as number | null | undefined);
  const raw = controlled ? (activeProp ?? null) : activeState;
  const current = raw !== null && raw >= 0 && raw < count ? raw : null;
  const [focusIndex, setFocusIndex] = React.useState(0);
  const [openIndex, setOpenIndex] = React.useState(null as number | null);
  const [reduced, setReduced] = React.useState(false);
  const [playing, setPlaying] = React.useState(autoplay);
  const [lifted, setLifted] = React.useState(null as number | null);
  const returnFocus = React.useRef(null as number | null);
  const pendingOpen = React.useRef(-1);
  const pointer = React.useRef({ id: -1, index: -1, x: 0, y: 0, moved: false, kind: "", swipe: 0, lastX: 0, lastT: 0, v: 0 });
  const hover = React.useRef({ hit: -1, x: 0, t: 0 });
  const live = React.useRef({ active: null as number | null, layout, shapes, reduced, count, openIndex: null as number | null, lifted: null as number | null, visible: false, carouselIndex: Math.min(1, Math.max(0, count - 1)), cyclic: false, ringTotal: 0 });
  live.current = { ...live.current, active: current, layout, shapes, reduced, count, openIndex, lifted };
  // Latest host props for stable callbacks: an inline onActiveChange must not restart the autoplay timer on every parent render.
  const host = React.useRef({ controlled, onActiveChange, onOpenChange });
  host.current = { controlled, onActiveChange, onOpenChange };

  const carouselIndex = layout.carousel ? (current ?? live.current.carouselIndex) : null;

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  React.useEffect(() => { setPlaying(autoplay); }, [autoplay]);

  React.useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = (next: number) => setWidth((old) => (Math.abs(old - next) < 0.5 ? old : Math.round(next * 100) / 100));
    measure(stage.clientWidth);
    const observer = new ResizeObserver((entries) => { const box = entries[0]; if (box) measure(box.contentRect.width); });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const targetsFor = React.useCallback((lay: Layout, front: number | null, centreIndex: number) => {
    const n = shapes.length;
    if (n === 0) return { xs: [] as number[], total: 0, cyclic: false };
    const feet = shapes.map((s, i) => s.w * lay.unit * (i === front ? LIFT_GROW : 1));
    const gapAfter = (a: number) => lay.unit * (GAP + (front !== null && (a === front || (a + 1) % n === front) ? BREATH : 0));
    const xs = feet.map(() => 0);
    if (lay.carousel) {
      let ringTotal = 0;
      for (let i = 0; i < n; i++) ringTotal += (feet[i] ?? 0) + gapAfter(i);
      const maxFoot = feet.reduce((m, f) => Math.max(m, f), 0);
      const cyclic = n > 2 && ringTotal >= lay.width + maxFoot;
      const c = clamp(front ?? centreIndex, 0, Math.max(0, n - 1));
      xs[c] = lay.width / 2;
      if (cyclic) {
        const rightCount = Math.floor((n - 1) / 2);
        const leftCount = n - 1 - rightCount;
        for (let step = 1; step <= rightCount; step++) {
          const prevIdx = (c + step - 1) % n;
          const idx = (c + step) % n;
          xs[idx] = (xs[prevIdx] ?? 0) + ((feet[prevIdx] ?? 0) + (feet[idx] ?? 0)) / 2 + gapAfter(prevIdx);
        }
        for (let step = 1; step <= leftCount; step++) {
          const nextIdx = (c - step + 1 + n) % n;
          const idx = (c - step + n) % n;
          xs[idx] = (xs[nextIdx] ?? 0) - ((feet[nextIdx] ?? 0) + (feet[idx] ?? 0)) / 2 - gapAfter(idx);
        }
        return { xs, total: ringTotal, cyclic: true };
      }
      for (let i = c + 1; i < n; i++) xs[i] = (xs[i - 1] ?? 0) + ((feet[i - 1] ?? 0) + (feet[i] ?? 0)) / 2 + gapAfter(i - 1);
      for (let i = c - 1; i >= 0; i--) xs[i] = (xs[i + 1] ?? 0) - ((feet[i + 1] ?? 0) + (feet[i] ?? 0)) / 2 - gapAfter(i);
      return { xs, total: 0, cyclic: false };
    }
    let total = 0;
    for (let i = 0; i < n; i++) total += (feet[i] ?? 0) + (i < n - 1 ? gapAfter(i) : 0);
    let cursor = (lay.width - total) / 2;
    for (let i = 0; i < n; i++) { xs[i] = cursor + (feet[i] ?? 0) / 2; cursor += (feet[i] ?? 0) + gapAfter(i); }
    return { xs, total: 0, cyclic: false };
  }, [shapes]);

  const paint = React.useCallback((i: number) => {
    const s = sim.current;
    const L = live.current;
    const { layout: lay, shapes: list, count: n } = L;
    const shape = list[i];
    if (!shape) return;
    const w = shape.w * lay.unit;
    const x = s.x[i] ?? 0;
    const hang = hangs.current[i];
    const back = backs.current[i];
    const cullMargin = w * 1.8;
    const offscreen =
      lay.width > 0 &&
      (x < -cullMargin || x > lay.width + cullMargin) &&
      i !== L.active &&
      i !== hover.current.hit &&
      i !== s.drag &&
      i !== L.openIndex &&
      document.activeElement !== slots.current[i];
    if (offscreen) {
      if (hang && hang.style.visibility !== "hidden") hang.style.visibility = "hidden";
      if (back && back.style.visibility !== "hidden") back.style.visibility = "hidden";
      return;
    }
    if (hang && hang.style.visibility) hang.style.visibility = "";
    if (back && L.lifted !== i && back.style.visibility) back.style.visibility = "";
    const theta = s.sw[i] ?? 0;
    const e = clamp(s.e[i] ?? 0, 0, 1.2);
    const lit = clamp(e, 0, 1);
    // Flat against the wall a frame can't turn; it faces the pointer only as far as it has lifted off.
    const ty = (s.ty[i] ?? 0) * lit;
    const left = `translate3d(${(x - w / 2).toFixed(2)}px,0,0)`;
    if (hang) hang.style.transform = left;
    if (back) back.style.transform = `${left} rotate(${theta.toFixed(3)}deg)`;
    const swing = swings.current[i];
    if (swing) swing.style.transform = `rotate(${theta.toFixed(3)}deg)`;
    const tilt = tilts.current[i];
    if (tilt) tilt.style.transform = `perspective(${PERSPECTIVE}px) translateZ(${(LIFT_Z * e).toFixed(2)}px) rotateX(${(TILT_X * e).toFixed(3)}deg) rotateY(${ty.toFixed(3)}deg) scale(${((1 + LIFT_SCALE * e) / SUPERSAMPLE).toFixed(4)})`;
    const light = lights.current[i];
    if (light) light.style.opacity = lit.toFixed(3);
    const wash = washes.current[i];
    if (wash) wash.style.opacity = lit.toFixed(3);
    const glare = glares.current[i];
    if (glare) glare.style.transform = `translate3d(${(-ty * 3 - theta * 1.6).toFixed(2)}%,0,0)`;
    const shadow = shadows.current[i];
    if (shadow) {
      shadow.style.transform = `translate3d(${(-ty * 1.4).toFixed(2)}px,${(lay.unit * 0.04 + 10 * e).toFixed(2)}px,0) scale(${(1 + 0.035 * e).toFixed(4)},${(1 + 0.07 * e).toFixed(4)})`;
      shadow.style.opacity = (1 - 0.3 * lit).toFixed(3);
    }
    let others = 0;
    for (let k = 0; k < n; k++) if (k !== i) others = Math.max(others, s.e[k] ?? 0);
    const dim = dims.current[i];
    if (dim) dim.style.opacity = (0.08 * clamp(others, 0, 1) * (1 - lit)).toFixed(4);
  }, []);

  const step = React.useCallback((now: number) => {
    const s = sim.current;
    const { layout: lay, shapes: list, count: n, visible } = live.current;
    if (!visible) {
      s.raf = 0;
      s.last = 0;
      return;
    }
    // Keep real time when frames come slowly (a busy screen recorder, a slow phone): up to 100 ms a frame, in sub-steps of at most 11.5 ms.
    const dt = s.last ? Math.min(0.1, (now - s.last) / 1000) : 1 / 60;
    s.last = now;
    const sub = Math.max(3, Math.ceil(dt / 0.0115));
    const h = dt / sub;
    const margin = MARGIN * lay.unit;
    const restoring = now > s.free;
    const activeSwiping = pointer.current.id >= 0 && pointer.current.moved;
    const baseStiff = activeSwiping ? 90 : 44;
    const dampRatio = activeSwiping ? 0.9 : 0.94;
    for (let k = 0; k < sub; k++) {
      for (let i = 0; i < n; i++) {
        const shape = list[i];
        if (!shape) continue;
        const len = pendulum(lay, shape, i);
        if (i !== s.drag) {
          const before = s.vx[i] ?? 0;
          const stiff = restoring ? baseStiff : 0;
          const damp = restoring ? 2 * Math.sqrt(baseStiff) * dampRatio : 3.2;
          const ax = -stiff * ((s.x[i] ?? 0) - (s.tx[i] ?? 0)) - damp * before;
          s.vx[i] = before + ax * h;
          s.x[i] = (s.x[i] ?? 0) + (s.vx[i] ?? 0) * h;
        }
        const ae = -150 * ((s.e[i] ?? 0) - (s.te[i] ?? 0)) - 2 * Math.sqrt(150) * 0.78 * (s.ve[i] ?? 0);
        s.ve[i] = (s.ve[i] ?? 0) + ae * h;
        s.e[i] = (s.e[i] ?? 0) + (s.ve[i] ?? 0) * h;
        const at = -110 * ((s.ty[i] ?? 0) - (s.tty[i] ?? 0)) - 2 * Math.sqrt(110) * 0.72 * (s.vty[i] ?? 0);
        s.vty[i] = (s.vty[i] ?? 0) + at * h;
        s.ty[i] = (s.ty[i] ?? 0) + (s.vty[i] ?? 0) * h;
        const rest = restTilt(i) * (1 - clamp(s.e[i] ?? 0, 0, 1));
        const as = -(SWING_G / len) * ((s.sw[i] ?? 0) - rest) - SWING_DAMP * (s.vsw[i] ?? 0);
        s.vsw[i] = (s.vsw[i] ?? 0) + as * h;
        s.sw[i] = clamp((s.sw[i] ?? 0) + (s.vsw[i] ?? 0) * h, -SWING_MAX, SWING_MAX);
      }
      resolveContacts(s, lay, list, margin);
    }
    // Every hook's real motion this frame (the hand, a shove from a neighbour, a rail-end stop, the spring home) swings its wire when it speeds up, slows or stops.
    const follow = 1 - Math.exp(-dt / 0.035);
    for (let i = 0; i < n; i++) {
      const shape = list[i];
      const x = s.x[i] ?? 0;
      const was = s.hv[i] ?? 0;
      const hv = was + ((x - (s.hx[i] ?? x)) / dt - was) * follow;
      s.hx[i] = x;
      s.hv[i] = hv;
      if (shape) s.vsw[i] = (s.vsw[i] ?? 0) + clamp((hv - was) * (DEG / pendulum(lay, shape, i)) * (i === s.drag ? DRAG_COUPLING : SWING_COUPLING), -40, 40);
    }
    if (s.drag >= 0) s.vx[s.drag] = s.hv[s.drag] ?? 0;
    const total = live.current.ringTotal;
    if (live.current.cyclic && total > 0 && lay.width > 0) {
      for (let i = 0; i < n; i++) {
        const shape = list[i];
        if (!shape) continue;
        const w = shape.w * lay.unit;
        const x = s.x[i] ?? 0;
        const rightCut = lay.width + w / 2 + 24;
        const leftCut = -w / 2 - 24;
        const tx = s.tx[i] ?? x;
        if (x > rightCut && tx > lay.width / 2 + total / 2 && x - total < leftCut + 8) {
          s.x[i] = x - total;
          s.hx[i] = (s.hx[i] ?? x) - total;
          s.tx[i] = tx - total;
        } else if (x < leftCut && tx < lay.width / 2 - total / 2 && x + total > rightCut - 8) {
          s.x[i] = x + total;
          s.hx[i] = (s.hx[i] ?? x) + total;
          s.tx[i] = tx + total;
        }
      }
    }
    let busy = s.drag >= 0 || now < s.free;
    for (let i = 0; i < n; i++) {
      paint(i);
      const rest = restTilt(i) * (1 - clamp(s.e[i] ?? 0, 0, 1));
      if (Math.abs(s.vx[i] ?? 0) > 0.4 || (restoring && Math.abs((s.x[i] ?? 0) - (s.tx[i] ?? 0)) > 0.25) || Math.abs((s.e[i] ?? 0) - (s.te[i] ?? 0)) > 0.002 || Math.abs(s.ve[i] ?? 0) > 0.01 || Math.abs((s.ty[i] ?? 0) - (s.tty[i] ?? 0)) > 0.02 || Math.abs(s.vty[i] ?? 0) > 0.05 || Math.abs((s.sw[i] ?? 0) - rest) > 0.02 || Math.abs(s.vsw[i] ?? 0) > 0.05) busy = true;
    }
    if (busy) s.raf = requestAnimationFrame(step);
    else {
      s.raf = 0;
      s.last = 0;
      for (let i = 0; i < n; i++) {
        if (restoring) s.x[i] = s.tx[i] ?? 0;
        s.hx[i] = s.x[i] ?? 0; s.hv[i] = 0;
        s.vx[i] = 0; s.e[i] = s.te[i] ?? 0; s.ve[i] = 0; s.ty[i] = s.tty[i] ?? 0; s.vty[i] = 0;
        s.sw[i] = restTilt(i) * (1 - clamp(s.e[i] ?? 0, 0, 1)); s.vsw[i] = 0;
        paint(i);
      }
    }
  }, [paint]);

  const kick = React.useCallback(() => {
    const s = sim.current;
    if (live.current.reduced) {
      for (let i = 0; i < live.current.count; i++) {
        s.x[i] = s.tx[i] ?? 0; s.vx[i] = 0; s.hx[i] = s.x[i] ?? 0; s.hv[i] = 0;
        s.e[i] = s.te[i] ?? 0; s.ve[i] = 0;
        s.ty[i] = s.tty[i] ?? 0; s.vty[i] = 0;
        s.sw[i] = restTilt(i) * (1 - clamp(s.e[i] ?? 0, 0, 1)); s.vsw[i] = 0;
        paint(i);
      }
      return;
    }
    if (!live.current.visible) return;
    if (!s.raf) { s.last = 0; s.raf = requestAnimationFrame(step); }
  }, [paint, step]);

  const impulse = React.useCallback((i: number, amount: number) => {
    const s = sim.current;
    if (live.current.reduced || i < 0 || i >= live.current.count) return;
    s.vsw[i] = (s.vsw[i] ?? 0) + amount;
    kick();
  }, [kick]);

  React.useLayoutEffect(() => {
    if (!layout.width) return;
    const s = sim.current;
    const { xs, total, cyclic } = targetsFor(layout, current, live.current.carouselIndex);
    live.current.cyclic = cyclic;
    live.current.ringTotal = total;
    const fresh = s.x.length !== count;
    for (let i = 0; i < count; i++) {
      let tx = (xs[i] ?? 0) + (layout.carousel ? pointer.current.swipe : 0);
      if (total > 0) {
        const rel = tx - layout.width / 2;
        const wrappedRel = ((((rel + total / 2) % total) + total) % total) - total / 2;
        tx = layout.width / 2 + wrappedRel;
        if (!fresh && !reduced) {
          const refX = s.x[i] ?? s.tx[i] ?? tx;
          tx += Math.round((refX - tx) / total) * total;
        }
      }
      s.tx[i] = tx;
      s.te[i] = i === current ? 1 : i === hover.current.hit ? 0.85 : 0;
      if (i !== current && i !== hover.current.hit) s.tty[i] = 0;
      if (fresh || reduced) {
        s.x[i] = s.tx[i] ?? 0; s.vx[i] = 0; s.hx[i] = s.x[i] ?? 0; s.hv[i] = 0;
        s.e[i] = s.te[i] ?? 0; s.ve[i] = 0;
        s.ty[i] = s.tty[i] ?? 0; s.vty[i] = 0;
        s.sw[i] = restTilt(i) * (1 - (s.e[i] ?? 0)); s.vsw[i] = 0;
      }
    }
    if (fresh) {
      for (const list of [s.x, s.vx, s.tx, s.sw, s.vsw, s.e, s.ve, s.te, s.ty, s.vty, s.tty, s.hx, s.hv]) list.length = count;
    }
    for (let i = 0; i < count; i++) paint(i);
    kick();
  }, [layout, current, count, reduced, targetsFor, paint, kick]);

  const previous = React.useRef(null as number | null);
  React.useEffect(() => {
    const old = previous.current;
    previous.current = current;
    requested.current = undefined;
    if (old === current) return;
    const wrap = (i: number) => (live.current.cyclic && count > 0 ? ((i % count) + count) % count : i);
    if (current !== null) {
      live.current.carouselIndex = current;
      impulse(wrap(current - 1), NEIGHBOUR_KICK);
      impulse(wrap(current + 1), -NEIGHBOUR_KICK);
    }
    if (old !== null) { impulse(wrap(old - 1), -NEIGHBOUR_KICK * 0.5); impulse(wrap(old + 1), NEIGHBOUR_KICK * 0.5); }
  }, [current, count, impulse]);

  // First scene: a light brush along the rail. Starts when the rail approaches the viewport so it doesn't compete with initial hero tear/scroll.
  const brushed = React.useRef({ done: false, timers: [] as number[] });
  const startBrush = React.useCallback(() => {
    const b = brushed.current;
    if (b.done || live.current.reduced || !live.current.layout.width || !live.current.visible) return;
    b.done = true;
    const n = live.current.count;
    for (let i = 0; i < n; i++) b.timers.push(window.setTimeout(() => impulse(i, 18 - i * 1.2), 140 + i * 60));
  }, [impulse]);

  React.useEffect(() => {
    if (layout.width && !reduced) startBrush();
  }, [layout.width, reduced, count, startBrush]);

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === "undefined") {
      live.current.visible = true;
      startBrush();
      kick();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const next = entry.isIntersecting;
        if (live.current.visible === next) return;
        live.current.visible = next;
        if (next) {
          startBrush();
          kick();
        } else if (sim.current.raf) {
          cancelAnimationFrame(sim.current.raf);
          sim.current.raf = 0;
          sim.current.last = 0;
        }
      },
      { rootMargin: "140px 0px", threshold: 0.01 },
    );
    io.observe(stage);
    return () => io.disconnect();
  }, [kick, startBrush]);

  React.useEffect(() => () => {
    const b = brushed.current;
    b.timers.forEach((t) => window.clearTimeout(t));
    b.timers = [];
    b.done = false;
  }, []);

  React.useEffect(() => () => { cancelAnimationFrame(sim.current.raf); sim.current.raf = 0; }, []);

  React.useLayoutEffect(() => {
    if (openIndex !== null || lifted !== null || returnFocus.current === null) return;
    const index = returnFocus.current;
    returnFocus.current = null;
    slots.current[index]?.focus({ preventScroll: true });
  }, [openIndex, lifted]);

  const choose = React.useCallback((index: number | null) => {
    if (index === live.current.active || index === requested.current) return;
    requested.current = index;
    if (!host.current.controlled) setActiveState(index);
    host.current.onActiveChange?.(index);
  }, []);

  const stop = React.useCallback(() => setPlaying(false), []);

  // Autoplay keeps a fixed beat (first print at 1.1 s, then every interval) so a busy main thread can't stretch the cycle.
  const beat = React.useRef(0);
  React.useEffect(() => {
    if (!playing || reduced || openIndex !== null || count === 0 || !layout.width) { beat.current = 0; return; }
    const start = performance.now();
    if (!beat.current || beat.current < start - interval) beat.current = start + (current === null ? 1100 : interval);
    let timer = window.setTimeout(function advance() {
      const now = live.current.active;
      beat.current += interval;
      choose(now === null ? (live.current.layout.carousel ? live.current.carouselIndex : 0) : (now + 1) % live.current.count);
      timer = window.setTimeout(advance, Math.max(0, beat.current - performance.now()));
    }, Math.max(0, beat.current - start));
    return () => window.clearTimeout(timer);
  }, [playing, reduced, openIndex, count, interval, layout.width, choose, current]);

  const open = React.useCallback((index: number) => {
    stop();
    choose(index);
    setOpenIndex(index);
    host.current.onOpenChange?.(index);
  }, [choose, stop]);

  const sourceRect = React.useCallback(() => (openIndex === null ? null : tilts.current[openIndex]?.getBoundingClientRect() ?? null), [openIndex]);
  const onLift = React.useCallback((lift: boolean) => setLifted(lift ? openIndex : null), [openIndex]);
  const onDetailClose = React.useCallback(() => {
    const index = openIndex;
    if (index === null) return;
    returnFocus.current = index;
    setOpenIndex(null);
    host.current.onOpenChange?.(null);
    impulse(index, index % 2 ? 22 : -22);
  }, [openIndex, impulse]);

  function nearest(clientX: number, clientY: number) {
    const stage = stageRef.current;
    if (!stage) return null;
    const box = stage.getBoundingClientRect();
    const x = clientX - box.left;
    const y = clientY - box.top;
    const { layout: lay, shapes: list, count: n } = live.current;
    const s = sim.current;
    let best = null as number | null;
    let distance = Infinity;
    for (let i = 0; i < n; i++) {
      const shape = list[i];
      if (!shape) continue;
      const [l, r] = reach(s, lay, shape, i);
      const cx = s.x[i] ?? 0;
      const bottom = (lay.tops[i] ?? 0) + shape.h * lay.unit + 30;
      if (x < cx + l - 4 || x > cx + r + 4 || y < lay.railTop - 4 || y > bottom) continue;
      const d = Math.abs(x - cx);
      if (d < distance) { best = i; distance = d; }
    }
    return best;
  }

  function aim(index: number, clientX: number) {
    const stage = stageRef.current;
    const shape = live.current.shapes[index];
    if (!stage || !shape) return;
    const s = sim.current;
    const local = clientX - stage.getBoundingClientRect().left;
    const half = (shape.w * live.current.layout.unit) / 2;
    for (let i = 0; i < live.current.count; i++) s.tty[i] = i === index ? clamp((local - (s.x[index] ?? 0)) / half, -1, 1) * TILT_Y : 0;
    kick();
  }

  const onPointerMove = (event: React.PointerEvent) => {
    const p = pointer.current;
    const s = sim.current;
    const stage = stageRef.current;
    const lay = live.current.layout;
    if (p.id === event.pointerId && stage) {
      const dx = event.clientX - p.x;
      const now = stamp(event);
      if (!p.moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(event.clientY - p.y)) {
        p.moved = true;
        stop();
        if (stage.isConnected) {
          try { stage.setPointerCapture(event.pointerId); } catch {}
        }
        if (!lay.carousel && p.index >= 0) {
          s.drag = p.index;
          s.grab = event.clientX - stage.getBoundingClientRect().left - (s.x[p.index] ?? 0);
        }
      }
      if (p.moved) {
        const v = (event.clientX - p.lastX) / Math.max(1, now - p.lastT);
        p.v = p.v * 0.6 + v * 0.4;
        p.lastX = event.clientX;
        p.lastT = now;
        if (s.drag >= 0) {
          s.x[s.drag] = event.clientX - stage.getBoundingClientRect().left - s.grab;
          s.free = now + 900;
          kick();
        } else if (lay.carousel) {
          const swipeDx = dx * 0.72;
          p.swipe = swipeDx;
          const { xs, total } = targetsFor(lay, live.current.active, live.current.carouselIndex);
          for (let i = 0; i < live.current.count; i++) {
            let tx = (xs[i] ?? 0) + swipeDx;
            if (total > 0) {
              const rel = tx - lay.width / 2;
              const wrappedRel = ((((rel + total / 2) % total) + total) % total) - total / 2;
              tx = lay.width / 2 + wrappedRel;
              const refX = s.x[i] ?? s.tx[i] ?? tx;
              tx += Math.round((refX - tx) / total) * total;
            }
            s.tx[i] = tx;
          }
          kick();
        }
      }
      return;
    }
    if (event.pointerType !== "mouse" || live.current.openIndex !== null) return;
    const hit = nearest(event.clientX, event.clientY);
    const nowT = stamp(event);
    const dt = Math.max(1, nowT - hover.current.t);
    const vx = hover.current.t ? (event.clientX - hover.current.x) / dt : 0;
    hover.current.x = event.clientX;
    hover.current.t = nowT;

    if (hit !== hover.current.hit) {
      hover.current.hit = hit ?? -1;
      if (hit !== null) {
        const dir = vx !== 0 ? -Math.sign(vx) : hit % 2 ? 1 : -1;
        const nudge = Math.abs(vx) > 0.08 ? clamp(-vx * 22, -24, 24) : dir * 13;
        impulse(hit, nudge);
      }
    } else if (hit !== null && Math.abs(vx) > 0.35) {
      impulse(hit, clamp(-vx * 2.4, -4, 4));
    }

    if (lay.carousel) {
      for (let i = 0; i < live.current.count; i++) {
        s.te[i] = i === live.current.active ? 1 : i === hit ? 0.85 : 0;
      }
      if (hit !== null) {
        aim(hit, event.clientX);
      } else {
        for (let i = 0; i < live.current.count; i++) s.tty[i] = 0;
        kick();
      }
      return;
    }

    const now = live.current.active;
    if (now !== null && hit !== now && stage) {
      const shape = live.current.shapes[now];
      const box = stage.getBoundingClientRect();
      const local = event.clientX - box.left;
      const keep = shape ? Math.abs(local - (s.x[now] ?? 0)) < (shape.w * lay.unit * LIFT_GROW) / 2 + 10 : false;
      if (keep && event.clientY - box.top < lay.stageH) { aim(now, event.clientX); return; }
    }
    if (hit !== null) { stop(); choose(hit); aim(hit, event.clientX); }
  };

  const onPointerDown = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    const hit = nearest(event.clientX, event.clientY);
    const now = stamp(event);
    pendingOpen.current = -1;
    pointer.current = { id: event.pointerId, index: hit ?? -1, x: event.clientX, y: event.clientY, moved: false, kind: event.pointerType, swipe: 0, lastX: event.clientX, lastT: now, v: 0 };
  };

  const finishPointer = (event: React.PointerEvent, cancelled: boolean) => {
    const p = pointer.current;
    if (p.id !== event.pointerId) return;
    const s = sim.current;
    const stage = stageRef.current;
    if (stage?.hasPointerCapture(event.pointerId)) {
      try { stage.releasePointerCapture(event.pointerId); } catch {}
    }
    pointer.current = { ...p, id: -1 };
    if (s.drag >= 0) {
      // Let go mid-motion and the print slides on; stop first and it stays where the hand left it.
      const idle = stamp(event) - p.lastT;
      s.vx[s.drag] = idle < 140 ? p.v * 1000 * (1 - idle / 140) : 0;
      s.drag = -1;
      s.free = performance.now() + 700;
      kick();
      return;
    }
    const lay = live.current.layout;
    if (p.moved && lay.carousel) {
      const swipeDx = (event.clientX - p.x) * 0.72;
      const from = live.current.active ?? live.current.carouselIndex;
      const pitch = Math.max(120, ((live.current.shapes[from]?.w ?? 1.4) + GAP) * lay.unit);
      let step = 0;
      if (Math.abs(swipeDx) > 36) {
        const rawSteps = Math.round(-swipeDx / (pitch * 1.15));
        step = clamp(rawSteps !== 0 ? rawSteps : (swipeDx < 0 ? 1 : -1), -2, 2);
      } else if (Math.abs(p.v) > 0.45) {
        step = p.v < 0 ? 1 : -1;
      }
      pointer.current.swipe = 0;
      const n = live.current.count;
      const next = live.current.cyclic && n > 0
        ? (((from + step) % n) + n) % n
        : clamp(from + step, 0, n - 1);
      live.current.carouselIndex = next;
      if (next === live.current.active || controlled) {
        const { xs, total } = targetsFor(lay, controlled ? live.current.active : next, next);
        for (let i = 0; i < n; i++) {
          let tx = xs[i] ?? 0;
          if (total > 0) {
            const rel = tx - lay.width / 2;
            tx = lay.width / 2 + (((((rel + total / 2) % total) + total) % total) - total / 2);
            const refX = s.x[i] ?? s.tx[i] ?? tx;
            tx += Math.round((refX - tx) / total) * total;
          }
          s.tx[i] = tx;
        }
        kick();
      }
      choose(next);
      return;
    }
    if (cancelled || p.moved || p.index < 0) return;
    stop();
    if ((p.kind !== "mouse" || lay.carousel) && live.current.active !== p.index) choose(p.index);
    else pendingOpen.current = p.index;
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    stop();
    const from = current ?? focusIndex;
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = event.key === "Home"
      ? 0
      : event.key === "End"
        ? count - 1
        : live.current.cyclic && count > 0
          ? (((from + delta) % count) + count) % count
          : clamp(from + delta, 0, count - 1);
    setFocusIndex(next);
    choose(next);
    slots.current[next]?.focus({ preventScroll: true });
  };

  const wheelStamp = React.useRef(0);
  const wheelAcc = React.useRef(0);
  const wheelLastAt = React.useRef(0);
  const stepCarousel = React.useCallback((delta: number) => {
    stop();
    const from = current ?? live.current.carouselIndex;
    const n = live.current.count;
    const next = live.current.cyclic && n > 0
      ? (((from + delta) % n) + n) % n
      : clamp(from + delta, 0, n - 1);
    setFocusIndex(next);
    choose(next);
  }, [choose, current, stop]);

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const handleWheel = (event: WheelEvent) => {
      if (!live.current.layout.carousel) return;
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      // Block browser back/forward edge swipe navigation when wheeling horizontally on the rail
      event.preventDefault();
      const now = performance.now();
      if (now - wheelLastAt.current > 180) wheelAcc.current = 0;
      wheelLastAt.current = now;
      if (now - wheelStamp.current < 560) {
        wheelAcc.current = 0;
        return;
      }
      wheelAcc.current += event.deltaX;
      if (Math.abs(wheelAcc.current) < 42) return;
      const dir = wheelAcc.current > 0 ? 1 : -1;
      wheelAcc.current = 0;
      wheelStamp.current = now;
      stepCarousel(dir);
    };
    stage.addEventListener("wheel", handleWheel, { passive: false });
    return () => stage.removeEventListener("wheel", handleWheel);
  }, [stepCarousel]);

  const currentItem = current === null ? null : items[current];
  const byline = currentItem ? [[currentItem.artist, currentItem.year].filter(Boolean).join(", "), currentItem.tag].filter(Boolean).join(" · ") : "";
  const U = layout.unit;
  const blur = Math.max(3, U * 0.05);

  return (
    <section
      {...rest}
      data-slot="picture-rail-gallery"
      data-mode={layout.carousel ? "carousel" : "rail"}
      data-active={current ?? ""}
      aria-roledescription="picture rail gallery"
      className={`relative isolate w-full overflow-hidden [contain:layout_style_paint] bg-background text-foreground ${className ?? ""}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" />
      {(eyebrow || heading) && (
        <header className="relative z-10 mt-0 flex flex-col items-center gap-1 px-4 sm:px-6 pt-0 text-center">
          {eyebrow && <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">{eyebrow}</p>}
          {heading && <h2 className="text-balance text-[1.95rem] font-normal leading-[1.08] tracking-[0.01em] text-[#722F37] sm:text-[3rem] lg:text-[3.5rem]">{heading}</h2>}
        </header>
      )}

      <div
        ref={stageRef}
        data-stage
        role="group"
        aria-label={heading ?? "Picture rail"}
        className={`relative mt-5 sm:mt-9 w-full touch-pan-y overscroll-x-none select-none ${layout.carousel ? "cursor-grab active:cursor-grabbing" : ""}`}
        style={{ height: layout.stageH, overflowX: "clip" }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={(event) => finishPointer(event, false)}
        onPointerCancel={(event) => finishPointer(event, true)}
        onPointerLeave={(event) => {
          hover.current.hit = -1;
          if (event.pointerType !== "mouse" || pointer.current.id >= 0) return;
          for (let i = 0; i < count; i++) {
            sim.current.tty[i] = 0;
            sim.current.te[i] = i === live.current.active ? 1 : 0;
          }
          if (!layout.carousel && !document.activeElement?.matches("[data-frame]:focus-visible")) choose(null);
          kick();
        }}
        onKeyDown={onKeyDown}
      >
        <div aria-hidden="true" data-rail className="pointer-events-none absolute inset-x-0 z-[1]" style={{ top: layout.railTop, height: layout.railT }}>
          <div className="absolute inset-x-0 top-full h-3.5 bg-[#4E1D23] opacity-[0.14] blur-[6px]" />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, #8C3C46 0%, #582229 22%, #3D151A 48%, #722F37 82%, #4E1D23 100%)",
              boxShadow: "0 1px 0 rgba(78,29,35,0.28), 0 -1px 0 rgba(250,245,234,0.25)",
            }}
          />
          <div className="absolute inset-x-0 top-[44%] h-[2px] bg-black/35" />
          <div className="absolute inset-x-0 top-0 h-px bg-[#FAF5EA]/45" />
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
          {items.map((item, i) => {
            const shape = shapes[i];
            if (!shape) return null;
            const w = shape.w * U;
            const h = shape.h * U;
            const top = layout.tops[i] ?? 0;
            const rOuter = clamp(U * 0.068, 9, 15);
            return (
              <div key={item.id} ref={(node) => { backs.current[i] = node; }} className="absolute left-0 top-0" style={{ width: w, height: 0, transformOrigin: `${w / 2}px ${layout.pivotY + 1}px`, visibility: lifted === i ? "hidden" : undefined }}>
                <span
                  ref={(node) => { washes.current[i] = node; }}
                  data-wash
                  className="absolute opacity-0 [--wash:color-mix(in_oklab,#FAF5EA_65%,transparent)]"
                  style={{ left: -w * 0.4, width: w * 1.8, top: top - h * 0.35, height: h * 1.6, background: "radial-gradient(closest-side, var(--wash), transparent)" }}
                />
                <span className="absolute opacity-[0.22] will-change-transform [transform:translateZ(0)]" style={{ left: 0, top, width: w, height: h, filter: `blur(${blur.toFixed(1)}px)` }}>
                  <span ref={(node) => { shadows.current[i] = node; }} className="absolute inset-0 bg-[#3B1519]" style={{ borderRadius: rOuter }} />
                </span>
              </div>
            );
          })}
        </div>

        {items.map((item, i) => {
          const shape = shapes[i];
          if (!shape) return null;
          const w = shape.w * U;
          const h = shape.h * U;
          const top = layout.tops[i] ?? 0;
          const lit = current === i;
          const anchorY = top + 2;
          const anchors = [w * 0.23, w * 0.77];
          const rOuter = clamp(U * 0.068, 9, 15);
          return (
            <div key={item.id} ref={(node) => { hangs.current[i] = node; }} data-hang={i} className="pointer-events-none absolute left-0 top-0" style={{ width: w, height: 0, zIndex: lit ? 30 : 10 + i }}>
              {anchors.map((ax) => (
                <TrackGlider key={ax} x={ax} railTop={layout.railTop} railT={layout.railT} pivotY={layout.pivotY} />
              ))}
              {item.tag && (
                <span data-label className={`absolute whitespace-nowrap rounded-[3px] border border-border bg-card px-1.5 py-[3px] text-[10px] font-medium leading-none tabular-nums shadow-[0_1px_2px_color-mix(in_oklab,var(--color-foreground)_10%,transparent)] ${lit ? "text-card-foreground" : "text-muted-foreground"}`} style={{ top: top + h + 10, right: 0 }}>
                  {lit && <span aria-hidden="true" className="mr-1 inline-block size-1.5 rounded-full bg-chart-2 align-middle" />}
                  {item.tag}
                </span>
              )}
              <span ref={(node) => { swings.current[i] = node; }} data-swing className="absolute left-0 top-0" style={{ width: w, height: 0, transformOrigin: `${w / 2}px ${layout.pivotY + 1}px`, visibility: lifted === i ? "hidden" : undefined }}>
                <svg aria-hidden="true" className="pointer-events-none absolute left-0 top-0 overflow-visible text-[#4E1D23]" width={Math.max(1, w)} height={Math.max(1, anchorY)}>
                  {anchors.map((ax) => (
                    <g key={ax}>
                      <line x1={ax + 0.8} y1={layout.pivotY - 2} x2={ax + 0.8} y2={anchorY} stroke="black" strokeOpacity="0.16" strokeWidth="1.6" />
                      <line x1={ax} y1={layout.pivotY - 2} x2={ax} y2={anchorY} stroke="currentColor" strokeOpacity="0.72" strokeWidth="1.3" />
                      <line x1={ax - 0.35} y1={layout.pivotY - 2} x2={ax - 0.35} y2={anchorY} stroke="#FAF5EA" strokeOpacity="0.45" strokeWidth="0.45" />
                    </g>
                  ))}
                </svg>
                <button
                  ref={(node) => { slots.current[i] = node; }}
                  type="button"
                  data-frame={i}
                  data-lit={lit || undefined}
                  tabIndex={i === (current ?? focusIndex) ? 0 : -1}
                  aria-label={item.title}
                  aria-describedby={`${uid}-caption`}
                  aria-pressed={lit}
                  className="pointer-events-auto absolute cursor-pointer outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-ring"
                  style={{ left: 0, top, width: w, height: h, borderRadius: rOuter }}
                  onFocus={() => { setFocusIndex(i); if (pointer.current.id < 0) { stop(); choose(i); } }}
                  onClick={(event) => { const pending = pendingOpen.current; pendingOpen.current = -1; if (event.detail === 0 || pending === i) open(i); }}
                >
                  <span ref={(node) => { tilts.current[i] = node; }} data-tilt className="absolute block" style={{ left: (-(SUPERSAMPLE - 1) * w) / 2, top: (-(SUPERSAMPLE - 1) * h) / 2, width: w * SUPERSAMPLE, height: h * SUPERSAMPLE, transform: `scale(${1 / SUPERSAMPLE})` }}>
                    <span className="absolute inset-0 block" style={{ zoom: SUPERSAMPLE }}>
                      <FrameArt
                        item={item}
                        shape={shape}
                        unit={U}
                        lightRef={(node) => { lights.current[i] = node; }}
                        glareRef={(node) => { glares.current[i] = node; }}
                        dimRef={(node) => { dims.current[i] = node; }}
                      />
                    </span>
                  </span>
                </button>
              </span>
            </div>
          );
        })}
      </div>

      {layout.carousel && count > 1 && (
        <div className="relative z-10 mt-1 flex items-center justify-center gap-2.5 sm:gap-1.5" role="group" aria-label={heading ?? "Prints"}>
          <button
            type="button"
            onClick={() => stepCarousel(-1)}
            aria-label="Sebelumnya"
            className="inline-flex size-8 items-center justify-center rounded-full border border-[#722F37]/20 bg-[#FAF5EA]/85 text-[#722F37] transition-colors hover:bg-[#722F37] hover:text-[#FAF5EA] sm:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 3 5 8l5 5" />
            </svg>
          </button>
          <div className="flex items-center gap-1.5">
            {items.map((item, i) => (
              <button key={item.id} type="button" aria-label={item.title} aria-current={carouselIndex === i} onClick={() => { stop(); choose(i); }} className={`h-1.5 rounded-full outline-none transition-[width,background-color] duration-300 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none ${carouselIndex === i ? "w-6 bg-foreground" : "w-1.5 bg-foreground/25 hover:bg-foreground/45"}`} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => stepCarousel(1)}
            aria-label="Berikutnya"
            className="inline-flex size-8 items-center justify-center rounded-full border border-[#722F37]/20 bg-[#FAF5EA]/85 text-[#722F37] transition-colors hover:bg-[#722F37] hover:text-[#FAF5EA] sm:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 3 5 5-5 5" />
            </svg>
          </button>
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center gap-2 px-4 pb-1 pt-2 sm:px-6 sm:pb-2 sm:pt-3 text-center">
        <div id={`${uid}-caption`} aria-live="polite" className="min-h-[2.75rem]">
          <p className="text-sm font-medium">{currentItem ? currentItem.title : caption}</p>
          {currentItem && <p className="mt-0.5 text-[13px] text-muted-foreground">{byline}{byline ? " · " : ""}<span className="text-foreground/80">{labels.open}</span></p>}
        </div>
        {action}
      </div>

      {openIndex !== null && items[openIndex] && shapes[openIndex] && (
        <Detail
          uid={uid}
          item={items[openIndex]}
          shape={shapes[openIndex]}
          index={openIndex}
          total={count}
          labels={labels}
          reduced={reduced}
          source={sourceRect}
          onLift={onLift}
          onClose={onDetailClose}
        />
      )}
    </section>
  );
}

function TrackGlider({ x, railTop, railT, pivotY }: { x: number; railTop: number; railT: number; pivotY: number }) {
  const gw = Math.round(clamp(railT * 0.85, 9, 14));
  const pinR = clamp(railT * 0.24, 2.5, 4);
  const height = pivotY - railTop + pinR + 4;
  return (
    <span aria-hidden="true" className="absolute" style={{ left: x - gw / 2, top: railTop - 2, width: gw, height }}>
      <span
        className="absolute inset-x-0 top-0 block rounded-[3px]"
        style={{
          height: railT + 4,
          background: CLAMP_METAL,
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.55), 0 2px 4px rgba(78,29,35,0.28)",
        }}
      >
        <span className="absolute inset-x-[2px] top-[3px] bottom-[3px] rounded-[1.5px]" style={{ background: CLAMP_WINE }} />
      </span>
      <span
        className="absolute left-1/2 -translate-x-1/2 rounded-full border border-[#4E1D23]/60"
        style={{
          bottom: 0,
          width: pinR * 2,
          height: pinR * 2,
          background: CLAMP_METAL,
          boxShadow: "0 1px 2px rgba(78,29,35,0.35)",
        }}
      />
    </span>
  );
}

function EdgeClamps({ unit }: { unit: number }) {
  const gripW = clamp(unit * 0.14, 16, 28);
  const gripH = clamp(unit * 0.048, 6, 10);
  const dot = Math.max(3, gripH * 0.45);
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20 block">
      {[0.23, 0.77].map((pos) => (
        <span
          key={pos}
          className="absolute block rounded-[3px]"
          style={{
            left: `calc(${pos * 100}% - ${gripW / 2}px)`,
            top: -gripH * 0.45,
            width: gripW,
            height: gripH,
            background: CLAMP_METAL,
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), 0 2px 4px rgba(78,29,35,0.28)",
          }}
        >
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: dot,
              height: dot,
              background: "#4E1D23",
              boxShadow: "0 0 0 0.75px rgba(250,245,234,0.4)",
            }}
          />
        </span>
      ))}
    </span>
  );
}

const FRAME_GRADIENT = {
  wine: "linear-gradient(155deg, #8C3C46 0%, #722F37 48%, #4E1D23 100%)",
  walnut: "repeating-linear-gradient(92deg, transparent 0 3px, rgba(239,223,187,0.05) 3px 4px, transparent 4px 8px), linear-gradient(155deg, #6E4234 0%, #523025 52%, #3B2018 100%)",
  cream: "linear-gradient(155deg, #FAF5EA 0%, #EFE2C5 55%, #E3CFA8 100%)",
} as const;

function FrameArt({ item, shape, unit, lit, hideClamps, lightRef, glareRef, dimRef }: {
  item: PictureRailItem;
  shape: Shape;
  unit: number;
  lit?: number;
  hideClamps?: boolean;
  lightRef?: (node: HTMLSpanElement | null) => void;
  glareRef?: (node: HTMLSpanElement | null) => void;
  dimRef?: (node: HTMLSpanElement | null) => void;
}) {
  const styleKey = normalizeFrame(shape.frame);
  const m = Math.max(4, shape.mold * unit);
  const mat = shape.mat * unit;
  const matB = shape.matB * unit;
  const bevel = clamp(unit * 0.012, 1, 2.5);
  const rOuter = clamp(unit * 0.068, 9, 15);
  const rInnerMat = Math.max(4, rOuter - m * 0.55);
  const rPhoto = Math.max(3, rInnerMat - (mat > 0 ? 3 : 0));
  const rimHighlight =
    styleKey === "cream"
      ? "inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -1px 0 rgba(114,47,55,0.18), 0 0 0 1px rgba(114,47,55,0.24)"
      : "inset 0 1px 0 rgba(250,245,234,0.28), inset 0 -1.5px 0 rgba(0,0,0,0.32), 0 0 0 0.8px rgba(78,29,35,0.45)";

  return (
    <>
      {!hideClamps && <EdgeClamps unit={unit} />}
      <span
        className="absolute inset-0 block"
        style={{
          borderRadius: rOuter,
          background: FRAME_GRADIENT[styleKey],
          boxShadow: rimHighlight,
        }}
      >
        <span
          className="absolute block overflow-hidden"
          style={{
            inset: m,
            borderRadius: rInnerMat,
            background: mat ? "linear-gradient(160deg, #FAF5EA 0%, #EFE2C4 100%)" : "var(--color-muted)",
            boxShadow:
              styleKey === "cream"
                ? "inset 0 0 0 1px rgba(114,47,55,0.16), 0 1px 2px rgba(78,29,35,0.1)"
                : "inset 0 1.5px 3px rgba(0,0,0,0.22), 0 0 0 0.8px rgba(250,245,234,0.25)",
          }}
        >
          <span
            className="absolute block overflow-hidden bg-muted"
            style={{
              left: mat,
              right: mat,
              top: mat,
              bottom: mat + matB,
              borderRadius: mat > 0 ? rPhoto : Math.max(2, rInnerMat - 1),
              boxShadow: mat
                ? `0 0 0 ${bevel}px #FAF5EA, 0 0 0 ${bevel + 0.8}px rgba(114,47,55,0.2), inset 0 1.5px 4px rgba(78,29,35,0.18)`
                : "inset 0 1.5px 4px rgba(78,29,35,0.22)",
            }}
          >
            <img
              src={item.image}
              alt=""
              draggable={false}
              decoding="async"
              ref={(node) => { if (node?.complete && node.naturalWidth > 0) node.dataset.loaded = "true"; }}
              onLoad={(event) => { event.currentTarget.dataset.loaded = "true"; }}
              onError={(event) => { event.currentTarget.dataset.failed = "true"; }}
              className="pointer-events-none absolute inset-0 size-full select-none object-cover opacity-0 transition-opacity duration-500 data-[failed]:hidden data-[loaded]:opacity-100 motion-reduce:transition-none"
            />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block overflow-hidden"
            style={{ borderRadius: rInnerMat }}
          >
            <span className="absolute inset-0 block" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.12), transparent 28%)" }} />
            <span ref={glareRef} data-glare className="absolute inset-y-0 -left-1/2 block w-[200%]" style={{ background: "linear-gradient(112deg, transparent 38%, rgba(250,245,234,0.15) 44%, rgba(255,255,255,0.05) 50%, transparent 56%)" }} />
          </span>
        </span>
        <span
          ref={lightRef}
          data-light
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block overflow-hidden opacity-0"
          style={{ borderRadius: rOuter, ...(lit === undefined ? null : { opacity: lit }) }}
        >
          <span
            className="absolute block"
            style={{
              left: m * 0.5,
              right: m * 0.5,
              top: 0,
              height: m * 1.4,
              background: `radial-gradient(65% 100% at 50% 0%, color-mix(in oklab, ${WARM} 55%, transparent), transparent)`,
            }}
          />
          <span
            className="absolute block"
            style={{
              inset: m,
              borderRadius: rInnerMat,
              background: `radial-gradient(95% 75% at 50% 10%, color-mix(in oklab, ${WARM} 34%, transparent) 0%, color-mix(in oklab, ${WARM} 10%, transparent) 50%, transparent 82%)`,
            }}
          />
        </span>
        <span
          ref={dimRef}
          data-dim
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block bg-[#2A0E12] opacity-0"
          style={{ borderRadius: rOuter }}
        />
      </span>
    </>
  );
}

function FrameBack({ item, shape, unit }: { item: PictureRailItem; shape: Shape; unit: number }) {
  const w = shape.w * unit;
  const h = shape.h * unit;
  const edge = Math.max(5, shape.mold * unit * 0.9);
  const cw = w - edge * 2;
  const ch = h - edge * 2;
  const tape = clamp(unit * 0.035, 4, 12);
  const ringY = ch * 0.16;
  const rings = [cw * 0.23, cw * 0.77];
  const rOuter = clamp(unit * 0.068, 9, 15);
  const font = clamp(unit * 0.034, 8.5, 13);
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        borderRadius: rOuter,
        background: "linear-gradient(155deg, #6E323A 0%, #522127 55%, #3B161B 100%)",
        boxShadow: "inset 0 0 0 1px rgba(250,245,234,0.18)",
      }}
    >
      <div
        className="absolute overflow-hidden"
        style={{
          inset: edge,
          borderRadius: Math.max(4, rOuter - edge * 0.55),
          background: "linear-gradient(160deg, #D8C398 0%, #C6AF80 100%)",
          boxShadow: `inset 0 0 0 ${tape}px rgba(114,47,55,0.22), 0 0 0 1px rgba(78,29,35,0.25)`,
        }}
      >
        <svg aria-hidden="true" className="absolute inset-0 overflow-visible" width={cw} height={ch}>
          <line x1={rings[0]} y1={ringY} x2={rings[1]} y2={ringY} stroke="#4E1D23" strokeOpacity="0.35" strokeWidth="1.6" strokeDasharray="3 2.5" />
          {rings.map((rx) => (
            <g key={rx}>
              <rect x={rx - 6} y={ringY - 7} width="12" height="14" rx="3" fill="#722F37" stroke="#FAF5EA" strokeOpacity="0.45" strokeWidth="0.8" />
              <circle cx={rx} cy={ringY} r="2.2" fill="#FAF5EA" />
            </g>
          ))}
        </svg>
        <div
          data-back-label
          className="absolute left-1/2 -translate-x-1/2 rounded-lg text-left"
          style={{
            bottom: ch * 0.14,
            width: clamp(cw * 0.72, 128, 310),
            padding: `${font * 0.9}px ${font * 1.1}px`,
            fontSize: font,
            lineHeight: 1.38,
            background: PAPER,
            color: INK,
            border: "1px solid rgba(114,47,55,0.16)",
            boxShadow: "0 4px 12px rgba(78,29,35,0.14)",
          }}
        >
          <p className="font-semibold uppercase text-[#722F37]/70" style={{ fontSize: "0.7em", letterSpacing: "0.18em" }}>
            LSE Exhibition Archive
          </p>
          <p className="font-bold text-[#722F37]" style={{ fontSize: "1.16em", marginTop: "0.25em" }}>
            {item.title}
          </p>
          {(item.artist || item.year) && <p className="text-[#722F37]/80">{[item.artist, item.year].filter(Boolean).join(" · ")}</p>}
          {item.details && item.details.length > 0 && (
            <ul className="mt-[0.45em] border-t border-[#722F37]/15 pt-[0.4em] text-[#722F37]/85">
              {item.details.map((line) => <li key={line}>{line}</li>)}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function fitUnit(shape: Shape) {
  if (typeof window === "undefined") return 280;
  const wide = window.innerWidth >= 768;
  const maxW = wide ? Math.min(520, window.innerWidth * 0.46) : window.innerWidth * 0.78;
  const maxH = wide ? Math.min(500, window.innerHeight * 0.64) : window.innerHeight * 0.4;
  return Math.max(80, Math.min(maxW / shape.w, maxH / shape.h));
}

function Detail({ uid, item, shape, index, total, labels, reduced, source, onLift, onClose }: {
  uid: string;
  item: PictureRailItem;
  shape: Shape;
  index: number;
  total: number;
  labels: PictureRailGalleryLabels;
  reduced: boolean;
  source: () => DOMRect | null;
  onLift: (lifted: boolean) => void;
  onClose: () => void;
}) {
  const dialogRef = React.useRef(null as HTMLDivElement | null);
  const figureRef = React.useRef(null as HTMLDivElement | null);
  const spinRef = React.useRef(null as HTMLDivElement | null);
  const closeRef = React.useRef(null as HTMLButtonElement | null);
  const [side, setSide] = React.useState("front" as "front" | "back");
  const [shown, setShown] = React.useState(false);
  const [unit, setUnit] = React.useState(() => fitUnit(shape));
  const angle = React.useRef({ value: 0, target: 0, velocity: 0, raf: 0, last: 0, dragging: false, startX: 0, startAngle: 0 });
  const closing = React.useRef(false);
  const titleId = `${uid}-detail-title`;

  React.useEffect(() => {
    const onResize = () => setUnit(fitUnit(shape));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [shape]);

  const spin = React.useCallback(() => {
    const a = angle.current;
    const node = spinRef.current;
    const loop = (now: number) => {
      const dt = a.last ? Math.min(0.1, (now - a.last) / 1000) : 1 / 60;
      a.last = now;
      const sub = Math.ceil(dt / 0.012);
      for (let k = 0; k < sub; k++) {
        const accel = -90 * (a.value - a.target) - 2 * Math.sqrt(90) * 0.82 * a.velocity;
        a.velocity += (accel * dt) / sub;
        a.value += (a.velocity * dt) / sub;
      }
      if (node) node.style.transform = `rotateY(${a.value.toFixed(2)}deg)`;
      if (Math.abs(a.value - a.target) < 0.05 && Math.abs(a.velocity) < 0.05) { a.value = a.target; if (node) node.style.transform = `rotateY(${a.value}deg)`; a.raf = 0; a.last = 0; return; }
      a.raf = requestAnimationFrame(loop);
    };
    if (reduced) { a.value = a.target; if (node) node.style.transform = `rotateY(${a.value}deg)`; return; }
    if (!a.raf) a.raf = requestAnimationFrame(loop);
  }, [reduced]);

  const turnTo = React.useCallback((next: "front" | "back") => {
    const a = angle.current;
    const base = Math.round(a.value / 360) * 360;
    a.target = base + (next === "back" ? 180 : 0);
    if (Math.abs(a.target - a.value) > 180) a.target -= 360 * Math.sign(a.target - a.value);
    setSide(next);
    spin();
  }, [spin]);

  React.useLayoutEffect(() => {
    const figure = figureRef.current;
    const from = source();
    closeRef.current?.focus({ preventScroll: true });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let animation = null as Animation | null;
    if (figure && from && !reduced && from.width > 0) {
      const to = figure.getBoundingClientRect();
      const scale = from.width / to.width;
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      const lift = Math.min(80, Math.abs(dy) * 0.25 + 24);
      onLift(true);
      animation = figure.animate([
        { opacity: 0.7, transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
        { opacity: 1, transform: `translate(${dx * 0.35}px, ${dy * 0.35 - lift}px) scale(${((scale + 1) / 2) * 1.02}) rotate(${dx > 0 ? -2 : 2}deg)`, offset: 0.5 },
        { opacity: 1, transform: "none" },
      ], { duration: 540, easing: "cubic-bezier(.22,.85,.3,1)" });
    } else onLift(true);
    const raf = requestAnimationFrame(() => setShown(true));
    const spinState = angle.current;
    return () => { cancelAnimationFrame(raf); animation?.cancel(); document.body.style.overflow = overflow; cancelAnimationFrame(spinState.raf); spinState.raf = 0; onLift(false); };
  }, [source, reduced, onLift]);

  const dismiss = React.useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setShown(false);
    const figure = figureRef.current;
    const to = source();
    if (!figure || !to || reduced || to.width === 0) { onClose(); return; }
    const from = figure.getBoundingClientRect();
    const scale = to.width / from.width;
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const animation = figure.animate([
      { opacity: 1, transform: "none" },
      { opacity: 0.9, transform: `translate(${dx * 0.6}px, ${dy * 0.6 - 24}px) scale(${(scale + 1) / 2})`, offset: 0.55 },
      { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
    ], { duration: 360, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" });
    animation.onfinish = () => onClose();
  }, [source, reduced, onClose]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.contains(event.target as Node)) return;
      if (event.key === "Escape") { event.preventDefault(); dismiss(); }
      else if (event.key === "ArrowLeft" || event.key === "ArrowRight") turnTo(side === "front" ? "back" : "front");
      else if (event.key === "Tab") { const first = dialog.querySelector("button"); if (first) { event.preventDefault(); first.focus(); } }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dismiss, turnTo, side]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") { event.preventDefault(); dismiss(); return; }
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); turnTo(side === "front" ? "back" : "front"); return; }
    if (event.key !== "Tab") return;
    const controls = [...(dialogRef.current?.querySelectorAll("button") ?? [])].filter((node) => !node.disabled);
    const first = controls[0];
    const last = controls.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  };

  const w = shape.w * unit;
  const h = shape.h * unit;
  const details = item.details ?? [];
  const description = details[0];

  return createPortal(
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={titleId} className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-4 sm:p-8 md:items-center text-[#722F37]" onKeyDown={onKeyDown}>
      {/* Curated LSE Exhibition Backdrop */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 overflow-hidden bg-[#FAF5EA]/95 backdrop-blur-xl transition-opacity duration-300 motion-reduce:transition-none ${shown ? "opacity-100" : "opacity-0"}`}
        onClick={dismiss}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#722F37_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.06]"
        />
        <LseLogoShadow className="absolute -right-20 -top-16 w-[280px] sm:w-[400px] -rotate-[12deg] text-[#D8C398]/25" />
        <LseLogoShadow className="absolute -left-24 -bottom-20 w-[240px] sm:w-[320px] rotate-[16deg] text-[#D8C398]/20" />
      </div>

      {/* Close Pill */}
      <button
        ref={closeRef}
        type="button"
        onClick={dismiss}
        className={`fixed right-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-[#722F37]/20 bg-[#FFFDF9]/95 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#722F37] shadow-sm outline-none transition-[opacity,background-color,color,border-color] duration-200 hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#FAF5EA] focus-visible:ring-2 focus-visible:ring-[#722F37] motion-reduce:transition-none ${shown ? "opacity-100" : "opacity-0"}`}
      >
        <span>{labels.close}</span>
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 3l10 10M13 3L3 13" /></svg>
      </button>

      <div className="relative z-10 my-auto grid w-full max-w-5xl items-center justify-items-center gap-4 sm:gap-6 pt-12 pb-4 md:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] md:gap-10 md:pt-4 md:pb-0">
        {/* Framed Photo + 3D Spin Back */}
        <div className="flex flex-col items-center gap-3">
          <div ref={figureRef} data-figure className="relative" style={{ width: w, height: h }}>
            <div aria-hidden="true" className="absolute inset-x-[10%] -bottom-[7%] h-[16%] rounded-[50%] bg-[#3B1519] opacity-[0.22] blur-xl" />
            <div
              data-spin-area
              className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
              style={{ perspective: "1600px" }}
              onPointerDown={(event) => { const a = angle.current; a.dragging = true; a.startX = event.clientX; a.startAngle = a.value; cancelAnimationFrame(a.raf); a.raf = 0; a.last = 0; try { event.currentTarget.setPointerCapture(event.pointerId); } catch {} }}
              onPointerMove={(event) => { const a = angle.current; if (!a.dragging) return; a.value = clamp(a.startAngle + (event.clientX - a.startX) * 0.45, a.startAngle - 220, a.startAngle + 220); if (spinRef.current) spinRef.current.style.transform = `rotateY(${a.value.toFixed(2)}deg)`; }}
              onPointerUp={() => { const a = angle.current; if (!a.dragging) return; a.dragging = false; const facing = ((a.value % 360) + 360) % 360; turnTo(facing > 90 && facing < 270 ? "back" : "front"); }}
              onPointerCancel={() => { angle.current.dragging = false; turnTo(side); }}
            >
              <div ref={spinRef} className="absolute inset-0 [transform-style:preserve-3d]">
                <div data-face="front" className="absolute inset-0 [backface-visibility:hidden]">
                  <FrameArt item={item} shape={shape} unit={unit} lit={0.85} hideClamps />
                </div>
                <div data-face="back" className="absolute inset-0 [backface-visibility:hidden]" style={{ transform: "rotateY(180deg)" }}>
                  <FrameBack item={item} shape={shape} unit={unit} />
                </div>
              </div>
            </div>
          </div>
          <p className={`text-[11px] font-medium text-[#722F37]/55 transition-opacity delay-200 duration-300 ${shown ? "opacity-100" : "opacity-0"}`}>
            Seret bingkai ke samping untuk membalik
          </p>
        </div>

        {/* Curated Archival Card */}
        <div
          className={`relative w-full max-w-md overflow-hidden rounded-[22px] border border-[#722F37]/15 bg-[#FFFDF9] p-6 text-left shadow-[0_22px_50px_-24px_rgba(48,14,19,0.28)] transition-[opacity,transform] delay-150 duration-500 motion-reduce:transition-none sm:p-7 ${shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
        >
          <LseLogoShadow className="absolute -bottom-8 -right-6 w-28 -rotate-[12deg] text-[#D8C398]/25" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-[#722F37]/15 bg-[#EFDFBB]/55 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-wider text-[#722F37] tabular-nums">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              {item.year && (
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#722F37]/60">
                  {item.year}
                </span>
              )}
            </div>

            <h3
              id={titleId}
              className="mt-3.5 text-[1.75rem] font-normal leading-[1.08] tracking-[0.01em] text-[#722F37] sm:text-[2.1rem]"
              style={{ fontFamily: '"Coolvetica", "Nunito", "Plus Jakarta Sans", sans-serif', fontSynthesis: "none" }}
            >
              {item.title}
            </h3>

            {item.artist && (
              <p className="mt-1.5 text-xs font-semibold text-[#722F37]/70 sm:text-[13px]">
                {item.artist}
              </p>
            )}

            <div aria-hidden="true" className="my-4 h-[2px] w-10 rounded-full bg-[#722F37]/25" />

            {description && (
              <p className="text-[13.5px] leading-relaxed text-[#722F37]/85 sm:text-sm">
                {description}
              </p>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-[#722F37]/10 pt-4">
              <SlideTabs
                value={side}
                onValueChange={turnTo}
                className="mx-0"
                tabs={[
                  { value: "front", label: labels.front },
                  { value: "back", label: labels.back },
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default PictureRailGallery;
