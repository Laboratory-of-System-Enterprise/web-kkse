"use client";

import * as React from "react";
import TigerTearReveal from "@/components/ui/tiger-tear-reveal";
import {
  Phone,
  ArrowUpRight,
  ArrowRight,
  Layers,
  Database,
  Workflow,
  Building2,
} from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

/**
 * Ganti path ini dengan foto bersama asisten lab Anda (mis. "/images/foto-bersama-asisten.jpg"),
 * atau kirimkan fotonya di chat agar langsung dipasang.
 */
const HERO_GROUP_PHOTO =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2200&q=85";

const showcaseCards = [
  {
    id: "architecture",
    shortLabel: "Architecture",
    title: "Enterprise Architecture",
    subtitle: "Best framework · TOGAF 10 & ArchiMate",
    metric: "TOGAF",
    metricSub: "/adm",
    targetId: "riset-klaster",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    icon: Layers,
  },
  {
    id: "erp",
    shortLabel: "ERP & SCM",
    title: "ERP Implementation",
    subtitle: "Integrated suite · SAP S/4HANA & Odoo",
    metric: "S/4HANA",
    metricSub: "/erp",
    targetId: "modul-praktikum",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    icon: Database,
  },
  {
    id: "mining",
    shortLabel: "Process",
    title: "Process Mining & BPMN",
    subtitle: "Event log analytics · Celonis & Camunda",
    metric: "Celonis",
    metricSub: "/ems",
    targetId: "kegiatan-lab",
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80",
    icon: Workflow,
  },
];

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const activeCard = showcaseCards[selectedIdx];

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
      height="100svh"
      hint={false}
    >
      {/* =================================================================
          OUTER FRAME (Matches NavSav Rounded Frame with Top-Center Notch)
         ================================================================= */}
      <div className="h-screen w-full bg-[#FAF5EA] p-2.5 sm:p-4">
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] sm:rounded-[38px] border border-[#722F37]/15 shadow-2xl">
          {/* =============================================================
              FULL-BLEED BACKGROUND PHOTO (Foto Bersama Para Asisten Lab)
             ============================================================= */}
          <div className="absolute inset-0">
            <img
              src={HERO_GROUP_PHOTO}
              alt="Foto Bersama Asisten Laboratory of System Enterprise"
              className="h-full w-full object-cover object-center"
            />
            {/* Warm Cinematic Scrim for Typography Legibility */}
            <div className="
              absolute inset-0
              bg-gradient-to-b from-[#1A080B]/65 via-[#2B0E13]/35 to-[#160609]/85
            " />
          </div>

          {/* =============================================================
              TOP NAVIGATION BAR + CENTER NOTCH (NavSav Signature Layout)
             ============================================================= */}
          <div className="relative z-20 flex items-start justify-between px-4 pt-3.5 sm:px-7 sm:pt-5">
            {/* Left Pill Links */}
            <nav className="hidden lg:flex items-center gap-2">
              {[
                { label: "Tentang Lab", id: "tentang-lab" },
                { label: "Klaster Riset", id: "riset-klaster" },
                { label: "Kegiatan", id: "kegiatan-lab" },
                { label: "Praktikum", id: "modul-praktikum" },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-[#FAF5EA] backdrop-blur-md transition-all hover:border-white/50 hover:bg-white/20"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Top-Center White/Cream Notch with Official LSE Logo */}
            <div className="pointer-events-auto absolute left-1/2 top-0 -translate-x-1/2">
              <div className="relative flex flex-col items-center justify-center rounded-b-[26px] bg-[#FAF5EA] px-9 pb-3 pt-2 shadow-md sm:px-12 sm:pb-3.5">
                {/* Left & Right Smooth Fillet Ears */}
                <svg
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute -left-5 top-0 size-5 text-[#FAF5EA]"
                  fill="currentColor"
                >
                  <path d="M24 0H0c13.255 0 24 10.745 24 24V0z" />
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute -right-5 top-0 size-5 text-[#FAF5EA]"
                  fill="currentColor"
                >
                  <path d="M0 0h24C10.745 0 0 10.745 0 24V0z" />
                </svg>

                <a
                  href="#tentang-lab"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onExploreClick) onExploreClick();
                    else scrollTo("tentang-lab");
                  }}
                  className="flex flex-col items-center gap-0.5 group"
                >
                  <img
                    src="/images/lse-logo.png"
                    alt="Logo LSE"
                    className="size-7 sm:size-8 object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="text-xs sm:text-sm font-extrabold tracking-tight text-[#722F37]">
                    LSE Unand
                  </span>
                </a>
              </div>
            </div>

            {/* Right Contact Pill + Dark CTA Pill */}
            <div className="ml-auto flex items-center gap-2.5">
              <a
                href="#tim-asisten"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("tim-asisten");
                }}
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-[#FAF5EA] backdrop-blur-md transition-all hover:bg-white/20"
              >
                <Phone className="size-3.5 text-[#EFDFBB]" />
                <span>Room B.304 · FTI Unand</span>
              </a>

              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("kontak");
                }}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#1B080B]/90 py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[#FAF5EA] shadow-lg transition-all hover:bg-[#722F37]"
              >
                <span>Hubungi Lab</span>
                <span className="flex size-7 items-center justify-center rounded-full bg-[#FAF5EA] text-[#722F37] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.4} />
                </span>
              </a>
            </div>
          </div>

          {/* =============================================================
              CENTER HERO HEADLINE ("We cover your / home." Style)
             ============================================================= */}
          <div className="relative z-10 mx-auto my-auto flex max-w-4xl flex-col items-center px-4 text-center">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold tracking-[-0.03em] text-[#FAF5EA] leading-[1.03] drop-shadow-sm">
              Laboratory of
              <br />
              System Enterprise
              <span className="text-[#F5A623]">.</span>
            </h1>

            <p className="mt-5 max-w-lg text-xs sm:text-sm md:text-base font-medium leading-relaxed text-[#FAF5EA]/85">
              Satu laboratorium, kolaborasi riset terintegrasi. Arsitektur enterprise,
              ERP, dan process mining bersama korps asisten terbaik.
            </p>

            {/* Floating Center Pill Badge ("Dwelling $450K covered" Style) */}
            <div className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#FAF5EA] px-4 py-2 shadow-xl">
              <span className="flex size-5 items-center justify-center rounded-full bg-[#1E0A0D]">
                <span className="size-2 rounded-full bg-[#F5A623]" />
              </span>
              <span className="text-xs font-bold text-[#1E0A0D]">Corps LSE</span>
              <span className="text-xs font-medium text-[#722F37]/75">
                Sistem Informasi · Room B.304
              </span>
            </div>
          </div>

          {/* =============================================================
              BOTTOM DOCK (Left Stats + Avatars | Center Glass Card | Right 3 Thumbnails)
             ============================================================= */}
          <div className="relative z-20 flex flex-col gap-4 px-5 pb-5 sm:px-8 sm:pb-7 lg:flex-row lg:items-end lg:justify-between">
            {/* Bottom-Left: Counter + Caption + 3 Assistant Portraits in White Pill */}
            <div className="flex flex-row items-center justify-between gap-4 lg:flex-col lg:items-start">
              <div>
                <p className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#FAF5EA] leading-none">
                  500+
                </p>
                <p className="mt-1.5 text-xs sm:text-sm leading-snug text-[#FAF5EA]/80">
                  praktikan &amp; alumni
                  <br className="hidden sm:inline" /> tersertifikasi enterprise
                </p>
              </div>

              <a
                href="#tim-asisten"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("tim-asisten");
                }}
                title="Lihat Tim Asisten LSE"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#FAF5EA] p-2 shadow-xl transition-transform hover:scale-[1.02]"
              >
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=140&h=140&q=80"
                  alt="Asisten LSE 1"
                  className="size-10 sm:size-12 rounded-xl object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=140&h=140&q=80"
                  alt="Asisten LSE 2"
                  className="size-10 sm:size-12 rounded-xl object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=140&h=140&q=80"
                  alt="Asisten LSE 3"
                  className="size-10 sm:size-12 rounded-xl object-cover"
                />
              </a>
            </div>

            {/* Bottom-Center & Right: Featured Glass Card + 3 Square Pillar Cards */}
            <div className="flex flex-wrap items-end justify-end gap-3">
              {/* Featured Frosted Glass Card */}
              <div
                onClick={() => scrollTo(activeCard.targetId)}
                className="group flex flex-1 sm:flex-initial min-w-[290px] sm:min-w-[355px] cursor-pointer items-center justify-between gap-4 rounded-[26px] border border-white/25 bg-white/15 p-3 backdrop-blur-xl shadow-2xl transition-all hover:bg-white/20"
              >
                <img
                  src={activeCard.image}
                  alt={activeCard.title}
                  className="h-20 w-24 sm:h-24 sm:w-28 shrink-0 rounded-2xl object-cover"
                />

                <div className="flex flex-1 flex-col justify-between py-0.5 text-left">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FAF5EA]">
                      <Building2 className="size-3.5 text-[#EFDFBB]" />
                      <span>{activeCard.title}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#FAF5EA]/75">
                      {activeCard.subtitle}
                    </p>
                  </div>

                  <div className="mt-3 flex items-baseline gap-0.5">
                    <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#FAF5EA]">
                      {activeCard.metric}
                    </span>
                    <span className="text-xs font-medium text-[#FAF5EA]/70">
                      {activeCard.metricSub}
                    </span>
                  </div>
                </div>

                <span className="flex size-10 shrink-0 items-center justify-center self-end rounded-full border-2 border-[#FAF5EA] bg-[#F5A623] text-[#1E0A0D] shadow-md transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" strokeWidth={2.4} />
                </span>
              </div>

              {/* 3 Square Pillar Thumbnail Cards */}
              <div className="hidden md:flex items-center gap-3">
                {showcaseCards.map((card, idx) => {
                  const IconComp = card.icon;
                  const isSelected = idx === selectedIdx;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`group relative size-24 sm:size-28 overflow-hidden rounded-[22px] border text-left transition-all ${
                        isSelected
                          ? "border-[#F5A623] ring-2 ring-[#F5A623]/50 scale-[1.02]"
                          : "border-white/25 opacity-85 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={card.image}
                        alt={card.shortLabel}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                      <div className="absolute bottom-2.5 left-2.5 right-2 flex items-center gap-1.5 text-[11px] font-semibold text-[#FAF5EA]">
                        <IconComp className="size-3.5 text-[#EFDFBB] shrink-0" />
                        <span className="truncate">{card.shortLabel}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </TigerTearReveal>
  );
}

export default HeroSection;
