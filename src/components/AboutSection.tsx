"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type AboutTab = "visi" | "misi";

const VISION_QUOTE =
  "Menjadi pusat riset dan inkubasi talenta arsitektur sistem enterprise yang bereputasi internasional, unggul dalam integrasi rantai proses bisnis digital, tata kelola teknologi enterprise, dan kecerdasan analitik proses transaksional skala besar pada tahun 2030.";

const MISSION_ITEMS = [
  {
    code: "01",
    text: "Menyelenggarakan asistensi praktikum komprehensif berstandar industri dengan teknologi ERP, TOGAF, dan Process Mining.",
  },
  {
    code: "02",
    text: "Mendorong riset terapan kolaboratif antara sivitas akademika dengan industri nasional dan institusi pemerintahan.",
  },
  {
    code: "03",
    text: "Mencetak asisten laboratorium dan lulusan yang memiliki sertifikasi profesional di bidang Enterprise Architecture dan ERP.",
  },
] as const;

const TABS: { id: AboutTab; label: string }[] = [
  { id: "visi", label: "Visi Laboratorium" },
  { id: "misi", label: "Misi Laboratorium" },
];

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
  const [activeTab, setActiveTab] = React.useState<AboutTab>("visi");
  const tabRefs = React.useRef<Record<AboutTab, HTMLButtonElement | null>>({
    visi: null,
    misi: null,
  });

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (currentIndex + 1) % TABS.length;
    else if (e.key === "ArrowLeft") nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = TABS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      const target = TABS[nextIndex].id;
      setActiveTab(target);
      tabRefs.current[target]?.focus();
    }
  };

  return (
    <section className="min-h-[100dvh] flex flex-col justify-center py-7 sm:py-10 bg-[#FAF5EA] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Compact Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE1C3]/65 border border-[#722F37]/15 text-[11px] font-semibold text-[#722F37] tracking-wide mb-2">
            <Sparkles className="size-3 text-[#722F37]" aria-hidden="true" />
            PROFIL LABORATORIUM &amp; FILOSOFI
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-black text-[#722F37] tracking-tight mb-2 leading-tight text-balance">
            Pusat Keunggulan Rekayasa Sistem Enterprise
          </h2>
          <p className="text-xs sm:text-[13.5px] text-[#722F37]/75 leading-relaxed text-pretty">
            Laboratory of System Enterprise (LSE) merupakan laboratorium riset dan pengajaran di Jurusan Sistem Informasi, FTI Universitas Andalas pada bidang Arsitektur Enterprise, ERP Tingkat Lanjut, dan Mining Proses Bisnis.
          </p>
        </div>

        {/* Minimalist Pill Switcher (Visi / Misi) */}
        <div className="flex justify-center mb-4">
          <div
            role="tablist"
            aria-label="Visi dan Misi Laboratorium"
            className="inline-flex items-center p-1 rounded-full bg-[#EFE1C3]/75 border border-[#722F37]/10"
          >
            {TABS.map((tab, idx) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`about-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`about-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    "px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-colors duration-200 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#722F37]/40",
                    selected
                      ? "bg-[#722F37] text-[#FAF5EA] shadow-sm"
                      : "text-[#722F37]/70 hover:text-[#722F37]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Stadium / Capsule Quote Container */}
        <div className="relative rounded-[2.5rem] sm:rounded-full bg-[#EFE0C1]/75 px-7 sm:px-16 md:px-24 py-9 sm:py-11 min-h-[210px] sm:min-h-[225px] flex items-center justify-center overflow-hidden">
          <QuoteWatermark />

          {activeTab === "visi" ? (
            <div
              role="tabpanel"
              id="about-panel-visi"
              aria-labelledby="about-tab-visi"
              tabIndex={0}
              className="relative z-10 max-w-2xl mx-auto text-center focus-visible:outline-none"
            >
              <blockquote className="text-base sm:text-xl md:text-[21px] italic font-normal leading-relaxed text-[#722F37] text-pretty">
                &ldquo;{VISION_QUOTE}&rdquo;
              </blockquote>
            </div>
          ) : (
            <div
              role="tabpanel"
              id="about-panel-misi"
              aria-labelledby="about-tab-misi"
              tabIndex={0}
              className="relative z-10 w-full max-w-4xl mx-auto focus-visible:outline-none"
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
                    <p className="text-xs sm:text-[13px] italic font-normal leading-relaxed text-[#722F37] text-pretty">
                      &ldquo;{item.text}&rdquo;
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Compact Harmonized Filosofi Identitas Resmi Capsule */}
        <div className="mt-5 sm:mt-6 max-w-4xl mx-auto rounded-2xl md:rounded-full bg-[#F6ECDA] border border-[#722F37]/12 px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <div className="size-10 rounded-full bg-[#FAF5EA] border border-[#722F37]/15 flex items-center justify-center shrink-0 p-1.5">
            <img
              src="/images/lse-logo.png"
              alt="Logo Resmi Laboratory of System Enterprise"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1 text-center sm:text-left min-w-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-0.5 mb-0.5">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#722F37]/65">
                Filosofi Identitas Resmi
              </span>
              <span className="hidden sm:inline text-[#722F37]/30" aria-hidden="true">
                ·
              </span>
              <h3 className="text-xs sm:text-[13px] font-bold text-[#722F37]">
                Integritas &amp; Kolaborasi
              </h3>
            </div>
            <p className="text-[11px] sm:text-xs text-[#722F37]/75 leading-relaxed text-pretty">
              <strong className="font-semibold text-[#722F37]">Deep Wine (#722F37)</strong> melambangkan keteguhan analisis &amp; profesionalisme enterprise;{" "}
              <strong className="font-semibold text-[#722F37]">Dutch White (#EFDFBB)</strong> merefleksikan kolaborasi akademik &amp; arsitektur bersih.
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="size-4 rounded-full bg-[#722F37] ring-1 ring-[#722F37]/20" title="Deep Wine #722F37" />
            <span className="size-4 rounded-full bg-[#EFDFBB] ring-1 ring-[#722F37]/20" title="Dutch White #EFDFBB" />
          </div>
        </div>
      </div>
    </section>
  );
}
