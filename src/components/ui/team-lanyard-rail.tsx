"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { LseLogoShadow } from "@/components/ui/lse-logo-shadow";

export interface LanyardLink {
  label: string;
  href: string;
}

export interface LanyardMember {
  id: string;
  /** Accessible name, printed on both faces of the badge. */
  name: string;
  role: string;
  /** Company or team line printed under the role, e.g. "Acme · Design". */
  team?: string;
  /** Portrait, cropped to a circle. A square image works best. */
  image: string;
  /** One or two sentences printed on the back. */
  bio?: string;
  /** Short chips on the back such as "Design systems" or "Since 2021". */
  tags?: string[];
  /** Contact links on the back. */
  links?: LanyardLink[];
  /** Team colour: chart token 1–5 for the ribbon and the badge band. */
  tone?: 1 | 2 | 3 | 4 | 5;
  /** Extra lanyard length in pixels at a 124 px badge; it scales with the badge. */
  drop?: number;
}

export interface TeamLanyardRailLabels {
  /** Hint under the name while a badge faces the front. */
  flip: string;
  /** Hint under the name while a badge shows its back. */
  back: string;
  /** Prefix of the carousel dots on narrow screens. */
  show: string;
  /** Modal front tab label. */
  front?: string;
  /** Modal back tab label. */
  faceBack?: string;
  /** Modal close button label. */
  close?: string;
}

export interface TeamLanyardRailProps extends React.ComponentProps<"section"> {
  items: LanyardMember[];
  eyebrow?: string;
  heading?: string;
  /** Shown under the rail while nobody is selected. */
  caption?: string;
  /** Call to action rendered under the caption. */
  action?: React.ReactNode;
  /** Turns the badges to the front and flips them one by one until the visitor interacts. */
  autoplay?: boolean;
  /** Milliseconds a badge shows its back during autoplay. */
  interval?: number;
  /** Badge facing the front (controlled). */
  active?: number | null;
  onActiveChange?: (index: number | null) => void;
  /** Badge turned to its back (controlled). */
  flipped?: number | null;
  onFlippedChange?: (index: number | null) => void;
  onOpenChange?: (index: number | null) => void;
  labels?: TeamLanyardRailLabels;
  /** Visual styling variant: standard Cream/Wine for Active Assistants, prestige Toga Gold/Burgundy-Noir for Alumni. */
  variant?: "active" | "alumni";
}

const RATIO = 96 / 62;
const MAX_W = 184;
const MIN_RAIL_W = 128;
const EM = 11.2;
const RAIL_PITCH_MIN = 1.16;
const RAIL_PITCH_MAX = 1.62;
const CAROUSEL_PITCH = 1.18;
const GAP = 0.07;
const PERSPECTIVE = 900;
const MAX_STRETCH = 64;
const FIRST_DELAY = 1100;
const FLIP_DELAY = 700;
const SWING_K = 28;
const SWING_DAMP = 2.2;
const LAG = 0.12;
const REEL_K = 220;
const REEL_ZETA = 0.5;
const REST_Y = [9, -10, 7, -8, 10, -7, 8, -9];
const REST_Z = [-1.6, 1.2, -2, 1.5, -1, 1.8, -1.3, 2];
const DROPS = [6, 20, 0, 13, 22, 4, 16, 9];
const TONES = ["text-chart-1", "text-chart-2", "text-chart-3", "text-chart-4", "text-chart-5"] as const;
const ALUMNI_TONE_COLOR = "#2B0C10";
const GOLD_METAL = "linear-gradient(to right, #8A6B2F, #F4DFAA 38%, #C8A252 70%, #735622)";
const DEFAULT_LABELS: TeamLanyardRailLabels = {
  flip: "Click or press Enter to flip the badge",
  back: "Click again or press Esc to turn it back",
  show: "Show",
};
const METAL = "linear-gradient(to right, color-mix(in oklab, var(--color-muted-foreground, #888) 70%, black), color-mix(in oklab, var(--color-muted-foreground, #888) 22%, white) 38%, var(--color-muted-foreground, #888) 70%, color-mix(in oklab, var(--color-muted-foreground, #888) 65%, black))";
const PLASTIC = "linear-gradient(180deg, color-mix(in oklab, var(--color-muted-foreground, #888) 30%, var(--color-background, #FAF5EA)), color-mix(in oklab, var(--color-muted-foreground, #888) 72%, var(--color-background, #FAF5EA)))";

const DISPLAY_FONT = '"Archivo Black", "Arial Black", Impact, sans-serif';

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function soft(distance: number, max: number) {
  const knee = max * 0.75;
  if (distance <= knee) return distance;
  return knee + (max - knee) * (1 - Math.exp(-(distance - knee) / (max - knee)));
}

function geometry(W: number, items: LanyardMember[]) {
  const u = W / MAX_W;
  const H = W * RATIO;
  const railR = Math.max(3, 4.2 * u);
  const railY = 14 + railR;
  const ring = 9 * u;
  const pivotY = railY + ring * 0.8;
  const strapW = Math.max(8, 11 * u);
  const crimp = 6 * u;
  const reel = 21 * u;
  const cordRest = 12 * u;
  const clipH = 13 * u;
  const clipW = 30 * u;
  const base = 56 * u;
  const straps = items.map((item, i) => base + Math.max(0, item.drop ?? DROPS[i % DROPS.length] ?? 0) * u);
  const reelTops = straps.map((len) => pivotY + len + crimp * 0.6);
  const clipTops = reelTops.map((top) => top + reel * 0.82 + cordRest);
  const cardTops = clipTops.map((top) => top + clipH * 0.62);
  const pendulum = cardTops.map((top) => top + H / 2 - pivotY);
  const restLength = pivotY + base + crimp * 0.6 + reel * 0.82 + cordRest + clipH * 0.62 + H / 2 - pivotY;
  const bottom = Math.max(0, ...cardTops.map((top) => top + H));
  return {
    W, H, u, railR, railY, ring, pivotY, strapW, crimp, reel, cordRest, clipH, clipW, straps, reelTops, clipTops, cardTops, pendulum,
    swingK: pendulum.map((len) => (SWING_K * restLength) / len),
    couple: pendulum.map((len) => (0.25 * 57.3) / len),
    maxStretch: Math.round(MAX_STRETCH * Math.min(1, W / 118)),
    height: Math.ceil(bottom + 16 * u + 8),
  };
}

function layoutTargets(width: number, W: number, carousel: boolean, center: number | null, count: number) {
  if (!carousel) {
    const pitch = clamp((width - 40 - W * 0.6) / Math.max(1, count), W * RAIL_PITCH_MIN, W * RAIL_PITCH_MAX);
    const start = width / 2 - (pitch * (count - 1)) / 2;
    return { xs: Array.from({ length: count }, (_, i) => start + i * pitch), total: 0 };
  }
  const pitch = W * CAROUSEL_PITCH;
  const total = pitch * count;
  const cyclic = count > 2 && total >= width + W * 1.1;
  const c = center ?? 0;
  const xs = Array.from({ length: count }, (_, i) => {
    let k = i - c;
    if (cyclic) {
      k = ((k % count) + count) % count;
      if (k >= count / 2) k -= count;
    }
    return width / 2 + k * pitch;
  });
  return { xs, total: cyclic ? total : 0 };
}

type Sim = {
  x: number[]; vx: number[]; px: number[]; tx: number[];
  sw: number[]; vsw: number[]; beta: number[];
  ry: number[]; vry: number[]; tr: number[];
  rz: number[]; vrz: number[]; tz: number[];
  lift: number[]; vlift: number[]; tl: number[];
  pop: number[]; vpop: number[]; tp: number[];
  st: number[]; vst: number[];
  drag: number; grab: number; pull: number; free: number; last: number; raf: number; carousel: boolean | null;
};

function emptySim(): Sim {
  return {
    x: [], vx: [], px: [], tx: [], sw: [], vsw: [], beta: [], ry: [], vry: [], tr: [], rz: [], vrz: [], tz: [],
    lift: [], vlift: [], tl: [], pop: [], vpop: [], tp: [], st: [], vst: [],
    drag: -1, grab: 0, pull: -1, free: 0, last: 0, raf: 0, carousel: null,
  };
}

function spring(value: number[], velocity: number[], target: number, i: number, k: number, zeta: number, h: number) {
  const v = velocity[i] ?? 0;
  const x = value[i] ?? 0;
  const next = v + (-k * (x - target) - 2 * zeta * Math.sqrt(k) * v) * h;
  velocity[i] = next;
  value[i] = x + next * h;
}

function badgeWidth(s: Sim, W: number, i: number) {
  return W * (1 + 0.08 * (s.pop[i] ?? 0));
}

function minGap(s: Sim, W: number, a: number, b: number) {
  return (badgeWidth(s, W, a) + badgeWidth(s, W, b)) / 2 + W * GAP;
}

function stops(s: Sim, W: number, width: number, count: number) {
  return [W * 0.32 + badgeWidth(s, W, 0) / 2, width - W * 0.32 - badgeWidth(s, W, count - 1) / 2] as const;
}

type EdgeGeometry = { W: number; H: number; pivotY: number; clipTops: number[]; cardTops: number[] };

function cardEdge(s: Sim, g: EdgeGeometry, i: number, side: 1 | -1) {
  const theta = ((s.sw[i] ?? 0) * Math.PI) / 180;
  const psi = (((s.beta[i] ?? 0) + (s.rz[i] ?? 0)) * Math.PI) / 180;
  const scale = 1 + 0.08 * (s.pop[i] ?? 0);
  const clipDepth = (g.clipTops[i] ?? 0) + (s.st[i] ?? 0) - 4 * (s.lift[i] ?? 0) - g.pivotY;
  const offset = (g.cardTops[i] ?? 0) - (g.clipTops[i] ?? 0);
  const cx = (s.x[i] ?? 0) - clipDepth * Math.sin(theta);
  const half = (g.W / 2) * scale * Math.cos(psi) * side;
  return [
    cx + half - offset * scale * Math.sin(psi),
    cx + half - (offset + g.H) * scale * Math.sin(psi),
    clipDepth + offset * scale,
    clipDepth + (offset + g.H) * scale,
  ] as const;
}

