"use client";

import * as React from "react";
import TigerTearReveal from "@/components/ui/tiger-tear-reveal";
import LanyardBadge, { Arrow, Ornament } from "@/components/ui/lanyard-badge";
import { ArrowUpRight } from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

const DISPLAY_FONT = '"Archivo Black", "Arial Black", Impact, sans-serif';

const NAV_LINKS = [
  { label: "Tentang", id: "tentang-lab" },
  { label: "Riset", id: "riset-klaster" },
  { label: "Kegiatan", id: "kegiatan-lab" },
  { label: "Praktikum", id: "modul-praktikum" },
] as const;

const COMPETENCY_TAGS = [
  "Enterprise Architecture",
  "ERP · SAP & Odoo",
  "Process Mining & BPMN",
] as const;

/** Front face of the hanging LSE official ID card (224 x 336 proportioned). */
function LseCardFront() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FAF5EA] text-[#722F37]">
      {/* Subtle architectural filigree matching the woven lanyard motif */}
      <Ornament
        className="pointer-events-none absolute -right-[108px] top-[98px] w-[250px] max-w-none text-[#D8C398]/55"
      />
      <Ornament
        className="pointer-events-none absolute -left-[44px] -bottom-[58px] w-[176px] max-w-none text-[#D8C398]/45"
      />
      <Arrow
        className="pointer-events-none absolute left-[20px] top-[116px] h-[200px] w-[12px] max-w-none -rotate-[14deg] text-[#D8C398]/60"
      />

      {/* Top identity stamp below the metal clip slot */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-7">
        <div className="flex size-8 items-center justify-center rounded-lg border border-[#722F37]/15 bg-[#EFDFBB]/45 p-1">
          <img
            src="/images/lse-logo.png"
            alt="Logo Resmi LSE"
            className="h-full w-full object-contain"
          />
        </div>
        <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/65">
          LSE · 2026
        </span>
      </div>

      {/* Main title block */}
      <div className="relative z-10 px-4 text-left">
        <p className="text-[8.5px] font-bold uppercase tracking-[0.22em] text-[#722F37]/75">
          Laboratory of System
        </p>
        <h1
          className="mt-0.5 text-[23px] font-black uppercase leading-[0.95] tracking-[0.01em] text-[#722F37]"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          Enterprise
        </h1>
        <div className="my-2 h-[2px] w-7 rounded-full bg-[#D8C398]" />
        <p className="text-[7.5px] font-semibold uppercase leading-snug tracking-[0.14em] text-[#722F37]/75">
          Jurusan Sistem Informasi
          <br />
          FTI Universitas Andalas
        </p>
      </div>

      {/* Bottom Deep Wine accent tab */}
      <div className="relative z-10 ml-5 flex items-center justify-between rounded-tl-[22px] bg-[#722F37] px-4 py-2.5 text-[#FAF5EA]">
        <span className="font-mono text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#EFDFBB]">
          Official Lab Pass
        </span>
        <span className="size-1.5 rounded-full bg-[#D8C398]" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Back face of the hanging LSE card: assistant identity, tracks, and affiliation. */
function LseCardBack() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FAF5EA] text-[#722F37]">
      <Ornament
        className="pointer-events-none absolute -right-[36px] top-[24px] w-[140px] max-w-none text-[#D8C398]/50"
      />

      {/* Upper Assistant Role & Competency List */}
      <div className="relative z-10 px-4 pt-8">
        <div className="flex items-center gap-2">
          <Ornament className="w-5 text-[#D8C398]" />
          <span className="font-mono text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/65">
            Lab Identity
          </span>
        </div>

        <div className="my-2.5 h-[2px] w-5 bg-[#722F37]" />

        <div
          className="text-[14.5px] font-black uppercase leading-[1.08] tracking-tight text-[#722F37]"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          Tim Asisten &amp; Riset
        </div>
        <p className="mt-1 text-[7.5px] font-semibold uppercase tracking-[0.14em] text-[#722F37]/70">
          Pusat Riset Sistem Korporat
        </p>

        <ul className="mt-3 space-y-1.5">
          {COMPETENCY_TAGS.map((tag) => (
            <li
              key={tag}
              className="flex items-center gap-1.5 text-[8.5px] font-semibold text-[#722F37]/85"
            >
              <span className="size-1 shrink-0 rounded-full bg-[#722F37]" aria-hidden="true" />
              <span>{tag}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Deep Wine base echoing the card stock & strap tone */}
      <div className="relative z-10 flex h-[37%] flex-col justify-end overflow-hidden rounded-tl-[32px] bg-[#722F37] p-4 text-[#FAF5EA]">
        <Ornament
          className="pointer-events-none absolute -left-[28px] -top-[42px] w-[195px] max-w-none text-[#D8C398]/20"
        />
        <Arrow
          className="pointer-events-none absolute left-[135px] -top-[36px] h-[180px] w-[10px] max-w-none rotate-[62deg] text-[#D8C398]/35"
        />
        <div className="relative z-10">
          <div className="font-mono text-[7px] uppercase tracking-[0.18em] text-[#D8C398]">
            ID · LSE-UNAND-01
          </div>
          <div className="mt-0.5 text-[8.5px] font-bold leading-snug text-[#FAF5EA]">
            Fakultas Teknologi Informasi
            <br />
            Universitas Andalas
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <TigerTearReveal
      tagline="LABORATORY OF SYSTEM"
      word="ENTERPRISE"
      paper="#EFDFBB"
      ink="#722F37"
      taglineColor="#4E1D23"
      height="100dvh"
      hint={false}
    >
      {/* Full-Screen Deep Wine Hero Stage (Edge-to-Edge) */}
      <div
        className="relative h-[100dvh] w-full overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, #4E1D23 0%, #341116 58%, #22090C 100%)",
        }}
      >
        {/* Subtle Dutch White micro-dot surface grain */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#EFDFBB_1px,transparent_1px)] [background-size:26px_26px] opacity-[0.06]"
          aria-hidden="true"
        />

        {/* =============================================================
            TOP BAR: LEFT PILLS + CREAM SVG CENTER NOTCH + RIGHT PILLS
            `pointer-events-none` on wrapper keeps lanyard drag zones unobstructed
           ============================================================= */}
        <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-4 sm:px-8 sm:pt-5">
          {/* Left Navigation Pills */}
          <nav aria-label="Navigasi utama" className="pointer-events-auto hidden lg:flex items-center gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className="rounded-full border border-[#EFDFBB]/20 bg-[#1B0709]/45 px-4 py-2 text-xs font-medium text-[#FAF5EA]/90 backdrop-blur-md transition-colors hover:border-[#EFDFBB]/50 hover:bg-[#722F37]/80 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Top-Center Smooth S-Curve Trapezoid Notch (Anchors Lanyard Straps Visually) */}
          <div className="pointer-events-auto absolute left-1/2 top-0 -translate-x-1/2">
            <div className="relative flex h-[62px] w-[260px] sm:h-[68px] sm:w-[300px] items-center justify-center">
              <svg
                viewBox="0 0 300 68"
                className="pointer-events-none absolute inset-0 h-full w-full text-[#EFDFBB]"
                fill="currentColor"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M 0 0 C 38 0, 50 68, 88 68 L 212 68 C 250 68, 262 0, 300 0 Z" />
              </svg>

              <a
                href="#tentang-lab"
                onClick={(e) => {
                  e.preventDefault();
                  if (onExploreClick) onExploreClick();
                  else scrollTo("tentang-lab");
                }}
                aria-label="Laboratory of System Enterprise"
                className="relative z-10 -mt-1 flex items-center justify-center transition-transform duration-300 hover:scale-105"
              >
                <img
                  src="/images/lse-logo.png"
                  alt="Logo LSE"
                  className="size-9 sm:size-10 object-contain"
                />
              </a>
            </div>
          </div>

          {/* Right Action Pills */}
          <div className="pointer-events-auto ml-auto flex items-center gap-2">
            <a
              href="#tim-asisten"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("tim-asisten");
              }}
              className="hidden sm:inline-flex items-center rounded-full border border-[#EFDFBB]/20 bg-[#1B0709]/45 px-4 py-2 text-xs font-medium text-[#FAF5EA]/90 backdrop-blur-md transition-colors hover:border-[#EFDFBB]/50 hover:bg-[#722F37]/80"
            >
              Tim Asisten
            </a>

            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("kontak");
              }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#EFDFBB]/20 bg-[#1B0709]/85 py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[#FAF5EA] backdrop-blur-md transition-colors hover:bg-[#722F37]"
            >
              <span>Hubungi Lab</span>
              <span className="flex size-7 items-center justify-center rounded-full bg-[#EFDFBB] text-[#722F37] transition-transform group-hover:rotate-45">
                <ArrowUpRight className="size-3.5" strokeWidth={2.4} />
              </span>
            </a>
          </div>
        </header>

        {/* =============================================================
            INTERACTIVE 3D LANYARD BADGE CENTERPIECE
           ============================================================= */}
        <LanyardBadge
          front={<LseCardFront />}
          back={<LseCardBack />}
          strapText="laboratory of system"
          strapLabel="LSE UNAND"
          strapColor="#722F37"
          inkColor="#D8C398"
          cardColor="#FAF5EA"
          cardWidth={224}
          bottomReserve={84}
          flipButtonPosition="bottom-center"
          flipLabels={{ showBack: "Lihat Sisi Belakang", showFront: "Lihat Sisi Depan" }}
          height="100dvh"
        />
      </div>
    </TigerTearReveal>
  );
}

export default HeroSection;
