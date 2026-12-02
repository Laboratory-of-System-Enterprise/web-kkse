"use client";

import * as React from "react";
import { Tabs, TabList, Tab, TabPanel } from "@/components/ui/sketch-tabs";
import { LseLogoShadow } from "@/components/ui/lse-logo-shadow";

const VISION_QUOTE =
  "Menjadi pusat riset dan pengembangan talenta sistem enterprise yang bereputasi unggul dalam penguasaan Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis secara terintegrasi pada tahun 2030.";

const MISSION_ITEMS = [
  {
    code: "01",
    text: "Menyelenggarakan asistensi praktikum komprehensif berstandar industri pada bidang Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis.",
  },
  {
    code: "02",
    text: "Mendorong riset terapan kolaboratif antara sivitas akademika dengan industri nasional dan institusi pemerintahan.",
  },
  {
    code: "03",
    text: "Mencetak asisten laboratorium dan lulusan yang kompeten dalam implementasi sistem ERP serta pemodelan dan rekayasa proses bisnis.",
  },
] as const;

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
  return (
    <section className="min-h-[100dvh] flex flex-col pt-8 sm:pt-11 pb-6 sm:pb-8 bg-[#FAF5EA] relative overflow-hidden">
      {/* Subtle monochrome LSE emblem watermarks echoing the lanyard card styling */}
      <LseLogoShadow className="absolute -right-20 -top-16 w-[300px] sm:w-[420px] -rotate-[12deg] text-[#D8C398]/25" />
      <LseLogoShadow className="absolute -left-24 -bottom-20 w-[240px] sm:w-[340px] rotate-[16deg] text-[#D8C398]/20" />

      <div className="flex-1 flex flex-col max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Compact Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
            Profil Laboratorium &amp; Filosofi
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-[#722F37] tracking-tight mb-2.5 leading-tight text-balance">
            Pusat Keunggulan Rekayasa Sistem Enterprise
          </h2>
          <p className="text-xs sm:text-[13.5px] text-[#722F37]/75 leading-relaxed text-pretty max-w-2xl mx-auto">
            Laboratory of System Enterprise (LSE) merupakan laboratorium riset dan pengajaran di Jurusan Sistem Informasi, FTI Universitas Andalas yang berfokus pada bidang Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis.
          </p>
        </div>

        {/* Sketch Underline Tabs + Stadium Capsule Quote Panel */}
        <div className="my-auto w-full">
        <Tabs defaultValue="visi" seed={2026} roughness={1.15} bowing={1.8}>
          <div className="flex justify-center mb-3.5">
            <TabList aria-label="Visi dan Misi Laboratorium" className="justify-center">
              {TABS.map((tab) => (
                <Tab key={tab.id} value={tab.id} className="text-sm sm:text-[15px]">
                  {tab.label}
                </Tab>
              ))}
            </TabList>
          </div>

          {/* Main Stadium / Capsule Quote Container */}
          <div className="relative rounded-[2.5rem] sm:rounded-full bg-[#EFE0C1]/75 px-7 sm:px-16 md:px-24 py-9 sm:py-11 min-h-[210px] sm:min-h-[225px] flex items-center justify-center overflow-hidden">
            <QuoteWatermark />

            <TabPanel
              value="visi"
              style={{ paddingTop: 0 }}
              className="relative z-10 max-w-2xl mx-auto text-center"
            >
              <blockquote className="text-base sm:text-xl md:text-[21px] italic font-normal leading-relaxed text-[#722F37] text-pretty">
                &ldquo;{VISION_QUOTE}&rdquo;
              </blockquote>
            </TabPanel>

            <TabPanel
              value="misi"
              style={{ paddingTop: 0 }}
              className="relative z-10 w-full max-w-4xl mx-auto"
            >
              <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 md:divide-x md:divide-[#722F37]/12">
                {MISSION_ITEMS.map((item) => (
                  <li
                    key={item.code}
                    className="flex flex-col items-center text-center md:px-6 first:md:pl-0 last:md:pr-0"
                  >
                    <span className="font-mono text-[10px] font-semibold tracking-widest text-[#722F37]/45 mb-1.5 tabular-nums">
                      {item.code}
                    </span>
                    <p className="font-hand text-xs sm:text-[13.5px] italic font-normal leading-relaxed text-[#722F37] text-pretty">
                      &ldquo;{item.text}&rdquo;
                    </p>
                  </li>
                ))}
              </ol>
            </TabPanel>
          </div>
        </Tabs>
        </div>
      </div>
    </section>
  );
}