function LinkIcon({ label }: { label: string }) {
  if (/mail|@/i.test(label)) {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-[1.05em] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <rect x="2" y="3.5" width="12" height="9" rx="1.6" />
        <path d="M2.6 4.6 8 8.9l5.4-4.3" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-[1.05em] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 11 11 5M6.2 5H11v4.8" />
    </svg>
  );
}

const LINK_ROW = "inline-flex items-center gap-[0.3em] rounded-[0.4em] px-[0.3em] py-[0.14em] text-[0.68em] font-medium leading-tight";

function Hole() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-[0.56em] z-10 block h-[0.42em] w-[2.24em] -translate-x-1/2 rounded-full bg-[#240B0E]/30"
      style={{ boxShadow: "inset 0 0.08em 0.18em rgba(0,0,0,0.45)" }}
    />
  );
}

function Finish() {
  return (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 z-20 block w-[200%] opacity-70 dark:opacity-35" style={{ background: "linear-gradient(100deg, transparent 40%, color-mix(in oklab, white 26%, transparent) 48%, color-mix(in oklab, white 8%, transparent) 52%, transparent 58%)", transform: "translateX(var(--gx, 0%))" }} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 block bg-black" style={{ opacity: "var(--shade, 0)" }} />
    </>
  );
}

function Silhouette() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="size-full text-muted-foreground/60">
      <circle cx="20" cy="15" r="7" fill="currentColor" />
      <path d="M6 38c1.5-8 7-12 14-12s12.5 4 14 12z" fill="currentColor" />
    </svg>
  );
}

function TogaCapCrest({ className = "size-[1.2em]" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 24"
      className={className}
      fill="none"
    >
      {/* Flat mortarboard diamond */}
      <polygon
        points="14,2 27,8.5 14,15 1,8.5"
        fill="currentColor"
      />
      {/* Skullcap crown */}
      <path
        d="M6.5 12.2v4.6c0 1.8 3.35 3.4 7.5 3.4s7.5-1.6 7.5-3.4v-4.6L14 16l-7.5-3.8z"
        fill="currentColor"
        opacity="0.88"
      />
      {/* Gold cord from apex & hanging graduation tassel */}
      <circle cx="14" cy="8.5" r="1.2" fill="#2B0C10" />
      <path
        d="M14 8.5 L23.5 11.4 L23.5 17.8"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.1 17.8 L24.9 17.8 L25.4 21.8 L21.6 21.8 Z"
        fill="currentColor"
      />
    </svg>
  );
}

