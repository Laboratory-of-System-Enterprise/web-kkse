"use client";

import * as React from "react";
import TigerTearReveal from "@/components/ui/tiger-tear-reveal";
import { ArrowDown, ChevronRight } from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

const pillars = [
  {
    key: "ea",
    tab: "Architecture",
    title: "Enterprise Architecture",
    code: "TOGAF 10 · ArchiMate 3.2",
    description:
      "Menyelaraskan strategi bisnis korporat dengan kapabilitas teknologi informasi melalui kerangka kerja enterprise bertaraf global.",
    metrics: [
      { label: "Framework", val: "TOGAF 10" },
      { label: "Cakupan", val: "B · D · A · T" },
      { label: "Output", val: "Blueprint" },
    ],
  },
  {
    key: "erp",
    tab: "ERP & SCM",
    title: "Enterprise Resource Planning",
    code: "SAP S/4HANA · Odoo Enterprise",
    description:
      "Konfigurasi alur transaksi end-to-end terintegrasi pada modul Finance, Procurement, Sales, dan Supply Chain Management.",
    metrics: [
      { label: "Partner", val: "SAP Alliances" },
      { label: "Integrasi", val: "Realtime" },
      { label: "Praktikum", val: "Modul ERP" },
    ],
  },
  {
    key: "pm",
    tab: "Process Mining",
    title: "Process Mining & BPMN",
    code: "Celonis · Camunda 8",
    description:
      "Rekonstruksi proses faktual dari event log sistem korporat, deteksi bottleneck otomatis, dan otomatisasi alur kerja.",
    metrics: [
      { label: "Platform", val: "Celonis EMS" },
      { label: "Standar", val: "BPMN 2.0" },
      { label: "Metode", val: "Conformance" },
    ],
  },
];

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const [active, setActive] = React.useState(0);
  const p = pillars[active];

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
      scrollDistance="135svh"
      hint={false}
    >
      {/* =================================================================
          REVEALED SECTION 1 (UNCOVERED AS THE POSTER TEARS IN TWO)
          Clean Dutch White layout with Navbar at top
         ================================================================= */}
      <div className="flex h-full w-full flex-col justify-center bg-[#EFDFBB] border-b border-[#722F37]/15 pt-16">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#722F37]/20 bg-[#FAF5EA]/80 px-4 py-1.5 shadow-xs">
              <img
                src="/images/lse-logo.png"
                alt="Logo LSE"
                className="size-5 object-contain"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#722F37]/80">
                Jurusan Sistem Informasi · Universitas Andalas · Room B.304
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tight text-[#722F37]">
              Laboratory of
              <br />
              System Enterprise
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[#722F37]/75">
              Pusat riset arsitektur korporat, ERP terintegrasi, dan process mining Universitas Andalas untuk
              melahirkan talenta enterprise siap industri.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#tentang-lab"
                onClick={(e) => {
                  e.preventDefault();
                  if (onExploreClick) onExploreClick();
                  else scrollTo("tentang-lab");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#722F37] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF5EA] transition-colors hover:bg-[#582229]"
              >
                Jelajahi Profil Lab
                <ArrowDown className="size-4" />
              </a>
              <a
                href="#kegiatan-lab"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("kegiatan-lab");
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#722F37]/35 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#722F37] transition-colors hover:border-[#722F37] hover:bg-[#722F37]/5"
              >
                Kegiatan Lab
                <ChevronRight className="size-4" />
              </a>
            </div>

            <dl className="mt-10 grid w-full max-w-md grid-cols-3 gap-6 border-t border-[#722F37]/15 pt-6">
              {[
                ["4", "Klaster Riset"],
                ["15+", "Partner Korporat"],
                ["500+", "Jaringan Alumni"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#722F37]">{n}</dt>
                  <dd className="mt-1 text-xs text-[#722F37]/65">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Clean Interactive Pillar Card */}
          <div className="hidden sm:block w-full max-w-md justify-self-center rounded-2xl border border-[#722F37]/15 bg-[#FAF5EA] p-7 shadow-sm lg:justify-self-end">
            <div className="flex gap-1 rounded-lg bg-[#EFDFBB]/70 p-1">
              {pillars.map((x, i) => (
                <button
                  key={x.key}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`flex-1 whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                    i === active ? "bg-[#722F37] text-[#EFDFBB]" : "text-[#722F37]/70 hover:text-[#722F37]"
                  }`}
                >
                  {x.tab}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-bold tracking-tight text-[#722F37]">{p.title}</h2>
              <p className="mt-1 text-xs font-medium text-[#722F37]/55">{p.code}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#722F37]/75">{p.description}</p>
            </div>

            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-[#722F37]/15 pt-5">
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#722F37]/50">{m.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#722F37]">{m.val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </TigerTearReveal>
  );
}

export default HeroSection;
