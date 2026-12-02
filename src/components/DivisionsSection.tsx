"use client";

import * as React from "react";
import {
  Building2,
  Crown,
  FileText,
  FlaskConical,
  Handshake,
  Sparkles,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LseLogoShadow } from "@/components/ui/lse-logo-shadow";

interface LeadershipRole {
  id: string;
  code: string;
  title: string;
  icon: React.ElementType;
  description: string;
  holder?: string;
  memberCode?: string;
  featured?: boolean;
  orderClass: string;
}

interface LabDivision {
  id: string;
  code: string;
  shortName: string;
  fullName: string;
  icon: React.ElementType;
  description: string;
  pillars: readonly string[];
}

const LEADERSHIP_ROLES: readonly LeadershipRole[] = [
  {
    id: "sekretaris",
    code: "BPH · 02",
    title: "Sekretaris",
    icon: FileText,
    description:
      "Mengelola tata persuratan resmi, notulensi rapat koordinasi, jadwal asistensi, dan pengarsipan dokumen laboratorium.",
    orderClass: "order-2 md:order-1",
  },
  {
    id: "koordinator-asisten",
    code: "BPH · 01",
    title: "Koordinator Asisten",
    icon: Crown,
    holder: "Rafi Yandra Maulana Fauzi",
    memberCode: "DSI.SE.11.14",
    featured: true,
    description:
      "Memimpin koordinasi lintas divisi, menjaga standar mutu riset & praktikum, serta menyelaraskan agenda korps asisten.",
    orderClass: "order-1 md:order-2",
  },
  {
    id: "bendahara",
    code: "BPH · 03",
    title: "Bendahara",
    icon: Wallet,
    description:
      "Mengatur perencanaan anggaran program kerja, pencatatan arus kas, serta pelaporan keuangan laboratorium secara transparan.",
    orderClass: "order-3 md:order-3",
  },
];

const LAB_DIVISIONS: readonly LabDivision[] = [
  {
    id: "rtk",
    code: "DIVISI 01",
    shortName: "RTK",
    fullName: "Rumah Tangga dan Kesekretariatan",
    icon: Building2,
    description:
      "Menjaga kesiapan fasilitas ruang, inventaris aset dan perangkat asistensi, logistik praktikum, serta layanan kesekretariatan.",
    pillars: ["Inventaris Aset", "Tata Ruang Lab", "Kesekretariatan"],
  },
  {
    id: "litbang",
    code: "DIVISI 02",
    shortName: "Litbang",
    fullName: "Penelitian dan Pengembangan",
    icon: FlaskConical,
    description:
      "Mengembangkan kajian keilmuan sistem enterprise, pembaruan kurikulum modul ERP/TOGAF/BPMN, serta peningkatan riset asisten.",
    pillars: ["Riset Terapan", "Kurikulum Modul", "Inovasi Asisten"],
  },
  {
    id: "pengpel",
    code: "DIVISI 03",
    shortName: "Pengpel",
    fullName: "Pengabdian dan Pengembangan",
    icon: Handshake,
    description:
      "Menyelenggarakan workshop edukasi terbuka, program pengabdian masyarakat berbasis teknologi informasi, serta penguatan kemitraan.",
    pillars: ["Pengabdian", "Workshop Terbuka", "Kemitraan"],
  },
];

