"use client";

import * as React from "react";
import { Tabs, TabList, Tab, TabPanel } from "@/components/ui/sketch-tabs";
import { LseSectionWatermark } from "@/components/ui/lse-logo-shadow";
import { useLandingConfig } from "@/components/LandingProvider";

const TABS = [
  { id: "visi", label: "Visi Laboratorium" },
  { id: "misi", label: "Misi Laboratorium" },
] as const;

/** Faint centered double closing-quote watermark behind the capsule statement. */
function QuoteWatermark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 124 86"
      className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[112px] sm:w-[138px] h-auto text-[#722F37]/[0.09]"
      fill="currentColor"
    >
      <g>
        <circle cx="30" cy="25" r="21" />
        <path d="M51 25C51 49 45 67 36 82H13C21 67 25 55 25 44L51 25Z" />
      </g>
      <g transform="translate(64 0)">
        <circle cx="30" cy="25" r="21" />
        <path d="M51 25C51 49 45 67 36 82H13C21 67 25 55 25 44L51 25Z" />
      </g>
    </svg>
  );
}

export default function AboutSection() {
  const { about } = useLandingConfig();
  return (
    <section className="min-h-[100svh] sm:min-h-[100dvh] flex flex-col justify-center py-9 sm:py-10 bg-[#FAF5EA] relative overflow-hidden">
      {/* Subtle monochrome LSE emblem watermarks echoing the lanyard card styling */}
      <LseSectionWatermark tone="light" variant="tr-bl" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Compact Section Header */}
        <div className="text-center max-w-3xl mx-auto mt-0 sm:-mt-8 mb-5 sm:mb-10">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
            {about.eyebrow}
          </p>
          <h2 className="text-[1.95rem] sm:text-[3rem] lg:text-[3.5rem] font-normal text-[#722F37] tracking-[0.01em] mb-2 sm:mb-2.5 leading-[1.08] text-balance">
            {about.title}
          </h2>
          <p className="text-xs sm:text-[13.5px] text-[#722F37]/75 leading-relaxed text-pretty max-w-2xl mx-auto">
            {about.subtitle}
          </p>
        </div>

        {/* Sketch Underline Tabs + Stadium Capsule Quote Panel */}
        <Tabs defaultValue="visi" seed={2026} roughness={1.15} bowing={1.8}>
          <div className="flex justify-center mb-3.5">
            <TabList aria-label="Visi dan Misi Laboratorium" className="justify-center">
              {TABS.map((tab) => (
                <Tab key={tab.id} value={tab.id} className="text-[14px] sm:text-[17px] tracking-[0.015em]">
                  {tab.label}
                </Tab>
              ))}
            </TabList>
          </div>

          {/* Main Stadium / Capsule Quote Container */}
          <div className="relative rounded-3xl sm:rounded-full bg-[#EFE0C1]/75 px-5 sm:px-16 md:px-24 py-6 sm:py-11 min-h-[170px] sm:min-h-[225px] flex items-center justify-center overflow-hidden">
            <QuoteWatermark />

            <TabPanel
              value="visi"
              style={{ paddingTop: 0 }}
              className="relative z-10 max-w-2xl mx-auto text-center"
            >
              <blockquote className="text-[17px] sm:text-2xl md:text-[25px] italic font-normal leading-relaxed tracking-[0.01em] text-[#722F37] text-pretty">
                &ldquo;{about.visionQuote}&rdquo;
              </blockquote>
            </TabPanel>

            <TabPanel
              value="misi"
              style={{ paddingTop: 0 }}
              className="relative z-10 w-full max-w-4xl mx-auto"
            >
              <ol className="grid grid-cols-1 gap-4 divide-y divide-[#722F37]/12 md:grid-cols-3 md:gap-0 md:divide-y-0 md:divide-x md:divide-[#722F37]/12">
                {about.missions.map((item) => (
                  <li
                    key={item.code}
                    className="flex flex-col items-center text-center pt-4 first:pt-0 md:px-6 md:pt-0 first:md:pl-0 last:md:pr-0"
                  >
                    <span className="font-mono text-[10px] font-semibold tracking-widest text-[#722F37]/45 mb-1.5 tabular-nums">
                      {item.code}
                    </span>
                    <p className="font-hand text-[13.5px] sm:text-[15.5px] italic font-normal leading-relaxed tracking-[0.01em] text-[#722F37] text-pretty">
                      &ldquo;{item.text}&rdquo;
                    </p>
                  </li>
                ))}
              </ol>
            </TabPanel>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
