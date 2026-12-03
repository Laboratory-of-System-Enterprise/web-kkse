"use client";

import * as React from "react";
import { Database, Workflow, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LseLogoShadow, LseSectionWatermark } from "@/components/ui/lse-logo-shadow";
import { SlideTabs } from "@/components/ui/slide-tabs";
import { useLandingConfig } from "@/components/LandingProvider";

const ICON_MAP = {
  database: Database,
  workflow: Workflow,
  book: BookOpen,
} as const;

export default function PracticumModules() {
  const { practicum } = useLandingConfig();
  const courses = practicum.courses;
  const [activeId, setActiveId] = React.useState<string>(courses[0]?.id ?? "erp");

  const activeCourse =
    courses.find((c) => c.id === activeId) ?? courses[0];

  if (!activeCourse) return null;

  const ActiveIcon = ICON_MAP[activeCourse.iconKey] ?? Database;

  return (
    <section className="relative min-h-[100svh] sm:min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[#EFDFBB] py-9 sm:py-8">
      <LseSectionWatermark tone="warm" variant="tr-bl" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="mt-0 sm:-mt-7 mb-4 sm:mb-6 text-center">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
            {practicum.eyebrow}
          </p>
          <h2 className="mb-2.5 sm:mb-4 text-[1.95rem] font-normal leading-[1.08] tracking-[0.01em] text-[#722F37] sm:text-[3rem] lg:text-[3.5rem]">
            {practicum.heading}
          </h2>
          <p className="mx-auto max-w-xl text-xs sm:text-[13px] leading-relaxed text-[#722F37]/75">
            {practicum.subtitle}
          </p>

          <div className="mt-4 flex justify-center">
            <SlideTabs
              value={activeCourse.id}
              onValueChange={setActiveId}
              tabs={courses.map((course) => {
                const Icon = ICON_MAP[course.iconKey] ?? Database;
                return {
                  value: course.id,
                  icon: <Icon className="h-3.5 w-3.5 shrink-0" />,
                  label: course.shortLabel,
                };
              })}
            />
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[22px] sm:rounded-[26px] border border-[#722F37]/12 bg-[#FFFDF9] p-4 sm:p-8 shadow-[0_24px_60px_-28px_rgba(48,14,19,0.22)]">
          <LseLogoShadow className="pointer-events-none absolute -bottom-10 -right-8 w-40 -rotate-[12deg] text-[#D8C398]/[0.22]" />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCourse.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative z-10 grid grid-cols-1 items-center gap-4 sm:gap-6 md:grid-cols-12 md:gap-9"
            >
              <div className="md:col-span-5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-8 items-center justify-center rounded-xl bg-[#722F37] text-[#FAF5EA] shadow-xs">
                    <ActiveIcon className="size-4" />
                  </span>
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#722F37]/60">
                    {activeCourse.code}
                  </span>
                </div>

                <h3 className="mt-3 sm:mt-4 text-[1.45rem] font-normal leading-[1.1] tracking-[0.01em] text-[#722F37] sm:text-[2.05rem]">
                  {activeCourse.name}
                </h3>

                <p className="mt-2 sm:mt-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#722F37]/80">
                  {activeCourse.tagline}
                </p>
              </div>

              <div className="border-t border-[#722F37]/12 pt-4 md:col-span-7 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <p className="mb-2.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#722F37]/55">
                  Pokok Bahasan Utama
                </p>
                <ol
                  className="max-h-[175px] sm:max-h-[196px] overflow-y-auto overscroll-contain pr-2 divide-y divide-[#722F37]/10 [&::-webkit-scrollbar]:block [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#722F37]/25 hover:[&::-webkit-scrollbar-thumb]:bg-[#722F37]/45"
                  style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(114,47,55,0.28) transparent" }}
                >
                  {activeCourse.topics
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .map((topic, idx) => (
                      <li
                        key={`${idx}-${topic}`}
                        className="flex items-center gap-3.5 py-2.5 first:pt-1 last:pb-1"
                      >
                        <span className="font-mono text-[11px] font-bold tabular-nums text-[#722F37]/45">
                          {String(idx + 1).padStart(2, "0")}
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
