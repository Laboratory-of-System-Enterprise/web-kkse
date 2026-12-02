"use client";

import * as React from "react";
import { Database, Workflow } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LseLogoShadow, LseSectionWatermark } from "@/components/ui/lse-logo-shadow";
import { SlideTabs } from "@/components/ui/slide-tabs";

interface PracticumCourse {
  id: "erp" | "mpb";
  code: string;
  shortLabel: string;
  name: string;
  tagline: string;
  icon: React.ElementType;
  software: string[];
  topics: string[];
}

const practicumCourses: readonly PracticumCourse[] = [
  {
    id: "erp",
    code: "PRAKTIKUM 01",
    shortLabel: "Enterprise Resource Planning (ERP)",
    name: "Enterprise Resource Planning",
    tagline:
      "Integrasi aliran data dan proses bisnis lintas fungsi melalui konfigurasi modul inti perusahaan secara real-time.",
    icon: Database,
    software: ["Odoo", "SAP S/4HANA", "PostgreSQL"],
    topics: [
      "Master Data & Struktur Organisasi",
      "Siklus Procure-to-Pay",
      "Inventori & Multi-Gudang",
      "Siklus Order-to-Cash",
      "Produksi & Akuntansi Terintegrasi",
    ],
  },
  {
    id: "mpb",
    code: "PRAKTIKUM 02",
    shortLabel: "Manajemen Proses Bisnis (MPB)",
    name: "Manajemen Proses Bisnis",
    tagline:
      "Pemodelan alur kerja, identifikasi bottleneck, dan rekayasa ulang proses bisnis berstandar notasi BPMN 2.0.",
    icon: Workflow,
    software: ["Bizagi Modeler", "Camunda 8", "Simulasi BPMN"],
    topics: [
      "Konsep & Siklus Hidup BPM",
      "Pemodelan Standar BPMN 2.0",
      "Pemetaan Proses Berjalan (As-Is)",
      "Perancangan Target (To-Be)",
      "Simulasi Efisiensi & Waktu Siklus",
    ],
  },
];

export default function PracticumModules() {
  const [activeId, setActiveId] = React.useState<"erp" | "mpb">("erp");
  const activeCourse =
    practicumCourses.find((c) => c.id === activeId) ?? practicumCourses[0];
  const ActiveIcon = activeCourse.icon;

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[#EFDFBB] py-6 sm:py-8">
      <LseSectionWatermark tone="warm" variant="tr-bl" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6">
        {/* Centered Header matching AboutSection & AssistantTeam */}
        <div className="-mt-5 sm:-mt-7 mb-5 sm:mb-6 text-center">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
            Praktikum Laboratorium
          </p>
          <h2 className="text-3xl font-black tracking-tight text-[#722F37] sm:text-4xl lg:text-[2.85rem]">
            Praktikum yang Diampu
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-xs sm:text-[13px] leading-relaxed text-[#722F37]/75">
            Dua mata praktikum utama Departemen Sistem Informasi: ERP dan Manajemen Proses Bisnis.
          </p>

          <div className="mt-4 flex justify-center">
            <SlideTabs
              value={activeId}
              onValueChange={setActiveId}
              tabs={practicumCourses.map((course) => {
                const Icon = course.icon;
                return {
                  value: course.id,
                  icon: <Icon className="h-3.5 w-3.5" />,
                  label: course.shortLabel,
                };
              })}
            />
          </div>
        </div>

        {/* Single Clean Editorial Showcase Card */}
        <div className="relative overflow-hidden rounded-[26px] border border-[#722F37]/12 bg-[#FFFDF9] p-6 sm:p-8 shadow-[0_24px_60px_-28px_rgba(48,14,19,0.22)]">
          <LseLogoShadow className="pointer-events-none absolute -bottom-10 -right-8 w-40 -rotate-[12deg] text-[#D8C398]/[0.22]" />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCourse.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-9"
            >
              {/* Left Summary Column */}
              <div className="md:col-span-5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-8 items-center justify-center rounded-xl bg-[#722F37] text-[#FAF5EA] shadow-xs">
                    <ActiveIcon className="size-4" />
                  </span>
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#722F37]/60">
                    {activeCourse.code}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-black leading-tight tracking-tight text-[#722F37] sm:text-[1.7rem]">
                  {activeCourse.name}
                </h3>

                <p className="mt-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#722F37]/80">
                  {activeCourse.tagline}
                </p>

                <div aria-hidden="true" className="my-4 h-[2px] w-10 rounded-full bg-[#722F37]/20" />

                <div className="flex flex-wrap gap-1.5">
                  {activeCourse.software.map((sw) => (
                    <span
                      key={sw}
                      className="rounded-full border border-[#722F37]/15 bg-[#EFDFBB]/45 px-3 py-1 text-[11px] font-semibold text-[#722F37]"
                    >
                      {sw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Minimal Numbered Syllabus List */}
              <div className="border-t border-[#722F37]/12 pt-5 md:col-span-7 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <p className="mb-2.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#722F37]/55">
                  Pokok Bahasan Utama
                </p>
                <ol className="divide-y divide-[#722F37]/10">
                  {activeCourse.topics.map((topic, idx) => (
                    <li
                      key={topic}
                      className="flex items-center gap-3.5 py-2.5 first:pt-1 last:pb-1"
                    >
                      <span className="font-mono text-[11px] font-bold tabular-nums text-[#722F37]/45">
                        0{idx + 1}
                      </span>
                      <span className="text-xs sm:text-[13.5px] font-semibold text-[#722F37]">
                        {topic}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
