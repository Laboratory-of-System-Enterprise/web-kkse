"use client";

import * as React from "react";
import TigerTearReveal from "@/components/ui/tiger-tear-reveal";
import { ArrowUpRight } from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

const HERO_IMAGE = "/images/foto-bersama-asisten-nobg.png?v=3";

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
      {/* Full-Screen Hero Canvas — Seamless Dutch White Background */}
      <div className="h-screen w-full bg-[#EFDFBB]">
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FAF5EA] via-[#F3E5C6] to-[#EFDFBB]">
          {/* Subtle Warm Radial Glow Behind the Assistants */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(250, 245, 234, 0.85) 0%, rgba(239, 223, 187, 0.4) 58%, rgba(114, 47, 55, 0.08) 100%)",
            }}
          />

          {/* =============================================================
              TRANSPARENT CUTOUT GROUP PHOTO (Blends 100% with Dutch White)
             ============================================================= */}
          <div className="absolute inset-0 flex items-end justify-center pt-14">
            <img
              src={HERO_IMAGE}
              alt="Foto Bersama Asisten Laboratory of System Enterprise"
              className="max-h-[90vh] w-auto max-w-[96vw] object-contain object-bottom drop-shadow-[0_18px_36px_rgba(78,29,35,0.16)]"
              decoding="async"
              fetchPriority="high"
            />
            {/* Soft bottom vignette so the headline at the lower edge is crisp */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#240B0F]/88 via-[#4E1D23]/45 to-transparent" />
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
                  className="rounded-full border border-[#722F37]/25 bg-[#FAF5EA]/90 px-4 py-2 text-xs font-semibold text-[#722F37] shadow-xs backdrop-blur-md transition-all hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#FAF5EA]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Top-Center Smooth S-Curve Trapezoid Notch */}
            <div className="pointer-events-auto absolute left-1/2 top-0 -translate-x-1/2">
              <div className="relative flex h-[62px] w-[260px] sm:h-[68px] sm:w-[300px] items-center justify-center">
                <svg
                  viewBox="0 0 300 68"
                  className="pointer-events-none absolute inset-0 h-full w-full text-[#EFDFBB] drop-shadow-xs"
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
            <div className="ml-auto flex items-center gap-2">
              <a
                href="#tim-asisten"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("tim-asisten");
                }}
                className="hidden sm:inline-flex items-center rounded-full border border-[#722F37]/25 bg-[#FAF5EA]/90 px-4 py-2 text-xs font-semibold text-[#722F37] shadow-xs backdrop-blur-md transition-all hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#FAF5EA]"
              >
                Tim Asisten
              </a>

              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("kontak");
                }}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#722F37] bg-[#722F37] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[#FAF5EA] shadow-md transition-colors hover:bg-[#582229]"
              >
                <span>Hubungi Lab</span>
                <span className="flex size-7 items-center justify-center rounded-full bg-[#EFDFBB] text-[#722F37] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.4} />
                </span>
              </a>
            </div>
          </div>

          {/* =============================================================
              LOWER FOREGROUND HEADLINE
             ============================================================= */}
          <div className="relative z-10 mx-auto mt-auto flex max-w-4xl flex-col items-center px-6 pb-7 sm:pb-9 text-center">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.035em] text-[#FAF5EA] leading-[1.04] drop-shadow-md">
              Laboratory of
              <br />
              System Enterprise
              <span className="text-[#EFDFBB]">.</span>
            </h1>

            <p className="mt-2.5 max-w-lg text-xs sm:text-sm md:text-base font-medium leading-relaxed text-[#FAF5EA]/90 drop-shadow-sm">
              Pusat riset arsitektur korporat, ERP terintegrasi, dan process mining
              Jurusan Sistem Informasi Universitas Andalas.
            </p>
          </div>
        </div>
      </div>
    </TigerTearReveal>
  );
}

export default HeroSection;
