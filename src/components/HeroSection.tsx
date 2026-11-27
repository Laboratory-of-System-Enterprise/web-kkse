"use client";

import * as React from "react";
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
      "Menyelaraskan strategi bisnis dengan kapabilitas teknologi informasi melalui kerangka kerja enterprise bertaraf global.",
    metrics: [
      { label: "Framework", val: "TOGAF" },
      { label: "Cakupan", val: "BDAT" },
      { label: "Output", val: "Blueprint" },
    ],
  },
  {
    key: "erp",
    tab: "ERP",
    title: "Enterprise Resource Planning",
    code: "SAP S/4HANA · Odoo",
    description:
      "Konfigurasi alur transaksi end-to-end terintegrasi pada modul Finance, Procurement, Sales, dan Supply Chain.",
    metrics: [
      { label: "Partner", val: "SAP UA" },
      { label: "Integrasi", val: "Realtime" },
      { label: "Praktikum", val: "Modul ERP" },
    ],
  },
  {
    key: "pm",
    tab: "Process Mining",
    title: "Process Mining & BPMN",
    code: "Celonis · Camunda",
    description:
      "Rekonstruksi proses faktual dari event log, deteksi bottleneck otomatis, dan otomatisasi alur kerja.",
    metrics: [
      { label: "Platform", val: "Celonis" },
      { label: "Standar", val: "BPMN 2.0" },
      { label: "Metode", val: "Conformance" },
    ],
  },
];

export function HeroSection({ onExploreClick, onRecruitmentClick }: HeroSectionProps) {
  const [active, setActive] = React.useState(0);
  const p = pillars[active];

  return (
    <section className="relative w-full bg-[#EFDFBB] pb-24 pt-36 lg:pt-44">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20">
        {/* Left */}
        <div className="flex flex-col items-start">
          <span className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
            Jurusan Sistem Informasi · Room B.304
          </span>

          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-[#722F37] lg:text-6xl">
            Laboratory of
            <br />
            System Enterprise
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-[#722F37]/75">
            Pusat riset arsitektur korporat, ERP, dan process mining Universitas Andalas untuk melahirkan talenta
            enterprise siap industri.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#tentang-lab"
              onClick={(e) => {
                e.preventDefault();
                onExploreClick?.();
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#722F37] px-5 py-3 text-sm font-semibold text-[#EFDFBB] transition-colors hover:bg-[#582229]"
            >
              Jelajahi Profil Lab
              <ArrowDown className="size-4" />
            </a>
            <a
              href="#recruitment"
              onClick={(e) => {
                e.preventDefault();
                onRecruitmentClick?.();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#722F37]/30 px-5 py-3 text-sm font-semibold text-[#722F37] transition-colors hover:border-[#722F37] hover:bg-[#722F37]/5"
            >
              Open Recruitment Aslab
              <ChevronRight className="size-4" />
            </a>
          </div>

          <dl className="mt-14 grid w-full max-w-md grid-cols-3 gap-6 border-t border-[#722F37]/15 pt-8">
            {[
              ["4", "Cluster Riset"],
              ["15+", "Partner Korporat"],
              ["500+", "Jaringan Alumni"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="text-3xl font-extrabold tracking-tight text-[#722F37]">{n}</dt>
                <dd className="mt-1 text-xs text-[#722F37]/60">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right */}
        <div className="w-full max-w-md justify-self-center rounded-2xl border border-[#722F37]/15 bg-[#FAF5EA] p-7 lg:justify-self-end">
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

          <div className="mt-7">
            <h2 className="text-xl font-bold tracking-tight text-[#722F37]">{p.title}</h2>
            <p className="mt-1 text-xs font-medium text-[#722F37]/55">{p.code}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#722F37]/75">{p.description}</p>
          </div>

          <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-[#722F37]/15 pt-6">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#722F37]/50">{m.label}</dt>
                <dd className="mt-1 text-sm font-semibold text-[#722F37]">{m.val}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