export default function DivisionsSection() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-[#FAF5EA] py-6 sm:py-8">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#722F37_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.06]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Section Header */}
        <div className="mx-auto mb-4 max-w-2xl text-center sm:mb-5">
          <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#722F37]/20 bg-[#EFDFBB]/70 px-3 py-0.5 text-[10.5px] font-semibold tracking-wide text-[#722F37]">
            <Sparkles className="size-3 text-[#722F37]" aria-hidden="true" />
            STRUKTUR ORGANISASI &amp; DIVISI
          </div>
          <h2 className="text-balance text-2xl font-black tracking-tight text-[#722F37] sm:text-3xl lg:text-[2.1rem]">
            Tata Kelola &amp; Divisi Laboratorium
          </h2>
          <p className="mt-1 text-pretty text-xs leading-relaxed text-[#722F37]/75 sm:text-[13px]">
            Sinergi pengurus inti dan tiga divisi operasional dalam mengelola riset, praktikum, serta ekosistem Laboratory of System Enterprise.
          </p>
        </div>

        {/* Row 1: Pengurus Inti (Sekretaris - Koordinator Asisten - Bendahara) */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
          {LEADERSHIP_ROLES.map((role) => {
            const Icon = role.icon;
            const isFeatured = Boolean(role.featured);

            return (
              <article
                key={role.id}
                className={cn(
                  "relative overflow-hidden rounded-2xl border p-4 transition-colors duration-200",
                  role.orderClass,
                  isFeatured
                    ? "border-[#722F37] bg-[#722F37] text-[#FAF5EA] shadow-md"
                    : "border-[#722F37]/15 bg-[#FFFDF9] text-[#722F37] hover:border-[#722F37]/35",
                )}
              >
                {isFeatured && (
                  <LseLogoShadow className="absolute -bottom-6 -right-5 w-28 -rotate-12 text-[#EFDFBB]/[0.11]" />
                )}

                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-xl border",
                        isFeatured
                          ? "border-[#EFDFBB]/25 bg-[#EFDFBB]/15 text-[#EFDFBB]"
                          : "border-[#722F37]/15 bg-[#EFDFBB]/55 text-[#722F37]",
                      )}
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span
                        className={cn(
                          "block font-mono text-[9.5px] font-semibold uppercase tracking-wider",
                          isFeatured ? "text-[#D8C398]" : "text-[#722F37]/60",
                        )}
                      >
                        {role.code}
                      </span>
                      <h3 className="truncate text-sm font-bold leading-tight sm:text-[15px]">
                        {role.title}
                      </h3>
                    </div>
                  </div>

                  {role.memberCode && (
                    <span className="shrink-0 rounded-full border border-[#EFDFBB]/30 bg-[#FAF5EA]/10 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-[#EFDFBB]">
                      {role.memberCode}
                    </span>
                  )}
                </div>

                {role.holder && (
                  <div className="relative z-10 mt-2 border-l-2 border-[#D8C398] pl-2.5">
                    <p className="text-xs font-bold leading-snug text-[#FAF5EA]">
                      {role.holder}
                    </p>
                  </div>
                )}

                <p
                  className={cn(
                    "relative z-10 mt-2 text-pretty text-[11.5px] leading-relaxed",
                    isFeatured ? "text-[#FAF5EA]/85" : "text-[#722F37]/75",
                  )}
                >
                  {role.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Architectural Org-Chart Connector (Desktop) */}
        <div className="relative hidden h-6 md:block" aria-hidden="true">
          <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-[#722F37]/25" />
          <span className="absolute left-[16.6667%] right-[16.6667%] top-3 h-px bg-[#722F37]/25" />
          <span className="absolute left-[16.6667%] top-3 h-3 w-px bg-[#722F37]/25" />
          <span className="absolute left-1/2 top-3 h-3 w-px -translate-x-1/2 bg-[#722F37]/25" />
          <span className="absolute right-[16.6667%] top-3 h-3 w-px bg-[#722F37]/25" />
        </div>

        {/* Row 2: 3 Lab Divisions (RTK, Litbang, Pengpel) */}
        <div className="mt-3 grid grid-cols-1 gap-3 md:mt-0 md:grid-cols-3 md:gap-4">
          {LAB_DIVISIONS.map((division) => {
            const Icon = division.icon;

            return (
              <article
                key={division.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#722F37]/15 bg-[#FFFDF9] p-4 text-[#722F37] transition-colors duration-200 hover:border-[#722F37]/40 sm:p-5"
              >
                <LseLogoShadow className="absolute -bottom-7 -right-6 w-24 -rotate-12 text-[#D8C398]/20 transition-transform duration-300 group-hover:scale-105" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#722F37] text-[#EFDFBB]">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#722F37]/60">
                          {division.code}
                        </span>
                        <h3 className="text-lg font-black leading-none tracking-tight text-[#722F37]">
                          {division.shortName}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-2 text-xs font-bold leading-snug text-[#722F37]/90">
                    {division.fullName}
                  </p>
                  <p className="mt-1.5 text-pretty text-[11.5px] leading-relaxed text-[#722F37]/75 sm:text-xs">
                    {division.description}
                  </p>
                </div>

                <ul className="relative z-10 mt-3.5 flex flex-wrap gap-1.5">
                  {division.pillars.map((pillar) => (
                    <li
                      key={pillar}
                      className="rounded-full border border-[#722F37]/15 bg-[#EFDFBB]/55 px-2.5 py-0.5 text-[10px] font-semibold text-[#722F37]/85"
                    >
                      {pillar}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
