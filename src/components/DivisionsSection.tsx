"use client";

import * as React from "react";
import { PhotoDeck } from "@/components/ui/photo-deck";
import { useLandingConfig } from "@/components/LandingProvider";

export default function DivisionsSection() {
  const { divisions } = useLandingConfig();

  return (
    <section className="relative overflow-hidden bg-transparent py-7 sm:py-10">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mt-0 mb-4 sm:mb-6 text-center">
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
