"use client";

import * as React from "react";
import { PhotoDeck } from "@/components/ui/photo-deck";
import { LseSectionWatermark } from "@/components/ui/lse-logo-shadow";
import { useLandingConfig } from "@/components/LandingProvider";

export default function DivisionsSection() {
  const { divisions } = useLandingConfig();

  return (
    <section className="relative flex min-h-[100svh] sm:min-h-[100dvh] flex-col justify-center overflow-hidden bg-[#FAF5EA] py-9 sm:py-8">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#722F37_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.06]"
        aria-hidden="true"
      />
      <LseSectionWatermark tone="light" variant="tl-br" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mt-0 sm:-mt-7 mb-4 sm:mb-9 text-center">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
            {divisions.eyebrow}
          </p>
          <h2 className="text-[1.9rem] font-normal leading-[1.08] tracking-[0.01em] text-[#722F37] sm:text-[3rem] lg:text-[3.4rem]">
            {divisions.heading}
          </h2>
        </div>

        <PhotoDeck
          photos={divisions.items}
          heading=""
          ariaLabel={divisions.heading}
        />
      </div>
    </section>
  );
}
