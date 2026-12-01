"use client";

import * as React from "react";
import TigerTearReveal from "@/components/ui/tiger-tear-reveal";
import LabJacketStage from "@/components/ui/lab-jacket-stage";
import { ArrowUpRight } from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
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
      {/* Full-Screen Hero Canvas (Edge-to-Edge) */}
      <div className="h-[100dvh] w-full bg-[#1A080B]">
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1A080B]">
          {/* =============================================================
              STUDIO BACKDROP: Deep Wine Vignette + Radial Glow + Technical Grid
             ============================================================= */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 68% 66% at 50% 52%, rgba(114,47,55,0.44) 0%, rgba(44,14,19,0.74) 48%, #160609 100%)",
              }}
            />
            <div
              className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[95px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(239,223,187,0.5) 0%, rgba(168,125,92,0.18) 55%, transparent 78%)",
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #EFDFBB 1px, transparent 1px), linear-gradient(to bottom, #EFDFBB 1px, transparent 1px)",
                backgroundSize: "56px 56px",
                maskImage:
                  "radial-gradient(ellipse 80% 75% at 50% 52%, black 25%, transparent 80%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 80% 75% at 50% 52%, black 25%, transparent 80%)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/65" />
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
              CENTER STAGE: INTERACTIVE 3D LAB JACKET + ATTRIBUTE ARROWS
             ============================================================= */}
          <main className="relative z-10 flex min-h-0 w-full flex-1 flex-col items-center justify-between pt-1 pb-2.5 sm:pt-2 sm:pb-4">
            {/* Compact Hero Title Strip */}
            <header className="relative z-20 flex flex-col items-center px-4 text-center">
              <span className="font-mono text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.26em] text-[#EFDFBB]/70">
                Identitas Resmi Asisten · Seragam Dinas Laboratorium
              </span>
              <h1 className="mt-0.5 text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight text-[#FAF5EA]">
                Jaket <span className="text-[#EFDFBB]">Laboratory of System Enterprise</span>
              </h1>
            </header>

            {/* Interactive 3D Rotatable Jacket & Projected Callout Arrows */}
            <LabJacketStage />
          </main>
        </div>
      </div>
    </TigerTearReveal>
  );
}

export default HeroSection;
