"use client";

import * as React from "react";
import { Database, Workflow, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LseLogoShadow } from "@/components/ui/lse-logo-shadow";
import { SlideTabs } from "@/components/ui/slide-tabs";
import { useLandingConfig } from "@/components/LandingProvider";

const ICON_MAP = {
  database: Database,
  workflow: Workflow,
  book: BookOpen,
} as const;

function TopicsScrollList({ topics }: { topics: string[] }) {
  const listRef = React.useRef<HTMLOListElement | null>(null);

  React.useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const maxTop = el.scrollHeight - el.clientHeight;
      if (maxTop <= 1) return;

      const rawY =
        e.deltaMode === 1
          ? e.deltaY * 16
          : e.deltaMode === 2
            ? e.deltaY * el.clientHeight
            : e.deltaY;
      if (Math.abs(rawY) < 0.01 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const before = el.scrollTop;
      el.scrollTop = before + rawY;
      if (Math.abs(el.scrollTop - before) > 0.01) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <ol
      ref={listRef}
      className="max-h-[200px] sm:max-h-[245px] overflow-y-auto overscroll-auto pr-2 divide-y divide-[#722F37]/10 [&::-webkit-scrollbar]:block [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#722F37]/25 hover:[&::-webkit-scrollbar-thumb]:bg-[#722F37]/45"
      style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(114,47,55,0.28) transparent" }}
    >
      {topics.map((topic, idx) => (
        <li
          key={`${idx}-${topic}`}
          className="flex items-center gap-3.5 py-3 first:pt-1 last:pb-1"
        >
          <span className="font-mono text-[11px] font-bold tabular-nums text-[#722F37]/45">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-[#722F37]">
            {topic}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function PracticumModules() {
  const { practicum } = useLandingConfig();
  const courses = practicum.courses;
  const [activeId, setActiveId] = React.useState<string>(courses[0]?.id ?? "erp");

  const activeCourse =
    courses.find((c) => c.id === activeId) ?? courses[0];

  if (!activeCourse) return null;

  const ActiveIcon = ICON_MAP[activeCourse.iconKey] ?? Database;

  return (
    <section className="relative overflow-hidden bg-transparent py-7 sm:py-10">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mt-0 mb-4 sm:mb-6 text-center">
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

        <div className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] border border-[#722F37]/12 bg-[#FFFDF9] p-5 sm:p-8 lg:px-12 lg:py-10 shadow-[0_24px_60px_-28px_rgba(48,14,19,0.22)]">
          <LseLogoShadow className="pointer-events-none absolute -bottom-12 -right-8 w-48 -rotate-[12deg] text-[#D8C398]/[0.22]" />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCourse.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative z-10 grid grid-cols-1 items-center gap-5 sm:gap-7 md:grid-cols-12 md:gap-10"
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

                <h3 className="mt-3 sm:mt-4 text-[1.5rem] font-normal leading-[1.1] tracking-[0.01em] text-[#722F37] sm:text-[2.2rem] lg:text-[2.4rem]">
                  {activeCourse.name}
                </h3>

                <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-[#722F37]/80">
                  {activeCourse.tagline}
                </p>
              </div>

              <div className="border-t border-[#722F37]/12 pt-4 md:col-span-7 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                <p className="mb-3 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#722F37]/55">
                  Pokok Bahasan Utama
                </p>
                <TopicsScrollList
                  topics={activeCourse.topics.map((t) => t.trim()).filter(Boolean)}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
