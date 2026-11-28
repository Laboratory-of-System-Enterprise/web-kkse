"use client";

import * as React from "react";
import TigerTearReveal from "@/components/ui/tiger-tear-reveal";
import { ArrowUpRight, ArrowDown } from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

/**
 * Letakkan file foto bersama asisten lab di: public/images/foto-bersama-asisten.jpg
 * atau ganti URL di bawah ini.
 */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=85";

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
      height="100svh"
      hint={false}
    >
      {/* Outer Frame (#EFDFBB Dutch White border around the rounded hero canvas) */}
      <div className="h-screen w-full bg-[#EFDFBB] p-3 sm:p-4">
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#1A080B]">
          {/* =============================================================
              BACKGROUND PHOTO (Foto Bersama Asisten Lab)
             ============================================================= */}
          <div className="absolute inset-0">
            <img
              src={HERO_IMAGE}
              alt="Laboratory of System Enterprise"
              className="h-full w-full object-cover object-center"
            />
            {/* Clean, uniform editorial gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75" />
          </div>

          {/* =============================================================
              TOP BAR: LEFT PILLS + SMOOTH SVG CENTER NOTCH + RIGHT PILLS
             ============================================================= */}
          <div className="relative z-20 flex items-center justify-between px-5 pt-4 sm:px-8 sm:pt-5">
            {/* Left Navigation Pills */}
            <nav className="hidden lg:flex items-center gap-2">
              {[
                { label: "Tentang", id: "tentang-lab" },
                { label: "Riset", id: "riset-klaster" },
                { label: "Kegiatan", id: "kegiatan-lab" },
                { label: "Praktikum", id: "modul-praktikum" },
                { label: "Proyek", id: "proyek" },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md transition-colors hover:border-white/45 hover:bg-white/15 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Top-Center Smooth S-Curve Trapezoid Notch (Single Continuous SVG) */}
            <div className="pointer-events-auto absolute left-1/2 top-0 -translate-x-1/2">
              <div className="relative flex h-[62px] w-[260px] sm:h-[68px] sm:w-[300px] items-center justify-center">
                <svg
                  viewBox="0 0 300 68"
                  className="pointer-events-none absolute inset-0 h-full w-full text-[#EFDFBB]"
                  fill="currentColor"
                  preserveAspectRatio="none"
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
                  className="relative z-10 -mt-1 flex flex-col items-center gap-0.5"
                >
                  <img
                    src="/images/lse-logo.png"
                    alt="Logo LSE"
                    className="size-6 sm:size-7 object-contain"
                  />
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#722F37]">
                    LSE · UNAND
                  </span>
                </a>
              </div>
            </div>

            {/* Right Action Pills */}
            <div className="ml-auto flex items-center gap-2">
              <a
                href="#tim-asisten"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("tim-asisten");
                }}
                className="hidden sm:inline-flex items-center rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md transition-colors hover:border-white/45 hover:bg-white/15"
              >
                Tim Asisten
              </a>

              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("kontak");
                }}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#140608]/90 py-1.5 pl-4 pr-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#722F37]"
              >
                <span>Hubungi Lab</span>
                <span className="flex size-7 items-center justify-center rounded-full bg-[#EFDFBB] text-[#722F37] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.4} />
                </span>
              </a>
            </div>
          </div>

          {/* =============================================================
              CENTER DISPLAY HEADLINE (Clean, Uncluttered, Editorial)
             ============================================================= */}
          <div className="relative z-10 mx-auto my-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.4rem] font-semibold tracking-[-0.035em] text-white leading-[1.04]">
              Laboratory of
              <br />
              System Enterprise
              <span className="text-[#EFDFBB]">.</span>
            </h1>

            <p className="mt-5 max-w-lg text-sm sm:text-base font-normal leading-relaxed text-white/80">
              Pusat riset arsitektur korporat, ERP terintegrasi, dan process mining
              Jurusan Sistem Informasi Universitas Andalas.
            </p>
          </div>

          {/* =============================================================
              CLEAN MINIMAL BOTTOM BAR (Doesn't Obstruct Group Photo)
             ============================================================= */}
          <div className="relative z-20 flex flex-col gap-5 px-6 pb-6 sm:px-10 sm:pb-8 md:flex-row md:items-end md:justify-between">
            {/* Bottom-Left: Minimalist Metric & Location */}
            <div className="flex items-end gap-8 text-left">
              <div>
                <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-none">
                  B.304
                </p>
                <p className="mt-1.5 text-xs text-white/70">
                  Gedung Sistem Informasi · Unand
                </p>
              </div>

              <div className="hidden sm:block h-8 w-px bg-white/20" />

              <div className="hidden sm:block">
                <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-none">
                  4 Klaster
                </p>
                <p className="mt-1.5 text-xs text-white/70">
                  TOGAF · SAP S/4HANA · Celonis · BPMN
                </p>
              </div>
            </div>

            {/* Bottom-Right: Single Sleek Glass Action Bar */}
            <div className="flex items-center gap-2.5">
              <a
                href="#tentang-lab"
                onClick={(e) => {
                  e.preventDefault();
                  if (onExploreClick) onExploreClick();
                  else scrollTo("tentang-lab");
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#EFDFBB] px-6 py-3 text-xs font-bold text-[#722F37] transition-all hover:bg-white"
              >
                <span>Jelajahi Profil</span>
                <ArrowDown className="size-3.5" />
              </a>

              <a
                href="#kegiatan-lab"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("kegiatan-lab");
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/25 px-6 py-3 text-xs font-semibold text-white backdrop-blur-md transition-all hover:border-white/50 hover:bg-white/15"
              >
                <span>Agenda &amp; Kegiatan</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </TigerTearReveal>
  );
}

export default HeroSection;