const BadgeFaces = React.memo(function BadgeFaces({
  item,
  variant = "active",
}: {
  item: LanyardMember;
  variant?: "active" | "alumni";
}) {
  if (variant === "alumni") {
    const cohort = item.team?.trim() || "Alumni LSE";
    return (
      <>
        <span
          data-face="front"
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[0.68em] border border-[#E8C97A]/45 bg-gradient-to-b from-[#3A141A] via-[#2A0B10] to-[#1A0609] text-[#FAF5EA] [backface-visibility:hidden]"
          style={{
            transform: "translateZ(1px)",
            boxShadow: "inset 0 0 0 0.08em rgba(232,201,122,0.22)",
          }}
        >
          <Hole />
          <LseLogoShadow className="absolute -right-[3.7em] top-[4.8em] w-[9.5em] -rotate-[12deg] text-[#E8C97A]/[0.09]" />
          <LseLogoShadow className="absolute -left-[2.2em] -bottom-[1.4em] w-[7.25em] rotate-[16deg] text-[#E8C97A]/[0.07]" />

          {/* Top Toga Crest & Hall of Fame stamp */}
          <span className="relative z-10 flex items-center justify-between px-[0.8em] pt-[1.38em]">
            <span className="flex size-[1.75em] items-center justify-center rounded-[0.42em] border border-[#E8C97A]/40 bg-[#E8C97A]/15 text-[#E8C97A]">
              <TogaCapCrest className="size-[1.22em]" />
            </span>
            <span className="rounded-full border border-[#E8C97A]/35 bg-[#E8C97A]/12 px-[0.55em] py-[0.18em] font-mono text-[0.34em] font-semibold uppercase tracking-[0.14em] text-[#F4DFA8]">
              Hall of Fame
            </span>
          </span>

          {/* Center Alumni Toga Title */}
          <span className="relative z-10 block px-[0.8em] text-left">
            <span className="block text-[0.38em] font-bold uppercase tracking-[0.22em] text-[#E8C97A]/90">
              Purna Asisten
            </span>
            <span
              className="mt-[0.06em] block text-[1.12em] font-black uppercase leading-[0.95] tracking-[0.02em] text-[#FAF5EA]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Alumni LSE
            </span>
            <span aria-hidden="true" className="my-[0.42em] block h-[0.1em] w-[1.8em] rounded-full bg-[#E8C97A]" />
            <span className="block font-mono text-[0.39em] font-semibold uppercase leading-snug tracking-[0.14em] text-[#EFDFBB]/85">
              {cohort} · FTI Unand
            </span>
          </span>

          {/* Bottom Inverted Champagne Cream & Gold Nameplate */}
          <span className="relative z-10 ml-[0.8em] block rounded-tl-[1.1em] border-t border-l border-[#E8C97A]/60 bg-[#FAF5EA] px-[0.8em] py-[0.5em] text-[#3D1519]">
            <span className="block truncate font-mono text-[0.33em] font-bold uppercase tracking-[0.13em] text-[#8C3C46]">
              {item.role}
            </span>
            <span className="mt-[0.08em] block truncate text-[0.475em] font-extrabold leading-tight text-[#3D1519]">
              {item.name}
            </span>
          </span>
          <Finish />
        </span>

        <span
          data-face="back"
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[0.68em] border border-[#E8C97A]/45 bg-gradient-to-b from-[#3A141A] via-[#2A0B10] to-[#1A0609] text-[#FAF5EA] [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg) translateZ(1px)" }}
        >
          <Hole />
          <LseLogoShadow className="absolute -right-[1.7em] top-[1.7em] w-[6.1em] -rotate-[10deg] text-[#E8C97A]/[0.09]" />

          {/* Upper Honour Identity */}
          <span className="relative z-10 block px-[0.8em] pt-[1.55em]">
            <span className="flex items-center gap-[0.42em] text-[#E8C97A]">
              <TogaCapCrest className="size-[1em]" />
              <span className="truncate font-mono text-[0.36em] font-semibold uppercase tracking-[0.14em] text-[#F4DFA8]">
                {cohort}
              </span>
            </span>
            <span aria-hidden="true" className="my-[0.4em] block h-[0.1em] w-[1.2em] bg-[#E8C97A]" />
            <span
              className="line-clamp-2 block text-[0.66em] font-black uppercase leading-[1.08] tracking-tight text-[#FAF5EA]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              {item.name}
            </span>
            <span className="mt-[0.22em] line-clamp-2 block text-[0.37em] font-bold uppercase leading-snug tracking-[0.13em] text-[#E8C97A]/90">
              {item.role}
            </span>
          </span>

          {/* Bottom Champagne Gold Honour Base */}
          <span
            className="relative z-10 flex h-[40%] flex-col justify-end overflow-hidden rounded-tl-[1.6em] p-[0.8em] text-[#2A0B10]"
            style={{ background: "linear-gradient(145deg, #F5E5BF 0%, #DFC387 58%, #C4A05A 100%)" }}
          >
            <LseLogoShadow className="absolute -left-[0.6em] -top-[1.1em] w-[8.1em] rotate-[10deg] text-[#3D1519]/[0.09]" />
            <span className="relative z-10 block">
              <span className="block truncate font-mono text-[0.34em] font-bold uppercase tracking-[0.15em] text-[#722F37]">
                ALUMNI HALL OF FAME
              </span>
              <span className="mt-[0.1em] block text-[0.4em] font-extrabold leading-snug text-[#2A0B10]">
                Laboratory of System Enterprise
                <br />
                FTI Universitas Andalas
              </span>
            </span>
          </span>
          <Finish />
        </span>

        {[0, 1].map((side) => (
          <span key={side} aria-hidden="true" className="absolute inset-y-[0.68em] block w-[2px] bg-[#C4A05A]" style={{ [side ? "right" : "left"]: 0, transform: `translateX(${side ? 1 : -1}px) rotateY(90deg)` }} />
        ))}
      </>
    );
  }

  const badgeCode = item.team?.split(" · ")[0] ?? "LSE · 2026";
  return (
    <>
      <span
        data-face="front"
        className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[0.68em] border border-[#722F37]/15 bg-[#FFFDF9] text-[#722F37] [backface-visibility:hidden]"
        style={{ transform: "translateZ(1px)" }}
      >
        <Hole />
        <LseLogoShadow className="absolute -right-[3.9em] top-[5.1em] w-[9.75em] -rotate-[12deg] text-[#D8C398]/35" />
        <LseLogoShadow className="absolute -left-[2.2em] -bottom-[1.4em] w-[7.25em] rotate-[16deg] text-[#D8C398]/25" />

        {/* Top identity stamp below the metal clip slot */}
        <span className="relative z-10 flex items-center justify-between px-[0.8em] pt-[1.4em]">
          <span className="flex size-[1.6em] items-center justify-center rounded-[0.4em] border border-[#722F37]/15 bg-[#EFDFBB]/45 p-[0.2em]">
            <img src="/images/lse-logo.png" alt="" draggable={false} className="size-full object-contain" />
          </span>
          <span className="max-w-[58%] truncate font-mono text-[0.42em] font-semibold uppercase tracking-[0.12em] text-[#722F37]/75">
            {badgeCode}
          </span>
        </span>

        {/* Main title block */}
        <span className="relative z-10 block px-[0.8em] text-left">
          <span className="block text-[0.4em] font-bold uppercase tracking-[0.2em] text-[#722F37]/75">
            Laboratory of System
          </span>
          <span
            className="mt-[0.06em] block text-[1.1em] font-black uppercase leading-[0.95] tracking-[0.01em] text-[#722F37]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            Enterprise
          </span>
          <span aria-hidden="true" className="my-[0.4em] block h-[0.1em] w-[1.4em] rounded-full bg-[#D8C398]" />
          <span className="block text-[0.375em] font-semibold uppercase leading-snug tracking-[0.12em] text-[#722F37]/75">
            Jurusan Sistem Informasi
            <br />
            FTI Universitas Andalas
          </span>
        </span>

        {/* Bottom Deep Wine holder nameplate */}
        <span className="relative z-10 ml-[0.8em] block rounded-tl-[1.1em] bg-[#722F37] px-[0.8em] py-[0.5em] text-[#FAF5EA]">
          <span className="block truncate font-mono text-[0.34em] font-semibold uppercase tracking-[0.14em] text-[#D8C398]">
            {item.role}
          </span>
          <span className="mt-[0.08em] block truncate text-[0.475em] font-bold leading-tight text-[#FAF5EA]">
            {item.name}
          </span>
        </span>
        <Finish />
      </span>

      <span
        data-face="back"
        className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[0.68em] border border-[#722F37]/15 bg-[#FFFDF9] text-[#722F37] [backface-visibility:hidden]"
        style={{ transform: "rotateY(180deg) translateZ(1px)" }}
      >
        <Hole />
        <LseLogoShadow className="absolute -right-[1.7em] top-[1.7em] w-[6.1em] -rotate-[10deg] text-[#D8C398]/30" />

        {/* Upper Assistant Role */}
        <span className="relative z-10 block px-[0.8em] pt-[1.6em]">
          <span className="flex items-center gap-[0.4em]">
            <LseLogoShadow className="w-[0.8em] text-[#722F37]/55" />
            <span className="truncate font-mono text-[0.375em] font-semibold uppercase tracking-[0.12em] text-[#722F37]/70">
              {badgeCode}
            </span>
          </span>
          <span aria-hidden="true" className="my-[0.4em] block h-[0.1em] w-[1em] bg-[#722F37]" />
          <span
            className="line-clamp-2 block text-[0.675em] font-black uppercase leading-[1.08] tracking-tight text-[#722F37]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {item.name}
          </span>
          <span className="mt-[0.2em] line-clamp-2 block text-[0.375em] font-bold uppercase leading-snug tracking-[0.14em] text-[#722F37]/75">
            {item.role}
          </span>
        </span>

        {/* Bottom Deep Wine base echoing the card stock & strap tone */}
        <span className="relative z-10 flex h-[40%] flex-col justify-end overflow-hidden rounded-tl-[1.6em] bg-[#722F37] p-[0.8em] text-[#FAF5EA]">
          <LseLogoShadow className="absolute -left-[0.6em] -top-[1.1em] w-[8.1em] rotate-[10deg] text-[#EFDFBB]/[0.13]" />
          <span className="relative z-10 block">
            <span className="block truncate font-mono text-[0.35em] uppercase tracking-[0.16em] text-[#D8C398]">
              NO. ANGGOTA · {badgeCode}
            </span>
            <span className="mt-[0.1em] block text-[0.4em] font-bold leading-snug text-[#FAF5EA]">
              Laboratory of System Enterprise
              <br />
              FTI Universitas Andalas
            </span>
          </span>
        </span>
        <Finish />
      </span>

      {[0, 1].map((side) => (
        <span key={side} aria-hidden="true" className="absolute inset-y-[0.68em] block w-[2px] bg-[#E8DEC8]" style={{ [side ? "right" : "left"]: 0, transform: `translateX(${side ? 1 : -1}px) rotateY(90deg)` }} />
      ))}
    </>
  );
});

export function TeamLanyardRail({
  items,
  eyebrow,
  heading,
  caption,
  action,
  autoplay = false,
  interval = 2800,
  active: activeProp,
  onActiveChange,
  flipped: flippedProp,
  onFlippedChange,
  onOpenChange,
  labels = DEFAULT_LABELS,
  variant = "active",
  className,
  ...rest
}: TeamLanyardRailProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const count = items.length;
  const stageRef = React.useRef(null as HTMLDivElement | null);
  const slots = React.useRef([] as (HTMLDivElement | null)[]);
  const swings = React.useRef([] as (HTMLSpanElement | null)[]);
  const straps = React.useRef([] as (HTMLSpanElement | null)[]);
  const cords = React.useRef([] as (HTMLSpanElement | null)[]);
  const hangs = React.useRef([] as (HTMLSpanElement | null)[]);
  const buttons = React.useRef([] as (HTMLButtonElement | null)[]);
  const flips = React.useRef([] as (HTMLSpanElement | null)[]);
  const shadows = React.useRef([] as (HTMLSpanElement | null)[]);
  const linkLayers = React.useRef([] as (HTMLDivElement | null)[]);
  const sim = React.useRef(emptySim());
  const [size, setSize] = React.useState({ width: 0, W: MAX_W, carousel: false });
  const [innerActive, setInnerActive] = React.useState(0 as number | null);
  const [innerFlipped, setInnerFlipped] = React.useState(null as number | null);
  const [openIndex, setOpenIndex] = React.useState(null as number | null);
  const [lifted, setLifted] = React.useState(null as number | null);
  const returnFocus = React.useRef(null as number | null);
  const [focusIndex, setFocusIndex] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);
  const [playing, setPlaying] = React.useState(autoplay);
  const pendingOpen = React.useRef(-1);
  const pointer = React.useRef({ id: -1, index: -1, x: 0, y: 0, mode: "", kind: "", lastX: 0, lastY: 0, lastT: 0, v: 0, swipe: 0, angle: 0, hoverX: 0, hoverT: 0, hoverHit: -1 });
  const valid = (value: number | null | undefined) => (value === null || value === undefined || value < 0 || value >= count ? null : value);
  const active = valid(activeProp !== undefined ? activeProp : innerActive);
  const flipped = valid(flippedProp !== undefined ? flippedProp : innerFlipped);
  const geo = React.useMemo(() => geometry(size.W, items), [size.W, items]);
  const live = React.useRef({ active, flipped, openIndex: null as number | null, visible: false, size, geo, reduced, count, carouselIndex: 0, cyclic: false, activeControlled: false, flippedControlled: false });
  live.current = { ...live.current, active, flipped, openIndex, size, geo, reduced, count, activeControlled: activeProp !== undefined, flippedControlled: flippedProp !== undefined };
  const callbacks = React.useRef({ onActiveChange, onFlippedChange, onOpenChange });
  callbacks.current = { onActiveChange, onFlippedChange, onOpenChange };

  const setFlipped = React.useCallback((index: number | null) => {
    const L = live.current;
    if (L.flipped === index) return;
    const old = L.flipped;
    // the contact links unmount with the back face: keep keyboard focus on the badge instead of dropping it to <body>
    if (old !== null && linkLayers.current[old]?.contains(document.activeElement)) buttons.current[old]?.focus({ preventScroll: true });
    L.flipped = index;
    if (!L.flippedControlled) setInnerFlipped(index);
    callbacks.current.onFlippedChange?.(index);
  }, []);

  const setActive = React.useCallback((index: number | null) => {
    const L = live.current;
    if (L.flipped !== null && L.flipped !== index) setFlipped(null);
    if (L.active === index) return;
    L.active = index;
    if (index !== null) L.carouselIndex = index;
    if (!L.activeControlled) setInnerActive(index);
    callbacks.current.onActiveChange?.(index);
  }, [setFlipped]);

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
    const measure = (width: number) => {
      const n = Math.max(1, live.current.count);
      const railW = Math.min(MAX_W, (width - 40) / (n * RAIL_PITCH_MIN + 0.4));
      const carousel = railW < MIN_RAIL_W;
      const targetW = width > 0 && width < 640 ? clamp(width * 0.39, 138, 160) : clamp(width * 0.155, 138, MAX_W);
      const W = Math.round((carousel ? targetW : railW) * 4) / 4;
      setSize((old) => (Math.abs(old.width - width) < 0.5 && old.carousel === carousel && old.W === W ? old : { width, W, carousel }));
    };
    measure(stage.clientWidth);
    const observer = new ResizeObserver((entries) => { const box = entries[0]; if (box) measure(box.contentRect.width); });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [count]);

  const paint = React.useCallback((i: number) => {
    const s = sim.current;
    const L = live.current;
    const g = L.geo;
    const slot = slots.current[i];
    if (!slot) return;
    const x = s.x[i] ?? 0;
    const width = L.size.width;
    const cullMargin = g.W * 1.8;
    const offscreen =
      width > 0 &&
      (x < -cullMargin || x > width + cullMargin) &&
      i !== L.active &&
      i !== L.flipped &&
      i !== L.openIndex &&
      i !== s.drag &&
      i !== s.pull &&
      document.activeElement !== buttons.current[i];
    if (offscreen) {
      if (slot.style.visibility !== "hidden") slot.style.visibility = "hidden";
      return;
    }
    if (slot.style.visibility) slot.style.visibility = "";
    slot.style.transform = `translate3d(${(x - g.W / 2).toFixed(2)}px,0,0)`;
    const sw = s.sw[i] ?? 0;
    const swing = swings.current[i];
    if (swing) swing.style.transform = `rotate(${sw.toFixed(3)}deg)`;
    const st = s.st[i] ?? 0;
    straps.current[i]?.style.setProperty("--stretch", `${st.toFixed(2)}px`);
    const cord = cords.current[i];
    if (cord) cord.style.transform = `scaleY(${Math.max(0.12, (g.cordRest + st) / g.cordRest).toFixed(4)})`;
    const lift = s.lift[i] ?? 0;
    const pop = s.pop[i] ?? 0;
    const hang = hangs.current[i];
    if (hang) hang.style.transform = `translate3d(0,${(st - 4 * lift).toFixed(2)}px,0) rotate(${((s.beta[i] ?? 0) - sw + (s.rz[i] ?? 0)).toFixed(3)}deg) scale(${(1 + 0.08 * pop).toFixed(4)})`;
    const ry = s.ry[i] ?? 0;
    const flip = flips.current[i];
    const facing = Math.abs(Math.cos((ry * Math.PI) / 180));
    if (flip) {
      flip.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${ry.toFixed(2)}deg)`;
      flip.style.setProperty("--shade", ((1 - facing) * 0.45).toFixed(3));
      const phi = ((((ry + 90) % 180) + 180) % 180) - 90;
      flip.style.setProperty("--gx", `${(phi * 0.9).toFixed(1)}%`);
    }
    const shadow = shadows.current[i];
    if (shadow) {
      shadow.style.transform = `translate3d(${(g.W * 0.045 + lift * 3 * g.u).toFixed(2)}px,${(g.H * 0.03 + lift * 7 * g.u).toFixed(2)}px,0) scale(${(Math.max(0.12, facing) * (1 + 0.03 * lift + 0.05 * pop)).toFixed(3)},${(1 + 0.03 * lift + 0.05 * pop).toFixed(3)})`;
      shadow.style.opacity = (0.72 + 0.28 * lift).toFixed(3);
    }
    const layer = linkLayers.current[i];
    // shown from 9° off the back, kept through the spring overshoot (±24°) so focused links never blink out
    const on = !!layer && Math.abs(ry - 180) < (layer.style.visibility === "visible" ? 24 : 9);
    if (layer) {
      layer.style.opacity = on ? "1" : "0";
      layer.style.visibility = on ? "visible" : "hidden";
    }
    flip?.style.setProperty("--drawn", on ? "0" : "1");
  }, []);

  const step = React.useCallback((now: number) => {
    const s = sim.current;
    const L = live.current;
    if (!L.visible) {
      s.raf = 0;
      s.last = 0;
      return;
    }
    const n = L.count;
    const g = L.geo;
    const { width, carousel } = L.size;
    const dt = s.last ? Math.min(0.1, (now - s.last) / 1000) : 1 / 60;
    s.last = now;
    // sub-steps of at most ~6 ms keep the springs accurate when frames arrive slowly (60 fps → 3)
    const sub = Math.max(3, Math.ceil(dt / 0.006));
    const h = dt / sub;
    let busy = false;
    const activeSwiping = pointer.current.id >= 0 && pointer.current.mode === "swipe";
    const baseStiff = activeSwiping ? 90 : 44;
    const dampRatio = activeSwiping ? 0.9 : 0.94;
    for (let k = 0; k < sub; k++) {
      for (let i = 0; i < n; i++) {
        const before = s.vx[i] ?? 0;
        if (i !== s.drag) {
          const restoring = now > s.free;
          const ax = restoring ? -baseStiff * ((s.x[i] ?? 0) - (s.tx[i] ?? 0)) - 2 * Math.sqrt(baseStiff) * dampRatio * before : -3.2 * before;
          s.vx[i] = before + ax * h;
          s.x[i] = (s.x[i] ?? 0) + (s.vx[i] ?? 0) * h;
        }
      }
      if (!carousel && n > 0) {
        const [left, right] = stops(s, g.W, width, n);
        if (s.drag >= 0) {
          const d = s.drag;
          for (let j = d - 1; j >= 0; j--) {
            const limit = (s.x[j + 1] ?? 0) - minGap(s, g.W, j, j + 1);
            if ((s.x[j] ?? 0) > limit) { s.x[j] = limit; s.vx[j] = Math.min(s.vx[j] ?? 0, s.vx[j + 1] ?? 0); }
          }
          for (let j = d + 1; j < n; j++) {
            const limit = (s.x[j - 1] ?? 0) + minGap(s, g.W, j - 1, j);
            if ((s.x[j] ?? 0) < limit) { s.x[j] = limit; s.vx[j] = Math.max(s.vx[j] ?? 0, s.vx[j - 1] ?? 0); }
          }
        } else {
          for (let pass = 0; pass < 3; pass++) {
            for (let j = 0; j < n - 1; j++) {
              const a = s.x[j] ?? 0;
              const b = s.x[j + 1] ?? 0;
              const overlap = minGap(s, g.W, j, j + 1) - (b - a);
              if (overlap <= 0) continue;
              s.x[j] = a - overlap / 2;
              s.x[j + 1] = b + overlap / 2;
              const va = s.vx[j] ?? 0;
              const vb = s.vx[j + 1] ?? 0;
              if (va > vb) { const shared = (va + vb) / 2; s.vx[j] = shared; s.vx[j + 1] = shared; }
            }
          }
          if ((s.x[0] ?? 0) < left) { s.x[0] = left; s.vx[0] = Math.abs(s.vx[0] ?? 0) * 0.3; }
          for (let j = 1; j < n; j++) s.x[j] = Math.max(s.x[j] ?? 0, (s.x[j - 1] ?? 0) + minGap(s, g.W, j - 1, j));
          if ((s.x[n - 1] ?? 0) > right) { s.x[n - 1] = right; s.vx[n - 1] = -Math.abs(s.vx[n - 1] ?? 0) * 0.3; }
          for (let j = n - 2; j >= 0; j--) s.x[j] = Math.min(s.x[j] ?? 0, (s.x[j + 1] ?? 0) - minGap(s, g.W, j, j + 1));
        }
      }
      for (let i = 0; i < n; i++) {
        const dv = (s.vx[i] ?? 0) - (s.px[i] ?? 0);
        s.px[i] = s.vx[i] ?? 0;
        if (i !== s.pull) {
          const sw = s.sw[i] ?? 0;
          const vsw = clamp((s.vsw[i] ?? 0) + (g.couple[i] ?? 0.07) * clamp(dv, -900, 900), -90, 90);
          const next = vsw + (-(g.swingK[i] ?? SWING_K) * sw - SWING_DAMP * vsw) * h;
          s.vsw[i] = next;
          s.sw[i] = clamp(sw + next * h, -18, 18);
        }
        s.beta[i] = (s.beta[i] ?? 0) + ((s.sw[i] ?? 0) - (s.beta[i] ?? 0)) * Math.min(1, h / LAG);
        spring(s.ry, s.vry, s.tr[i] ?? 0, i, 170, 0.62, h);
        spring(s.rz, s.vrz, s.tz[i] ?? 0, i, 120, 0.8, h);
        spring(s.lift, s.vlift, s.tl[i] ?? 0, i, 200, 0.75, h);
        spring(s.pop, s.vpop, s.tp[i] ?? 0, i, 160, 0.55, h);
        if (i !== s.pull) {
          spring(s.st, s.vst, 0, i, REEL_K, REEL_ZETA, h);
          s.st[i] = Math.max(-g.cordRest * 0.85, s.st[i] ?? 0);
        }
      }
      const order = carousel
        ? Array.from({ length: n }, (_, idx) => idx).sort((ia, ib) => (s.x[ia] ?? 0) - (s.x[ib] ?? 0))
        : Array.from({ length: n }, (_, idx) => idx);
      for (let k = 0; k < n - 1; k++) {
        const a = order[k]!;
        const b = order[k + 1]!;
        if ((s.x[b] ?? 0) <= (s.x[a] ?? 0)) continue;
        const [aTop, aBottom, aArmTop, aArmBottom] = cardEdge(s, g, a, 1);
        const [bTop, bBottom, bArmTop, bArmBottom] = cardEdge(s, g, b, -1);
        const topExcess = aTop - bTop + 2;
        const bottomExcess = aBottom - bBottom + 2;
        const excess = Math.max(topExcess, bottomExcess);
        if (excess <= 0) continue;
        const arm = Math.max(40, topExcess > bottomExcess ? (aArmTop + bArmTop) / 2 : (aArmBottom + bArmBottom) / 2);
        const push = (Math.asin(clamp(excess / arm, 0, 1)) * 180) / Math.PI;
        const share = a === s.pull ? 0 : b === s.pull ? 1 : 0.5;
        s.sw[a] = clamp((s.sw[a] ?? 0) + push * share, -18, 18);
        s.beta[a] = (s.beta[a] ?? 0) + push * share;
        s.sw[b] = clamp((s.sw[b] ?? 0) - push * (1 - share), -18, 18);
        s.beta[b] = (s.beta[b] ?? 0) - push * (1 - share);
        const va = s.vsw[a] ?? 0;
        const vb = s.vsw[b] ?? 0;
        if (vb - va > 0) {
          const mean = (va + vb) / 2;
          if (a !== s.pull) s.vsw[a] = mean + (vb - va) * 0.15;
          if (b !== s.pull) s.vsw[b] = mean - (vb - va) * 0.15;
        }
      }
    }
    for (let i = 0; i < n; i++) {
      paint(i);
      if (
        Math.abs(s.vx[i] ?? 0) > 0.4 || (now > s.free && Math.abs((s.x[i] ?? 0) - (s.tx[i] ?? 0)) > 0.25) ||
        Math.abs((s.ry[i] ?? 0) - (s.tr[i] ?? 0)) > 0.05 || Math.abs(s.vry[i] ?? 0) > 0.05 ||
        Math.abs((s.rz[i] ?? 0) - (s.tz[i] ?? 0)) > 0.02 || Math.abs(s.vrz[i] ?? 0) > 0.05 ||
        Math.abs((s.lift[i] ?? 0) - (s.tl[i] ?? 0)) > 0.002 || Math.abs(s.vlift[i] ?? 0) > 0.01 ||
        Math.abs((s.pop[i] ?? 0) - (s.tp[i] ?? 0)) > 0.002 || Math.abs(s.vpop[i] ?? 0) > 0.01 ||
        Math.abs(s.sw[i] ?? 0) > 0.02 || Math.abs(s.vsw[i] ?? 0) > 0.05 || Math.abs((s.beta[i] ?? 0) - (s.sw[i] ?? 0)) > 0.01 ||
        Math.abs(s.st[i] ?? 0) > 0.05 || Math.abs(s.vst[i] ?? 0) > 0.1
      ) busy = true;
    }
    if (s.drag >= 0 || s.pull >= 0 || now < s.free) busy = true;
    if (busy) s.raf = requestAnimationFrame(step);
    else {
      s.raf = 0;
      s.last = 0;
      for (let i = 0; i < n; i++) {
        if (now > s.free) { s.x[i] = s.tx[i] ?? 0; s.vx[i] = 0; s.px[i] = 0; }
        s.sw[i] = 0; s.vsw[i] = 0; s.beta[i] = 0; s.st[i] = 0; s.vst[i] = 0;
        s.ry[i] = s.tr[i] ?? 0; s.vry[i] = 0; s.rz[i] = s.tz[i] ?? 0; s.vrz[i] = 0;
        s.lift[i] = s.tl[i] ?? 0; s.vlift[i] = 0; s.pop[i] = s.tp[i] ?? 0; s.vpop[i] = 0;
        paint(i);
      }
    }
  }, [paint]);

  const snap = React.useCallback(() => {
    const s = sim.current;
    for (let i = 0; i < live.current.count; i++) {
      s.x[i] = s.tx[i] ?? 0; s.vx[i] = 0; s.px[i] = 0;
      s.sw[i] = 0; s.vsw[i] = 0; s.beta[i] = 0;
      if (i !== s.pull) { s.st[i] = 0; s.vst[i] = 0; }
      s.ry[i] = s.tr[i] ?? 0; s.vry[i] = 0; s.rz[i] = s.tz[i] ?? 0; s.vrz[i] = 0;
      s.lift[i] = s.tl[i] ?? 0; s.vlift[i] = 0; s.pop[i] = s.tp[i] ?? 0; s.vpop[i] = 0;
      paint(i);
    }
  }, [paint]);

  const kick = React.useCallback(() => {
    const s = sim.current;
    if (live.current.reduced) { cancelAnimationFrame(s.raf); s.raf = 0; snap(); return; }
    if (!live.current.visible) return;
    if (!s.raf) { s.last = 0; s.raf = requestAnimationFrame(step); }
  }, [snap, step]);

  const impulse = React.useCallback((i: number, amount: number) => {
    const s = sim.current;
    if (live.current.reduced || i < 0 || i >= live.current.count) return;
    s.vsw[i] = (s.vsw[i] ?? 0) + amount;
    kick();
  }, [kick]);

  const tug = React.useCallback((i: number, amount: number) => {
    const s = sim.current;
    if (live.current.reduced || i < 0 || i >= live.current.count) return;
    s.vst[i] = (s.vst[i] ?? 0) + amount;
    kick();
  }, [kick]);

  React.useLayoutEffect(() => {
    if (!size.width) return;
    const s = sim.current;
    const L = live.current;
    const center = size.carousel ? (active ?? L.carouselIndex) : null;
    const { xs, total } = layoutTargets(size.width, size.W, size.carousel, center, count);
    L.cyclic = total > 0;
    const fresh = s.x.length !== count || s.carousel !== size.carousel || s.x.some((v) => v === undefined || Number.isNaN(v));
    s.carousel = size.carousel;
    for (let i = 0; i < count; i++) {
      const tx = (xs[i] ?? 0) + (size.carousel ? pointer.current.swipe : 0);
      if (!fresh && total > 0) {
        const shift = Math.round((tx - (s.tx[i] ?? tx)) / total) * total;
        if (shift) s.x[i] = (s.x[i] ?? 0) + shift;
      }
      s.tx[i] = tx;
      const front = flipped === i || active === i;
      s.tr[i] = flipped === i ? 180 : active === i ? 0 : REST_Y[i % REST_Y.length] ?? 0;
      s.tz[i] = front ? 0 : REST_Z[i % REST_Z.length] ?? 0;
      s.tl[i] = front ? 1 : 0;
      s.tp[i] = flipped === i ? 1 : 0;
      if (fresh || s.x[i] === undefined || Number.isNaN(s.x[i])) {
        s.x[i] = tx; s.vx[i] = 0; s.px[i] = 0; s.sw[i] = 0; s.vsw[i] = 0; s.beta[i] = 0; s.st[i] = 0; s.vst[i] = 0;
        s.ry[i] = s.tr[i] ?? 0; s.vry[i] = 0; s.rz[i] = s.tz[i] ?? 0; s.vrz[i] = 0;
        s.lift[i] = s.tl[i] ?? 0; s.vlift[i] = 0; s.pop[i] = s.tp[i] ?? 0; s.vpop[i] = 0;
      }
    }
    for (const key of ["x", "vx", "px", "tx", "sw", "vsw", "beta", "ry", "vry", "tr", "rz", "vrz", "tz", "lift", "vlift", "tl", "pop", "vpop", "tp", "st", "vst"] as const) s[key].length = count;
    for (let i = 0; i < count; i++) paint(i);
    kick();
  }, [size, active, flipped, count, paint, kick]);

  React.useEffect(() => {
    if (size.width > 0) snap();
  }, [size.width, snap]);

  React.useEffect(() => { if (reduced) kick(); }, [reduced, kick]);

  const swayed = React.useRef({ done: false, timers: [] as number[] });
  const startSway = React.useCallback(() => {
    const sw = swayed.current;
    if (sw.done || live.current.reduced || !live.current.size.width || !live.current.visible) return;
    sw.done = true;
    const n = live.current.count;
    for (let i = 0; i < n; i++) {
      sw.timers.push(window.setTimeout(() => impulse(i, (i % 2 ? -1 : 1) * (30 - (i % 4) * 3)), 60 + i * 70));
    }
  }, [impulse]);

  const ready = size.width > 0;
  React.useEffect(() => {
    if (ready && !reduced) startSway();
  }, [ready, reduced, count, startSway]);

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === "undefined") {
      live.current.visible = true;
      startSway();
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
          startSway();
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
  }, [kick, startSway]);

  React.useEffect(() => () => {
    swayed.current.timers.forEach((t) => window.clearTimeout(t));
    swayed.current.timers = [];
    cancelAnimationFrame(sim.current.raf);
    sim.current.raf = 0;
  }, []);

  const previous = React.useRef({ active: null as number | null, flipped: null as number | null });
  React.useEffect(() => {
    const old = previous.current;
    const wrap = (i: number) => (live.current.cyclic ? ((i % count) + count) % count : i);
    if (old.active !== active) {
      if (active !== null) { impulse(wrap(active - 1), 16); impulse(wrap(active + 1), -16); }
      if (old.active !== null) { impulse(wrap(old.active - 1), -6); impulse(wrap(old.active + 1), 6); }
    }
    if (old.flipped !== flipped) {
      if (flipped !== null) { impulse(flipped, flipped % 2 ? 9 : -9); tug(flipped, 70); }
      if (old.flipped !== null) tug(old.flipped, 40);
    }
    previous.current = { active, flipped };
  }, [active, flipped, count, impulse, tug]);

  const stop = React.useCallback(() => setPlaying(false), []);

  React.useLayoutEffect(() => {
    if (openIndex !== null || lifted !== null || returnFocus.current === null) return;
    const index = returnFocus.current;
    returnFocus.current = null;
    buttons.current[index]?.focus({ preventScroll: true });
  }, [openIndex, lifted]);

  React.useEffect(() => {
    if (!playing || reduced || count === 0 || !ready || openIndex !== null) return;
    let timer = 0;
    function front(index: number) {
      setActive(index);
      timer = window.setTimeout(() => flip(index), FLIP_DELAY);
    }
    function flip(index: number) {
      setFlipped(index);
      timer = window.setTimeout(() => { setFlipped(null); front((index + 1) % Math.max(1, live.current.count)); }, interval);
    }
    const current = live.current.active;
    timer = current === null ? window.setTimeout(() => front(0), FIRST_DELAY) : window.setTimeout(() => flip(current), FLIP_DELAY);
    return () => window.clearTimeout(timer);
  }, [playing, reduced, count, ready, interval, openIndex, setActive, setFlipped]);

  React.useEffect(() => {
    if (flipped === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const stage = stageRef.current;
      if (stage && event.target instanceof Node && stage.contains(event.target)) return;
      setFlipped(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [flipped, setFlipped]);

  const toggleFlip = React.useCallback((index: number) => {
    stop();
    const L = live.current;
    if (L.flipped === index) {
      setFlipped(null);
      return;
    }
    setActive(index);
    setFlipped(index);
  }, [stop, setActive, setFlipped]);

  const openDetail = React.useCallback((index: number) => {
    stop();
    setFlipped(null);
    setActive(index);
    setOpenIndex(index);
    callbacks.current.onOpenChange?.(index);
  }, [stop, setActive, setFlipped]);

  const sourceRect = React.useCallback(() => (openIndex === null ? null : flips.current[openIndex]?.getBoundingClientRect() ?? null), [openIndex]);
  const onLift = React.useCallback((lift: boolean) => setLifted(lift ? openIndex : null), [openIndex]);
  const onDetailClose = React.useCallback(() => {
    const index = openIndex;
    if (index === null) return;
    returnFocus.current = index;
    setOpenIndex(null);
    callbacks.current.onOpenChange?.(null);
    impulse(index, index % 2 ? 12 : -12);
  }, [openIndex, impulse]);

  const retarget = () => {
    const s = sim.current;
    const L = live.current;
    const { xs, total } = layoutTargets(L.size.width, L.size.W, L.size.carousel, L.size.carousel ? (L.active ?? L.carouselIndex) : null, L.count);
    for (let i = 0; i < L.count; i++) {
      let tx = (xs[i] ?? 0) + (L.size.carousel ? pointer.current.swipe : 0);
      if (L.size.carousel && total > 0) {
        const rel = tx - L.size.width / 2;
        const wrappedRel = ((((rel + total / 2) % total) + total) % total) - total / 2;
        tx = L.size.width / 2 + wrappedRel;
        if (!L.reduced) {
          const shift = Math.round((tx - (s.tx[i] ?? tx)) / total) * total;
          if (shift) {
            s.x[i] = (s.x[i] ?? 0) + shift;
          }
        }
      }
      s.tx[i] = tx;
    }
    if (L.reduced) snap();
    else kick();
  };

  const feasible = (d: number) => {
    const s = sim.current;
    const L = live.current;
    const W = L.geo.W;
    const n = L.count;
    let [lo, hi] = stops(s, W, L.size.width, n);
    for (let k = 0; k < d; k++) lo += minGap(s, W, k, k + 1);
    for (let k = n - 1; k > d; k--) hi -= minGap(s, W, k - 1, k);
    return [lo, Math.max(lo, hi)] as const;
  };

  const nearest = (clientX: number, clientY: number) => {
    const stage = stageRef.current;
    if (!stage) return null;
    const box = stage.getBoundingClientRect();
    const x = clientX - box.left;
    const y = clientY - box.top;
    const g = live.current.geo;
    const s = sim.current;
    if (y < g.railY - 12) return null;
    let best = null as number | null;
    let distance = Infinity;
    for (let i = 0; i < live.current.count; i++) {
      if (y > (g.cardTops[i] ?? 0) + g.H + Math.max(0, s.st[i] ?? 0) + 8) continue;
      const d = Math.abs(x - (s.x[i] ?? 0));
      if (d < g.W / 2 + 6 && d < distance) { best = i; distance = d; }
    }
    return best;
  };

  const onPointerMove = (event: React.PointerEvent) => {
    const p = pointer.current;
    const s = sim.current;
    const L = live.current;
    const stage = stageRef.current;
    const now = performance.now();
    if (p.id === event.pointerId && stage) {
      const dx = event.clientX - p.x;
      const dy = event.clientY - p.y;
      if (!p.mode && Math.hypot(dx, dy) > 8) {
        if (Math.abs(dy) > Math.abs(dx) * 1.4 && dy > 14 && p.index >= 0) p.mode = "pull";
        else if (Math.abs(dx) >= Math.abs(dy)) p.mode = L.size.carousel ? "swipe" : p.index >= 0 && !L.reduced ? "drag" : "none";
        else p.mode = "none";
        if (p.mode !== "none") {
          stop();
          if (stage.isConnected) {
            try { stage.setPointerCapture(event.pointerId); } catch {}
          }
        }
        if (p.mode === "pull") s.pull = p.index;
        if (p.mode === "drag") {
          s.drag = p.index;
          s.grab = event.clientX - stage.getBoundingClientRect().left - (s.x[p.index] ?? 0);
        }
      }
      const elapsed = Math.max(1, now - p.lastT);
      p.v = p.v * 0.6 + ((event.clientX - p.lastX) / elapsed) * 0.4;
      p.lastX = event.clientX;
      p.lastY = event.clientY;
      p.lastT = now;
      if (p.mode === "pull") {
        const i = p.index;
        s.st[i] = soft(Math.max(0, dy), L.geo.maxStretch);
        s.vst[i] = 0;
        const angle = clamp((-Math.atan2(dx, (L.geo.pendulum[i] ?? 200) + (s.st[i] ?? 0)) * 180) / Math.PI, -16, 16);
        s.vsw[i] = ((angle - (s.sw[i] ?? 0)) / elapsed) * 1000 * 0.5;
        s.sw[i] = angle;
        if (L.reduced) paint(i);
        else kick();
      } else if (p.mode === "drag" && s.drag >= 0) {
        const [lo, hi] = feasible(s.drag);
        s.x[s.drag] = clamp(event.clientX - stage.getBoundingClientRect().left - s.grab, lo, hi);
        s.vx[s.drag] = p.v * 1000;
        s.free = now + 900;
        kick();
      } else if (p.mode === "swipe") {
        p.swipe = dx * 0.72;
        retarget();
      }
      return;
    }
    if (event.pointerType !== "mouse" || p.id >= 0) return;
    const hit = nearest(event.clientX, event.clientY);
    const hoverV = (event.clientX - p.hoverX) / Math.max(1, now - p.hoverT);
    p.hoverX = event.clientX;
    p.hoverT = now;
    if (L.size.carousel) {
      if (hit !== null && hit !== p.hoverHit) impulse(hit, clamp(-hoverV * 14, -14, 14));
      p.hoverHit = hit ?? -1;
      return;
    }
    if (hit !== null && hit !== p.hoverHit) impulse(hit, clamp(-hoverV * 22, -24, 24));
    p.hoverHit = hit ?? -1;
    if (hit !== null && hit !== L.active) { stop(); setActive(hit); }
  };

  const onPointerDown = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    const hit = nearest(event.clientX, event.clientY);
    const now = performance.now();
    pendingOpen.current = -1;
    pointer.current = { ...pointer.current, id: event.pointerId, index: hit ?? -1, x: event.clientX, y: event.clientY, mode: "", kind: event.pointerType, lastX: event.clientX, lastY: event.clientY, lastT: now, v: 0, swipe: 0 };
  };

  const finishPointer = (event: React.PointerEvent, cancelled: boolean) => {
    const p = pointer.current;
    if (p.id !== event.pointerId) return;
    const s = sim.current;
    const L = live.current;
    const stage = stageRef.current;
    if (stage?.hasPointerCapture(event.pointerId)) {
      try { stage.releasePointerCapture(event.pointerId); } catch {}
    }
    pointer.current = { ...p, id: -1 };
    if (p.mode === "pull") {
      const i = s.pull;
      s.pull = -1;
      if (L.reduced) { s.st[i] = 0; s.vst[i] = 0; s.sw[i] = 0; s.vsw[i] = 0; s.beta[i] = 0; paint(i); }
      else kick();
      return;
    }
    if (p.mode === "drag") {
      s.drag = -1;
      s.free = performance.now() + 700;
      kick();
      return;
    }
    if (p.mode === "swipe") {
      const swipeDx = (event.clientX - p.x) * 0.72;
      const n = L.count;
      const current = L.active ?? L.carouselIndex;
      const pitch = Math.max(120, L.size.W * CAROUSEL_PITCH);
      let by = 0;
      if (Math.abs(swipeDx) > 36) {
        const raw = Math.round(-swipeDx / (pitch * 1.15));
        by = clamp(raw !== 0 ? raw : (swipeDx < 0 ? 1 : -1), -2, 2);
      } else if (Math.abs(p.v) > 0.45) {
        by = p.v < 0 ? 1 : -1;
      }
      pointer.current.swipe = 0;
      const next = L.cyclic ? (((current + by) % n) + n) % n : clamp(current + by, 0, n - 1);
      if (next === L.active) retarget();
      else setActive(next);
      return;
    }
    if (cancelled || p.mode || p.index < 0) return;
    stop();
    if (p.kind !== "mouse" && L.active !== p.index) setActive(p.index);
    else pendingOpen.current = p.index;
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const L = live.current;
    if (event.key === "Escape") {
      if (L.flipped !== null) { event.preventDefault(); setFlipped(null); }
      return;
    }
    const target = event.target instanceof HTMLElement ? event.target : null;
    const badge = target?.dataset.badge;
    if (event.key === "ArrowDown") {
      if (badge === undefined) return;
      event.preventDefault();
      stop();
      tug(Number(badge), 300);
      return;
    }
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    stop();
    const from = L.active ?? focusIndex;
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = event.key === "Home"
      ? 0
      : event.key === "End"
        ? L.count - 1
        : L.cyclic && L.count > 0
          ? (((from + delta) % L.count) + L.count) % L.count
          : clamp(from + delta, 0, L.count - 1);
    setFocusIndex(next);
    setActive(next);
    buttons.current[next]?.focus({ preventScroll: true });
  };

  const wheelStamp = React.useRef(0);
  const wheelAcc = React.useRef(0);
  const wheelLastAt = React.useRef(0);
  const stepCarousel = React.useCallback((delta: number) => {
    const L = live.current;
    stop();
    const from = L.active ?? L.carouselIndex;
    const next = L.cyclic ? (((from + delta) % L.count) + L.count) % L.count : clamp(from + delta, 0, L.count - 1);
    setFocusIndex(next);
    setActive(next);
  }, [setActive, stop]);

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const handleWheel = (event: WheelEvent) => {
      const L = live.current;
      if (!L.size.carousel) return;
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      // Prevent browser back/forward history swipe when wheeling horizontally across lanyard rail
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

  const g = geo;
  const W = g.W;
  const base = W / EM;
  const current = active ?? flipped;
  const person = current === null ? null : items[current] ?? null;
  const showingBack = current !== null && current === flipped;
  const centerIndex = size.carousel ? (active ?? live.current.carouselIndex) : null;
  const line1 = person ? `${person.name} — ${person.role}` : caption;
  const line2 = person ? (showingBack ? labels.back : labels.flip) : "";
  const { xs: staticXs } = layoutTargets(size.width || 1200, W, size.carousel, centerIndex, count);

  return (
    <section
      {...rest}
      data-slot="team-lanyard-rail"
      data-mode={size.carousel ? "carousel" : "rail"}
      data-active={active ?? ""}
      data-flipped={flipped ?? ""}
      className={`relative isolate w-full overflow-hidden [contain:layout_style_paint] bg-background text-foreground ${className ?? ""}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(color-mix(in oklab, var(--color-foreground) 7%, transparent) 1px, transparent 1.3px) 0 0 / 18px 18px", maskImage: "radial-gradient(closest-side at 50% 50%, black 45%, transparent)", WebkitMaskImage: "radial-gradient(closest-side at 50% 50%, black 45%, transparent)" }} />
      {(eyebrow || heading) && (
        <header className="relative z-10 flex flex-col items-center gap-2 px-6 pt-7 text-center">
          {eyebrow && <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">{eyebrow}</p>}
          {heading && <h2 className="text-balance text-2xl font-medium tracking-tight md:text-3xl">{heading}</h2>}
        </header>
      )}

      <div
        ref={stageRef}
        data-stage
        role="group"
        aria-label={heading ?? "Team"}
        aria-roledescription="lanyard rail"
        className={`relative mt-1 sm:mt-2 w-full touch-pan-y overscroll-x-none select-none ${size.carousel ? "cursor-grab active:cursor-grabbing" : ""}`}
        style={{ height: g.height, overflowX: "clip" }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={(event) => finishPointer(event, false)}
        onPointerCancel={(event) => finishPointer(event, true)}
        onPointerLeave={(event) => {
          pointer.current.hoverHit = -1;
          if (event.pointerType === "mouse" && pointer.current.id < 0 && !size.carousel && !document.activeElement?.matches("[data-badge]:focus-visible")) setActive(null);
        }}
        onKeyDown={onKeyDown}
      >
        <div aria-hidden="true" data-rail className={`pointer-events-none absolute z-0 ${size.carousel ? "inset-x-0" : "left-4 right-4"}`} style={{ top: g.railY - g.railR, height: g.railR * 2 }}>
          <div className="absolute inset-x-0 h-3 rounded-full bg-foreground/10 blur-[5px]" style={{ top: g.railR * 2 + 2 }} />
          <div className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(to bottom, color-mix(in oklab, var(--color-muted-foreground) 35%, white) 0%, white 20%, color-mix(in oklab, var(--color-muted-foreground) 70%, white) 40%, var(--color-muted-foreground) 64%, color-mix(in oklab, var(--color-muted-foreground) 55%, black) 100%)", boxShadow: "0 1px 0 color-mix(in oklab, var(--color-foreground) 18%, transparent)" }} />
          <div className="absolute inset-0 rounded-full opacity-35" style={{ background: "repeating-linear-gradient(90deg, transparent 0 2px, color-mix(in oklab, white 40%, transparent) 2px 3px, transparent 3px 7px)" }} />
          {!size.carousel && [0, 1].map((side) => (
            <div key={side} className="absolute top-1/2 z-10 h-7 w-4 -translate-y-1/2 rounded-[3px]" style={{ [side ? "right" : "left"]: 0, background: "linear-gradient(to right, color-mix(in oklab, var(--color-muted-foreground) 60%, white), var(--color-muted-foreground) 55%, color-mix(in oklab, var(--color-muted-foreground) 60%, black))", boxShadow: "0 3px 6px color-mix(in oklab, var(--color-foreground) 18%, transparent)" }}>
              <span className="absolute left-1/2 top-1 size-1 -translate-x-1/2 rounded-full bg-foreground/35" />
              <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-foreground/35" />
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-0">
        {items.map((item, i) => {
          const isAlumni = variant === "alumni";
          const tone = isAlumni ? "" : (TONES[((item.tone ?? (i % 5) + 1) - 1) % TONES.length] ?? TONES[0]);
          const activeMetal = isAlumni ? GOLD_METAL : METAL;
          const isActive = active === i;
          const isFlipped = flipped === i;
          const strap = g.straps[i] ?? 0;
          const reelTop = g.reelTops[i] ?? 0;
          const clipTop = g.clipTops[i] ?? 0;
          const cardOffset = (g.cardTops[i] ?? 0) - clipTop;
          return (
            <div
              key={item.id}
              ref={(node) => { slots.current[i] = node; }}
              data-lanyard={i}
              className={`pointer-events-none absolute left-0 top-0 ${tone}`}
              style={{
                width: W,
                height: g.height,
                zIndex: isFlipped ? 40 : isActive ? 30 : 10 + i,
                color: isAlumni ? ALUMNI_TONE_COLOR : undefined,
                transform: `translate3d(${(((sim.current.x[i] ?? (staticXs[i] ?? (W * (i + 0.6))))) - W / 2).toFixed(2)}px,0,0)`,
              }}
            >
              <span aria-hidden="true" className="absolute block rounded-full" style={{ left: W / 2 - 4.5 * g.u, top: g.railY - g.ring, width: 9 * g.u, height: g.ring * 2, border: `${Math.max(1.6, 2.2 * g.u).toFixed(2)}px solid ${isAlumni ? "#D8B467" : "color-mix(in oklab, var(--color-muted-foreground) 45%, white)"}`, boxShadow: "inset 1px 0 0 color-mix(in oklab, black 25%, transparent), 1px 1px 2px color-mix(in oklab, black 20%, transparent)" }} />
              <span ref={(node) => { swings.current[i] = node; }} data-swing className="absolute inset-0 block" style={{ transformOrigin: `${W / 2}px ${g.pivotY}px` }}>
                <span ref={(node) => { straps.current[i] = node; }} data-strap aria-hidden="true" className="absolute inset-0 block" style={{ ["--stretch" as string]: "0px" }}>
                  <span className="absolute block bg-black/15 blur-[2px] dark:bg-black/45" style={{ left: W / 2 - g.strapW / 2 + 3 * g.u, top: g.pivotY + 3, width: g.strapW, height: strap }} />
                  <span
                    className="absolute block"
                    style={{
                      left: W / 2 - g.strapW / 2,
                      top: g.pivotY - 2,
                      width: g.strapW,
                      height: strap + 2,
                      background: [
                        "repeating-linear-gradient(135deg, color-mix(in oklab, white 16%, transparent) 0 1px, transparent 1px 3px)",
                        "repeating-linear-gradient(45deg, color-mix(in oklab, black 13%, transparent) 0 1px, transparent 1px 3px)",
                        "linear-gradient(90deg, color-mix(in oklab, currentColor 68%, black) 0%, currentColor 16%, color-mix(in oklab, currentColor 86%, white) 48%, currentColor 80%, color-mix(in oklab, currentColor 66%, black) 100%)",
                      ].join(","),
                    }}
                  >
                    <span className={`absolute inset-y-0 left-[1.5px] right-[1.5px] block border-x border-dashed ${isAlumni ? "border-[#E8C97A]/60" : "border-white/35"}`} />
                    <span className="absolute inset-x-0 top-0 block bg-black/25" style={{ height: 7 * g.u }} />
                    <span className={`absolute inset-x-[2px] block border-t border-dashed ${isAlumni ? "border-[#E8C97A]/65" : "border-white/45"}`} style={{ top: 9 * g.u }} />
                  </span>
                  <svg aria-hidden="true" className="absolute overflow-visible" style={{ left: W / 2 - g.strapW * 0.75, top: g.pivotY - 4 * g.u, width: g.strapW * 1.5, height: 8 * g.u }} viewBox="0 0 30 16" preserveAspectRatio="none">
                    <rect x="2" y="3" width="26" height="10" rx="5" fill="none" stroke={isAlumni ? "#DFBF76" : "color-mix(in oklab, var(--color-muted-foreground) 40%, white)"} strokeWidth="3" />
                    <path d="M7 4.5 H23" stroke="white" strokeOpacity="0.6" strokeWidth="1" />
                  </svg>
                  <span className="absolute block rounded-[2px]" style={{ left: W / 2 - g.strapW / 2 - 1.5, top: g.pivotY + strap - g.crimp * 0.4, width: g.strapW + 3, height: g.crimp, background: activeMetal, boxShadow: "0 1px 1.5px color-mix(in oklab, black 30%, transparent)" }} />
                  <span
                    className="absolute block rounded-full"
                    style={{
                      left: W / 2 - g.reel / 2,
                      top: reelTop,
                      width: g.reel,
                      height: g.reel,
                      background: isAlumni
                        ? "radial-gradient(circle at 34% 30%, #4E1E24 0%, #2B0C10 62%, #190608 100%)"
                        : "radial-gradient(circle at 34% 30%, color-mix(in oklab, var(--color-foreground) 48%, var(--color-background)) 0%, var(--color-foreground) 58%, color-mix(in oklab, var(--color-foreground) 82%, var(--color-background)) 100%)",
                      boxShadow: "inset 0 -1px 2px color-mix(in oklab, black 40%, transparent), 0 2px 3px color-mix(in oklab, black 28%, transparent)",
                    }}
                  >
                    <span className={`absolute inset-[14%] block rounded-full border ${isAlumni ? "border-[#E8C97A]/45" : "border-white/20"}`} />
                    <span className="absolute left-1/2 top-1/2 block size-[32%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: activeMetal }} />
                  </span>
                  <span ref={(node) => { cords.current[i] = node; }} className="absolute block w-[1.5px] bg-foreground/60" style={{ left: W / 2 - 0.75, top: reelTop + g.reel * 0.82, height: g.cordRest, transformOrigin: "50% 0" }} />
                </span>
                <span ref={(node) => { hangs.current[i] = node; }} data-hang className="absolute left-0 block" style={{ top: clipTop, width: W, height: cardOffset + g.H, transformOrigin: `${W / 2}px 0px` }}>
                  <span aria-hidden="true" className="absolute left-0 block will-change-transform [transform:translateZ(0)]" style={{ top: cardOffset, width: W, height: g.H, filter: `blur(${Math.max(4, 8 * g.u).toFixed(1)}px)` }}>
                    <span ref={(node) => { shadows.current[i] = node; }} data-shadow className="absolute inset-0 block rounded-[10px] bg-black/25 dark:bg-black/70" />
                  </span>
                  <button
                    ref={(node) => { buttons.current[i] = node; }}
                    type="button"
                    data-badge={i}
                    data-flipped={isFlipped ? "true" : "false"}
                    data-active={isActive || undefined}
                    tabIndex={i === (active ?? focusIndex) ? 0 : -1}
                    aria-label={`${item.name}, ${item.role}`}
                    aria-describedby={`${uid}-caption`}
                    aria-pressed={isFlipped}
                    className="pointer-events-auto absolute left-0 cursor-pointer rounded-[0.68em] p-0 text-left outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    style={{ top: cardOffset, width: W, height: g.H, fontSize: base }}
                    onFocus={() => { setFocusIndex(i); if (pointer.current.id < 0 && openIndex === null) { stop(); setActive(i); } }}
                    onClick={(event) => { const pending = pendingOpen.current; pendingOpen.current = -1; if (event.detail === 0 || pending === i) toggleFlip(i); }}
                  >
                    <span ref={(node) => { flips.current[i] = node; }} data-flip className="absolute inset-0 block [transform-style:preserve-3d]" style={{ transform: `perspective(${PERSPECTIVE}px) rotateY(${REST_Y[i % REST_Y.length] ?? 0}deg)` }}>
                      <BadgeFaces item={item} variant={variant} />
                    </span>
                  </button>
                  <span aria-hidden="true" className="pointer-events-none absolute block" style={{ left: W / 2 - g.clipW / 2, top: 0, width: g.clipW, height: g.clipH + 10 * g.u }}>
                    <span className="absolute left-1/2 block -translate-x-1/2 rounded-b-[2px]" style={{ top: g.clipH * 0.7, width: g.clipW * 0.42, height: cardOffset - g.clipH * 0.7 + 0.72 * base + 0.3 * base, background: PLASTIC }} />
                    <span className="absolute inset-x-0 top-0 block" style={{ height: g.clipH, clipPath: "polygon(24% 0, 76% 0, 100% 72%, 94% 100%, 6% 100%, 0 72%)", background: PLASTIC }} />
                    <span className="absolute block bg-white/50" style={{ left: "30%", right: "30%", top: 1, height: 1 }} />
                    <span className="absolute left-1/2 block -translate-x-1/2 rounded-full bg-background" style={{ top: g.clipH * 0.14, width: g.clipH * 0.34, height: g.clipH * 0.34, boxShadow: "inset 0 1px 1px color-mix(in oklab, black 45%, transparent)" }} />
                  </span>
                </span>
              </span>
            </div>
          );
        })}
        </div>
      </div>

      {size.carousel && count > 1 && (
        <div className="relative z-10 mt-2 flex flex-wrap items-center justify-center gap-3 px-4 pb-2" aria-label={labels.show}>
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
          <span className="min-w-[4.5rem] text-center font-mono text-xs font-semibold tabular-nums text-foreground/80">
            {String((centerIndex ?? 0) + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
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
          <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
            {items.map((item, i) => (
              <span
                key={item.id}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                  centerIndex === i ? "w-6 bg-foreground" : "w-1.5 bg-foreground/25"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <div id={`${uid}-caption`} aria-live="polite" className="sr-only">
        <p>{line1}</p>
        <p>{line2}</p>
        {showingBack && person?.bio && <span>{person.bio}</span>}
      </div>
      {action && (
        <div className="relative z-10 flex flex-col items-center gap-3 px-6 pb-4 pt-2 text-center">
          {action}
        </div>
      )}

      {openIndex !== null && items[openIndex] && (
        <BadgeDetail
          uid={uid}
          item={items[openIndex]}
          tone={TONES[((items[openIndex].tone ?? (openIndex % 5) + 1) - 1) % TONES.length] ?? TONES[0]}
          variant={variant}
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

function fitPhotoWidth() {
  if (typeof window === "undefined") return 300;
  const wide = window.innerWidth >= 768;
  const maxW = wide ? Math.min(340, window.innerWidth * 0.36) : window.innerWidth * 0.72;
  const maxH = wide ? Math.min(440, window.innerHeight * 0.62) : window.innerHeight * 0.42;
  return clamp(Math.min(maxW, maxH / 1.2), 200, 340);
}

function BadgeDetail({ uid, item, variant, index, total, labels, reduced, source, onLift, onClose }: {
  uid: string;
  item: LanyardMember;
  tone: string;
  variant?: "active" | "alumni";
  index: number;
  total: number;
  labels: TeamLanyardRailLabels;
  reduced: boolean;
  source: () => DOMRect | null;
  onLift: (lifted: boolean) => void;
  onClose: () => void;
}) {
  const dialogRef = React.useRef(null as HTMLDivElement | null);
  const figureRef = React.useRef(null as HTMLDivElement | null);
  const closeRef = React.useRef(null as HTMLButtonElement | null);
  const [shown, setShown] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const [w, setW] = React.useState(() => fitPhotoWidth());
  const closing = React.useRef(false);
  const titleId = `${uid}-detail-title`;
  const closeLabel = labels.close ?? "Tutup";

  React.useEffect(() => {
    const onResize = () => setW(fitPhotoWidth());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  React.useLayoutEffect(() => {
    const figure = figureRef.current;
    const from = source();
    closeRef.current?.focus({ preventScroll: true });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let animation = null as Animation | null;
    if (figure && !reduced) {
      const to = figure.getBoundingClientRect();
      const dx = from && from.width > 0 ? (from.left + from.width / 2 - (to.left + to.width / 2)) * 0.45 : 0;
      const dy = from && from.width > 0 ? (from.top + from.height / 2 - (to.top + to.height / 2)) * 0.45 : 20;
      onLift(true);
      animation = figure.animate([
        { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(0.76)` },
        { opacity: 1, transform: "none" },
      ], { duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
    } else onLift(true);
    const raf = requestAnimationFrame(() => setShown(true));
    return () => { cancelAnimationFrame(raf); animation?.cancel(); document.body.style.overflow = overflow; onLift(false); };
  }, [source, reduced, onLift]);

  const dismiss = React.useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setShown(false);
    const figure = figureRef.current;
    const to = source();
    if (!figure || reduced) { onClose(); return; }
    const from = figure.getBoundingClientRect();
    const dx = to && to.width > 0 ? (to.left + to.width / 2 - (from.left + from.width / 2)) * 0.35 : 0;
    const dy = to && to.width > 0 ? (to.top + to.height / 2 - (from.top + from.height / 2)) * 0.35 : 16;
    const animation = figure.animate([
      { opacity: 1, transform: "none" },
      { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(0.84)` },
    ], { duration: 280, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" });
    animation.onfinish = () => onClose();
  }, [source, reduced, onClose]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.contains(event.target as Node)) return;
      if (event.key === "Escape") { event.preventDefault(); dismiss(); }
      else if (event.key === "Tab") { const first = dialog.querySelector("button"); if (first) { event.preventDefault(); first.focus(); } }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dismiss]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") { event.preventDefault(); dismiss(); return; }
    if (event.key !== "Tab") return;
    const controls = [...(dialogRef.current?.querySelectorAll("button, a") ?? [])].filter((node) => !(node as HTMLButtonElement).disabled);
    const first = controls[0];
    const last = controls.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); (last as HTMLElement).focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); (first as HTMLElement).focus(); }
  };

  const h = Math.round(w * 1.2);
  const tags = item.tags ?? [];
  const links = item.links ?? [];

  return createPortal(
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={titleId} className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-4 sm:p-6 md:items-center text-foreground" onKeyDown={onKeyDown}>
      <div aria-hidden="true" className={`fixed inset-0 bg-background/90 backdrop-blur-xl transition-opacity motion-reduce:transition-none ${shown ? "opacity-100 duration-300" : "opacity-0 duration-200"}`} onClick={dismiss} />
      <button ref={closeRef} type="button" onClick={dismiss} className={`fixed right-4 top-4 sm:right-5 sm:top-5 z-20 inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium tracking-wide text-foreground/80 outline-none transition-[opacity,color,background-color] hover:bg-card hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none ${shown ? "opacity-100 duration-300" : "opacity-0 duration-200"}`}>
        {closeLabel}
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M3 3l10 10M13 3L3 13" /></svg>
      </button>
      <div className="relative my-auto grid w-full max-w-4xl items-center justify-items-center gap-6 pt-12 pb-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-12 md:pt-10 md:pb-0">
        <div ref={figureRef} data-figure className="relative" style={{ width: w, height: h }}>
          <div aria-hidden="true" className="absolute inset-x-[10%] -bottom-[5%] h-[12%] rounded-[50%] bg-black opacity-[0.2] blur-xl dark:opacity-60" />
          <div className="relative size-full overflow-hidden rounded-3xl border-[6px] border-[#FAF5EA] bg-muted shadow-[0_24px_48px_-16px_rgba(78,29,35,0.28)]">
            <Silhouette />
            {!failed && (
              <img
                src={item.image}
                alt={item.name}
                draggable={false}
                decoding="async"
                onError={() => setFailed(true)}
                className="absolute inset-0 z-10 size-full select-none object-cover"
              />
            )}
          </div>
        </div>

        <div className={`flex flex-col gap-3.5 text-center transition-[opacity,transform] motion-reduce:transition-none md:text-left ${shown ? "translate-y-0 opacity-100 delay-75 duration-300" : "translate-y-1.5 opacity-0 duration-200"}`}>
          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              {item.team ? ` · ${item.team}` : ""}
            </p>
            {variant === "alumni" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#3D1519] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#E8C97A]">
                <TogaCapCrest className="size-3" />
                <span>Hall of Fame</span>
              </span>
            )}
          </div>
          <h3 id={titleId} className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{item.name}</h3>
          <p className="text-sm font-medium text-muted-foreground">{item.role}</p>
          {item.bio && <p className="text-sm leading-relaxed text-foreground/85">{item.bio}</p>}
          {tags.length > 0 && (
            <ul className="flex flex-wrap justify-center gap-2 pt-1 md:justify-start">
              {tags.map((tag) => (
                <li key={tag} className="rounded-full border border-border bg-card/85 px-3 py-1 text-xs font-medium text-foreground/80">
                  {tag}
                </li>
              ))}
            </ul>
          )}
          {links.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 pt-1 md:justify-start">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-primary hover:text-primary-foreground"
                >
                  <LinkIcon label={link.label} />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default TeamLanyardRail;
