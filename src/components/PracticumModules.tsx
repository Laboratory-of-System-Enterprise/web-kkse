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
    <section id="modul-praktikum" className="py-24 bg-gradient-to-b from-[#0F0708] via-[#160B0D] to-[#0F0708] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/50 border border-[#D8C398]/30 text-xs font-semibold text-[#EFDFBB] tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D8C398]" />
            KURIKULUM & PRAKTIKUM LABORATORIUM
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#EFDFBB] tracking-tight mb-6">
            Modul Pembelajaran Hands-On
          </h2>
          <p className="text-base sm:text-lg text-[#D8C398] leading-relaxed">
            Kurikulum praktikum dirancang bertingkat dari semester ganjil hingga genap, mempersiapkan mahasiswa memiliki portofolio implementasi riil arsitektur sistem dan enterprise tools.
          </p>
        </div>

        {/* Semester Selection Filter */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-[#220E12] border border-[#722F37] gap-1">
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
                    ? "bg-[#722F37] text-[#EFDFBB] shadow-md shadow-[#722F37]/50 border border-[#D8C398]/40"
                    : "text-[#D8C398] hover:text-[#EFDFBB] hover:bg-[#722F37]/30"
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
                      ? "bg-[#2A0E13] border-[#D8C398] shadow-xl shadow-[#722F37]/40 scale-[1.01]"
                      : "bg-[#220E12]/70 border-[#722F37] hover:bg-[#220E12] hover:border-[#722F37]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#722F37] border border-[#D8C398]/30 text-[11px] font-mono font-bold text-[#EFDFBB]">
                      {item.code}
                    </span>
                    <span className="text-xs text-[#D8C398] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {item.weeks}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#EFDFBB] mb-1.5">{item.name}</h3>
                  <p className="text-xs text-[#D8C398] mb-4 line-clamp-2">{item.description}</p>

                  <div className="flex items-center justify-between pt-3 border-t border-[#3A1218]">
                    <span className="text-[11px] text-[#D8C398]/80 font-medium">
                      Tools: {item.software}
                    </span>
                    <ChevronRight className={`w-4 h-4 ${isSelected ? "text-[#EFDFBB] translate-x-1" : "text-[#D8C398]"} transition-transform`} />
                  </div>
                </div>
              );
            })}

            {/* Practicum Rules Callout */}
            <div className="p-5 rounded-2xl bg-[#160B0D] border border-[#722F37] text-xs text-[#D8C398] space-y-2">
              <h4 className="font-bold text-[#EFDFBB] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#D8C398]" />
                Ketentuan & Tata Tertib Praktikum
              </h4>
              <p>
                Seluruh praktikan wajib hadir tepat waktu, mengenakan pakaian rapi berkerah, dan membawa laporan pendahuluan sebelum sesi modul dimulai di Laboratorium B.304.
              </p>
            </div>
          </div>

          {/* Right Column: Detailed Syllabus & Topics for the Active Module */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-[#220E12] border-2 border-[#722F37] shadow-2xl relative">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-[#3A1218]">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-md bg-[#722F37] border border-[#D8C398]/40 text-xs font-mono font-bold text-[#EFDFBB]">
                      {activeModule.code}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#722F37]/50 text-xs text-[#EFDFBB]">
                      Semester {activeModule.semester}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-[#EFDFBB]">
                    {activeModule.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D8C398] mt-1">
                    Fokus Pembelajaran: <span className="text-[#EFDFBB] font-semibold">{activeModule.focus}</span>
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#D8C398] mb-2">
                  Deskripsi Modul
                </h4>
                <p className="text-sm sm:text-base text-[#EFDFBB] leading-relaxed">
                  {activeModule.description}
                </p>
              </div>

              {/* Tools Environment */}
              <div className="mb-8 p-4 rounded-xl bg-[#160B0D] border border-[#722F37] flex items-center gap-3">
                <Terminal className="w-5 h-5 text-[#D8C398] shrink-0" />
                <div className="text-xs">
                  <span className="text-[#D8C398] font-medium">Software & Environment: </span>
                  <span className="text-[#EFDFBB] font-semibold">{activeModule.software}</span>
                </div>
              </div>

              {/* Weekly Topics */}
              <div className="space-y-4 mb-8">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#D8C398]">
                  Silabus & Pokok Bahasan Modul
                </h4>
                <div className="space-y-2.5">
                  {activeModule.topics.map((topic, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#160B0D] border border-[#3A1218] flex items-start gap-3 text-xs sm:text-sm text-[#EFDFBB]"
                    >
                      <CheckCircle className="w-4 h-4 text-[#D8C398] mt-0.5 shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Download Syllabus Notice */}
              <div className="pt-6 border-t border-[#3A1218] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#D8C398]">
                  <FileText className="w-4 h-4 text-[#EFDFBB]" />
                  <span>Silabus resmi telah terakreditasi untuk kurikulum OBE 2024</span>
                </div>
                <a
                  href="#kontak"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#722F37] hover:bg-[#722F37] border border-[#D8C398]/30 text-[#EFDFBB] transition-colors"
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
