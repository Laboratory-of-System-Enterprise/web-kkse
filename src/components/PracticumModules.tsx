"use client";

import * as React from "react";
import { initialModules, PracticumModuleItem } from "@/lib/data/labData";
import { BookMarked, Terminal, Calendar, Clock, ChevronRight, CheckCircle, Sparkles, FileText } from "lucide-react";

export default function PracticumModules() {
  const [selectedSemester, setSelectedSemester] = React.useState<number>(3);
  const [modules, setModules] = React.useState<PracticumModuleItem[]>(initialModules);
  const [activeModuleCode, setActiveModuleCode] = React.useState<string>(initialModules[0]?.code || "LSE-MOD-01");

  // Fetch live from API if available
  React.useEffect(() => {
    fetch("/api/practicum")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.modules)) {
          setModules(data.modules);
        }
      })
      .catch(() => {
        // Fallback to static initial modules
      });
  }, []);

  const filteredModules = modules.filter((m) => m.semester === selectedSemester);
  const activeModule = modules.find((m) => m.code === activeModuleCode) || filteredModules[0] || modules[0];

  return (
    <section id="modul-praktikum" className="py-24 bg-gradient-to-b from-[#FAF5EA] via-[#EFDFBB] to-[#FAF5EA] relative border-b border-[#722F37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 border border-[#722F37]/25 text-xs font-semibold text-[#722F37] tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#722F37]" />
            KURIKULUM & PRAKTIKUM LABORATORIUM
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#722F37] tracking-tight mb-6">
            Modul Pembelajaran Hands-On
          </h2>
          <p className="text-base sm:text-lg text-[#722F37]/80 leading-relaxed">
            Kurikulum praktikum dirancang bertingkat dari semester ganjil hingga genap, mempersiapkan mahasiswa memiliki portofolio implementasi riil arsitektur sistem dan enterprise tools.
          </p>
        </div>

        {/* Semester Selection Filter */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-white/80 border border-[#722F37]/20 shadow-sm gap-1">
            {[3, 4, 5, 6].map((sem) => (
              <button
                key={sem}
                onClick={() => {
                  setSelectedSemester(sem);
                  const firstOfSem = modules.find((m) => m.semester === sem);
                  if (firstOfSem) setActiveModuleCode(firstOfSem.code);
                }}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  selectedSemester === sem
                    ? "bg-[#722F37] text-[#EFDFBB] shadow-md shadow-[#722F37]/30 border border-[#722F37]"
                    : "text-[#722F37]/75 hover:text-[#722F37] hover:bg-[#722F37]/10"
                }`}
              >
                Semester {sem}
              </button>
            ))}
          </div>
        </div>

        {/* Module Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Module List for this semester */}
          <div className="lg:col-span-5 space-y-4">
            {filteredModules.map((item) => {
              const isSelected = item.code === activeModule.code;
              return (
                <div
                  key={item.code}
                  onClick={() => setActiveModuleCode(item.code)}
                  className={`p-6 rounded-2xl border cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? "bg-white border-2 border-[#722F37] shadow-xl shadow-[#722F37]/15 scale-[1.01]"
                      : "bg-white/80 border-[#722F37]/20 hover:bg-white hover:border-[#722F37]/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#722F37] text-[11px] font-mono font-bold text-[#EFDFBB]">
                      {item.code}
                    </span>
                    <span className="text-xs text-[#722F37]/70 flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {item.weeks}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#722F37] mb-1.5">{item.name}</h3>
                  <p className="text-xs text-[#722F37]/80 mb-4 line-clamp-2 leading-relaxed">{item.description}</p>

                  <div className="flex items-center justify-between pt-3 border-t border-[#722F37]/15">
                    <span className="text-[11px] text-[#722F37]/75 font-semibold">
                      Tools: {item.software}
                    </span>
                    <ChevronRight className={`w-4 h-4 ${isSelected ? "text-[#722F37] translate-x-1" : "text-[#722F37]/60"} transition-transform`} />
                  </div>
                </div>
              );
            })}

            {/* Practicum Rules Callout */}
            <div className="p-5 rounded-2xl bg-white/90 border border-[#722F37]/25 text-xs text-[#722F37]/85 space-y-2 shadow-sm">
              <h4 className="font-bold text-[#722F37] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#722F37]" />
                Ketentuan & Tata Tertib Praktikum
              </h4>
              <p className="leading-relaxed">
                Seluruh praktikan wajib hadir tepat waktu, mengenakan pakaian rapi berkerah, dan membawa laporan pendahuluan sebelum sesi modul dimulai di Laboratorium B.304.
              </p>
            </div>
          </div>

          {/* Right Column: Detailed Syllabus & Topics for the Active Module */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-white/95 border-2 border-[#722F37]/30 shadow-2xl relative">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-[#722F37]/15">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-md bg-[#722F37] text-xs font-mono font-bold text-[#EFDFBB]">
                      {activeModule.code}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#722F37]/10 text-xs font-semibold text-[#722F37]">
                      Semester {activeModule.semester}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-[#722F37]">
                    {activeModule.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#722F37]/80 mt-1">
                    Fokus Pembelajaran: <span className="text-[#722F37] font-bold">{activeModule.focus}</span>
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#722F37] mb-2">
                  Deskripsi Modul
                </h4>
                <p className="text-sm sm:text-base text-[#722F37]/90 leading-relaxed">
                  {activeModule.description}
                </p>
              </div>

              {/* Tools Environment */}
              <div className="mb-8 p-4 rounded-xl bg-[#FAF5EA] border border-[#722F37]/20 flex items-center gap-3">
                <Terminal className="w-5 h-5 text-[#722F37] shrink-0" />
                <div className="text-xs">
                  <span className="text-[#722F37]/80 font-medium">Software & Environment: </span>
                  <span className="text-[#722F37] font-bold">{activeModule.software}</span>
                </div>
              </div>

              {/* Weekly Topics */}
              <div className="space-y-4 mb-8">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#722F37]">
                  Silabus & Pokok Bahasan Modul
                </h4>
                <div className="space-y-2.5">
                  {activeModule.topics.map((topic, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#FAF5EA] border border-[#722F37]/15 flex items-start gap-3 text-xs sm:text-sm text-[#722F37]"
                    >
                      <CheckCircle className="w-4 h-4 text-[#722F37] mt-0.5 shrink-0" />
                      <span className="font-medium">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Download Syllabus Notice */}
              <div className="pt-6 border-t border-[#722F37]/15 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#722F37]/80">
                  <FileText className="w-4 h-4 text-[#722F37]" />
                  <span>Silabus resmi telah terakreditasi untuk kurikulum OBE 2024</span>
                </div>
                <a
                  href="#kontak"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#722F37] hover:bg-[#582229] border border-[#722F37] text-[#EFDFBB] transition-colors shadow-md"
                >
                  Konsultasi Praktikum
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
