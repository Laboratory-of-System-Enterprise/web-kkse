"use client";

import * as React from "react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

export function HeroSection({ onExploreClick, onRecruitmentClick }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-between bg-[#EFDFBB] px-4 pb-12 pt-28 sm:px-8 sm:pb-14 sm:pt-32 border-b border-[#722F37]/15">
      {/* Top spacer to balance vertical centering */}
      <div className="hidden sm:block" aria-hidden="true" />

      {/* Centerpiece: Giant Condensed Photo-Knockout Typography (VOICES / UNITED style) */}
      <div className="mx-auto flex w-full max-w-[1040px] flex-col items-center justify-center my-auto">
        <h1 className="sr-only">Laboratory of System Enterprise</h1>

        <svg
          viewBox="0 0 1000 610"
          className="w-full h-auto max-h-[64vh] select-none overflow-visible"
          role="img"
          aria-label="Laboratory of System Enterprise"
        >
          <defs>
            <clipPath id="lse-knockout-clip" clipPathUnits="userSpaceOnUse">
              {/* Row 1: LABORATORY OF */}
              <text
                x="500"
                y="288"
                textAnchor="middle"
                textLength="960"
                lengthAdjust="spacingAndGlyphs"
                fontFamily="'Anton', Impact, 'Arial Black', sans-serif"
                fontSize="318"
                fontWeight="900"
                letterSpacing="2"
              >
                LABORATORY OF
              </text>

              {/* Row 2: SYSTEM ENTERPRISE */}
              <text
                x="500"
                y="596"
                textAnchor="middle"
                textLength="960"
                lengthAdjust="spacingAndGlyphs"
                fontFamily="'Anton', Impact, 'Arial Black', sans-serif"
                fontSize="318"
                fontWeight="900"
                letterSpacing="1"
              >
                SYSTEM ENTERPRISE
              </text>
            </clipPath>
          </defs>

          {/* Continuous Photographic Fill Clipped Inside the Two Stacked Text Rows */}
          <g clipPath="url(#lse-knockout-clip)">
            {/* Base Deep Wine fallback */}
            <rect x="0" y="0" width="1000" height="610" fill="#722F37" />

            {/* Continuous High-Res Group/Laboratory Portrait Spanning Both Lines */}
            <image
              href="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85"
              x="0"
              y="0"
              width="1000"
              height="610"
              preserveAspectRatio="xMidYMid slice"
            />

            {/* Subtle warm editorial tint so the photo harmonizes with Dutch White & Wine */}
            <rect
              x="0"
              y="0"
              width="1000"
              height="610"
              fill="#722F37"
              fillOpacity="0.18"
              style={{ mixBlendMode: "multiply" }}
            />
          </g>
        </svg>
      </div>

      {/* Bottom Paired Pill CTA Buttons (matches DONATE + TELL MY STORY pills) */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-1.5">
        <a
          href="#tentang-lab"
          onClick={(e) => {
            e.preventDefault();
            if (onExploreClick) onExploreClick();
            else scrollTo("tentang-lab");
          }}
          className="inline-flex w-52 sm:w-60 items-center justify-center rounded-full bg-[#722F37] py-4 sm:py-[18px] text-[11px] font-bold uppercase tracking-[0.1em] text-[#FAF5EA] transition-all hover:bg-[#582229] active:scale-[0.98]"
        >
          Jelajahi Lab
        </a>

        <a
          href="#kegiatan-lab"
          onClick={(e) => {
            e.preventDefault();
            if (onRecruitmentClick) onRecruitmentClick();
            else scrollTo("kegiatan-lab");
          }}
          className="inline-flex w-52 sm:w-60 items-center justify-center rounded-full border border-[#722F37] bg-transparent py-4 sm:py-[18px] text-[11px] font-bold uppercase tracking-[0.1em] text-[#722F37] transition-all hover:bg-[#722F37] hover:text-[#FAF5EA] active:scale-[0.98]"
        >
          Kegiatan Kami
        </a>
      </div>
    </section>
  );
}

export default HeroSection;
