"use client";

import * as React from "react";
import ClothingRailHero, { RailGarment } from "./ClothingRailHero";
import { Sparkles, Eye, ShieldCheck, BookOpen, Key, ArrowDown, ChevronRight, Layers, Cpu } from "lucide-react";

interface LockerHeroProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

export function LockerHero({ onExploreClick, onRecruitmentClick }: LockerHeroProps) {
  const [doorOpen, setDoorOpen] = React.useState(true);
  const [activeGarment, setActiveGarment] = React.useState<number | null>(0);
  const [spotlightOn, setSpotlightOn] = React.useState(true);

  const garments: RailGarment[] = [
    {
      id: "lse-jacket-2026",
      name: "Official Lab Assistant Jacket 2026",
      description: "Jaket dinas resmi asisten Laboratory of Enterprise System bernuansa Warm Cream & Deep Maroon dengan emblem bordir monogram ES & LSE Information System.",
      kind: "jacket",
      color: "#E8D8C4",
      trim: "#561C24",
      image: "/images/jacket-front.png",
      backImage: "/images/jacket-back.png",
      tag: "LSE-ASST",
      details: [
        "Warna Utama: Warm Cream (#E8D8C4) Drill Premium",
        "Kerah & Manset: Deep Maroon (#561C24)",
        "Dada Kanan: Monogram 'ES' (Enterprise System)",
        "Dada Kiri: Patch Bordir Oval LSE Staff",
        "Lengan Kiri: Badge Lingkaran Grade Aslab",
        "Punggung: Typografi 'Laboratory of Enterprise System' & Oval LSE",
        "Kantong: Dual welted side pockets & inner phone pocket"
      ]
    },
    {
      id: "lse-research-coat",
      name: "Executive Researcher Coat",
      description: "Jas riset formal untuk asisten senior dan koordinator riset dalam konferensi enterprise architecture dan konsultansi industri.",
      kind: "coat",
      color: "#561C24",
      trim: "#C7B7A3",
      tag: "RESEARCH",
      details: [
        "Material: Wool Blend Oxford Maroon",
        "Aksen Kancing: Sandstone Brushed Alloy",
        "Penggunaan: Ujian Praktikum, Simposium & Konsultasi Industri",
        "Emblem: Gold Thread LSE Lab Crest"
      ]
    },
    {
      id: "lse-daily-polo",
      name: "Lab Working Knit / Polo",
      description: "Pakaian kerja praktikum harian di workstation server & pendampingan mahasiswa di modul ERP & BPMN.",
      kind: "knit",
      color: "#6D2932",
      trim: "#E8D8C4",
      tag: "DAILY",
      details: [
        "Material: Pique Breathable Cotton",
        "Aksen: Ivory Rib Collar & Sleeve Borders",
        "Penggunaan: Sesi Lab Praktikum & Hackathon"
      ]
    }
  ];

  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden border-b border-lse-sand/30 bg-gradient-to-b from-lse-cream-light via-[#FAF6F0] to-lse-cream/40 dark:from-[#110507] dark:via-[#19080B] dark:to-[#150608] pt-12 pb-20">
      <div className="enterprise-grid-pattern absolute inset-0 opacity-40 pointer-events-none" />
      <div 
        className="pointer-events-none absolute -top-40 -left-40 size-96 rounded-full blur-[140px] opacity-35"
        style={{ background: "#561C24" }}
      />
      <div 
        className="pointer-events-none absolute top-1/3 -right-32 size-96 rounded-full blur-[160px] opacity-30"
        style={{ background: "#6D2932" }}
      />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-lse-sand/50 bg-white/60 dark:bg-lse-night-surface/80 px-3.5 py-1.5 shadow-sm backdrop-blur-md mb-6">
              <span className="flex size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold tracking-wider uppercase text-lse-maroon-rich dark:text-lse-sand">
                Jurusan Sistem Informasi • Room B.304
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-lse-maroon-deep dark:text-lse-cream leading-[1.12]">
              Laboratory of <br />
              <span className="bg-gradient-to-r from-lse-maroon-deep via-lse-maroon-rich to-[#8B3A45] dark:from-lse-cream dark:via-lse-sand dark:to-lse-sand-light bg-clip-text text-transparent">
                System Enterprise
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-foreground/80 dark:text-lse-sand-light font-normal leading-relaxed max-w-xl">
              Pusat keunggulan akademik, riset arsitektur korporat, dan penguasaan solusi digital terintegrasi (ERP, Process Mining, & Business Process Automation) untuk melahirkan talenta enterprise siap industri.
            </p>

            <div className="mt-6 rounded-2xl border border-lse-sand/40 bg-white/70 dark:bg-lse-night-card/70 p-4 shadow-sm backdrop-blur-md max-w-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-lse-maroon-rich dark:text-lse-sand flex items-center gap-1.5">
                  <Key className="size-3.5" />
                  Smart Locker Assistant Station #01
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${doorOpen ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'}`}>
                  {doorOpen ? "Loker Terbuka" : "Loker Terkunci"}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDoorOpen(!doorOpen)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold tracking-wide transition-all shadow-sm ${
                    doorOpen 
                      ? "bg-lse-maroon-deep text-lse-cream hover:bg-lse-maroon-rich dark:bg-lse-cream dark:text-lse-maroon-deep" 
                      : "bg-lse-sand/30 hover:bg-lse-sand/50 text-foreground"
                  }`}
                >
                  <Eye className="size-3.5" />
                  {doorOpen ? "Tutup Pintu Loker" : "Buka Pintu Loker"}
                </button>

                <button
                  type="button"
                  onClick={() => setSpotlightOn(!spotlightOn)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-lse-sand/40 px-3 py-2 text-xs font-medium text-foreground hover:bg-lse-sand/20 transition-colors"
                >
                  <Sparkles className="size-3.5 text-amber-500" />
                  {spotlightOn ? "Matikan Lampu" : "Nyalakan Lampu"}
                </button>

                <div className="text-[11px] text-muted-foreground ml-auto hidden sm:block">
                  Arahkan kursor & geser untuk memutar
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#tentang-lab"
                onClick={(e) => { e.preventDefault(); onExploreClick?.(); }}
                className="inline-flex items-center gap-2 rounded-xl bg-lse-maroon-deep px-6 py-3.5 text-sm font-semibold text-lse-cream shadow-lg shadow-lse-maroon-deep/25 transition-all hover:bg-lse-maroon-rich hover:scale-[1.02] active:scale-[0.98] dark:bg-lse-cream dark:text-lse-maroon-deep dark:hover:bg-lse-sand-light"
              >
                Jelajahi Profil Lab
                <ArrowDown className="size-4" />
              </a>

              <a
                href="#recruitment"
                onClick={(e) => { e.preventDefault(); onRecruitmentClick?.(); }}
                className="inline-flex items-center gap-2 rounded-xl border border-lse-sand/60 bg-white/50 dark:bg-white/5 px-6 py-3.5 text-sm font-semibold text-lse-maroon-deep dark:text-lse-cream backdrop-blur-sm transition-all hover:bg-lse-sand/20 hover:border-lse-maroon-rich"
              >
                Open Recruitment Aslab
                <ChevronRight className="size-4" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-lse-sand/30 pt-6 max-w-lg">
              <div>
                <p className="text-2xl font-black text-lse-maroon-deep dark:text-lse-cream">4</p>
                <p className="text-xs text-muted-foreground font-medium">Cluster Riset</p>
              </div>
              <div>
                <p className="text-2xl font-black text-lse-maroon-deep dark:text-lse-cream">15+</p>
                <p className="text-xs text-muted-foreground font-medium">Partner Korporat</p>
              </div>
              <div>
                <p className="text-2xl font-black text-lse-maroon-deep dark:text-lse-cream">500+</p>
                <p className="text-xs text-muted-foreground font-medium">Jaringan Alumni</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center items-center">
            <div className="relative w-full max-w-[460px] perspective-1500">
              <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-b from-black/20 via-black/35 to-black/50 blur-2xl -z-10" />

              <div className="relative rounded-[28px] border-4 border-[#3D141A] bg-gradient-to-b from-[#2D0F14] via-[#1E0A0D] to-[#120406] p-3 shadow-2xl text-lse-cream preserve-3d">
                <div className="relative rounded-t-[20px] bg-gradient-to-r from-[#3D141A] via-[#561C24] to-[#3D141A] p-3 border-b-2 border-lse-sand/30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex size-2.5 rounded-full bg-emerald-400 ring-2 ring-emerald-400/30" />
                    <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-lse-sand">
                      LSE-LOCKER #01
                    </span>
                  </div>
                  
                  <div className="rounded border border-amber-400/40 bg-gradient-to-b from-amber-200/20 to-amber-900/40 px-2 py-0.5 text-center shadow-inner">
                    <p className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-amber-200">
                      SYSTEM ENTERPRISE LAB
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    <div className="size-1.5 rounded-full bg-lse-sand/40" />
                    <div className="size-1.5 rounded-full bg-lse-sand/40" />
                    <div className="size-1.5 rounded-full bg-lse-sand/40" />
                  </div>
                </div>

                <div className="relative min-h-[540px] rounded-b-[20px] bg-gradient-to-b from-[#1C090C] via-[#150608] to-[#0D0304] overflow-hidden border border-lse-maroon-deep/60 shadow-inner flex flex-col justify-between">
                  {spotlightOn && (
                    <div 
                      className="pointer-events-none absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-amber-100/25 via-amber-200/10 to-transparent z-10 transition-opacity duration-500"
                      style={{ clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)" }}
                    />
                  )}

                  <div className="relative z-20 w-full border-b-2 border-[#4A1920] bg-gradient-to-r from-[#2B0E12] via-[#381318] to-[#2B0E12] px-4 py-2 flex items-center justify-between shadow-md">
                    <div className="flex items-center gap-2 bg-black/40 rounded-lg px-2.5 py-1 border border-lse-sand/20">
                      <ShieldCheck className="size-3.5 text-amber-400" />
                      <div className="leading-tight">
                        <p className="text-[9px] font-bold text-lse-cream">LSE ASST. ID</p>
                        <p className="text-[8px] font-mono text-lse-sand/70">RFID: 088-IS-2026</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 bg-[#40151C] rounded px-2 py-1 border border-amber-300/30">
                      <BookOpen className="size-3 text-amber-200" />
                      <span className="text-[9px] font-mono font-medium text-amber-100">TOGAF 10 & SAP</span>
                    </div>

                    <div className="flex items-center gap-1 text-[9px] text-lse-sand/80">
                      <Cpu className="size-3 text-cyan-400" />
                      <span className="font-mono text-[8px]">SRV-OK</span>
                    </div>
                  </div>

                  <div className="relative flex-1 flex items-center justify-center py-2 z-10">
                    <ClothingRailHero
                      items={garments}
                      externalActive={activeGarment}
                      onSelectActive={(idx) => setActiveGarment(idx)}
                      hanger="wood"
                      className="bg-transparent"
                    />
                  </div>

                  <div className="relative z-20 w-full border-t-2 border-[#4A1920] bg-gradient-to-r from-[#2B0E12] via-[#381318] to-[#2B0E12] px-4 py-2 flex items-center justify-between shadow-inner">
                    <div className="flex items-center gap-1.5 text-[10px] text-lse-sand/80 font-mono">
                      <Layers className="size-3 text-lse-sand" />
                      <span>BPMN 2.0 WORKFLOW DOC</span>
                    </div>
                    <span className="text-[9px] font-mono bg-black/40 px-2 py-0.5 rounded text-lse-cream/60">
                      ASST. GEAR 2026/2027
                    </span>
                  </div>

                  <div
                    onClick={() => setDoorOpen(!doorOpen)}
                    className="absolute inset-y-0 left-0 w-1/2 z-30 origin-left cursor-pointer transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                    style={{
                      transform: doorOpen ? "rotateY(-118deg)" : "rotateY(0deg)",
                      backfaceVisibility: "visible",
                      transformStyle: "preserve-3d"
                    }}
                  >
                    <div className="absolute inset-0 rounded-l-[18px] border-r-2 border-[#1E080B] bg-gradient-to-b from-[#3E161C] via-[#2E0F14] to-[#1E080B] p-3 shadow-2xl flex flex-col justify-between">
                      <div className="space-y-1 pt-4">
                        {[0, 1, 2, 3].map((v) => (
                          <div key={v} className="h-1.5 w-3/4 rounded-full bg-black/70 shadow-inner border-b border-white/5" />
                        ))}
                      </div>

                      <div className="text-center my-auto">
                        <span className="font-mono text-3xl font-black text-white/20 tracking-widest">
                          01
                        </span>
                        <p className="text-[9px] font-mono text-lse-sand/40 tracking-wider">LSE ASST</p>
                      </div>

                      <div className="space-y-1 pb-4">
                        {[0, 1, 2].map((v) => (
                          <div key={v} className="h-1.5 w-3/4 rounded-full bg-black/70 shadow-inner border-b border-white/5" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    onClick={() => setDoorOpen(!doorOpen)}
                    className="absolute inset-y-0 right-0 w-1/2 z-30 origin-right cursor-pointer transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                    style={{
                      transform: doorOpen ? "rotateY(118deg)" : "rotateY(0deg)",
                      backfaceVisibility: "visible",
                      transformStyle: "preserve-3d"
                    }}
                  >
                    <div className="absolute inset-0 rounded-r-[18px] border-l-2 border-[#1E080B] bg-gradient-to-b from-[#3E161C] via-[#2E0F14] to-[#1E080B] p-3 shadow-2xl flex flex-col justify-between">
                      <div className="space-y-1 pt-4 ml-auto w-3/4">
                        {[0, 1, 2, 3].map((v) => (
                          <div key={v} className="h-1.5 w-full rounded-full bg-black/70 shadow-inner border-b border-white/5" />
                        ))}
                      </div>

                      <div className="my-auto mr-1 flex flex-col items-center self-start">
                        <div className="h-24 w-3 rounded-full bg-gradient-to-r from-[#FFFFFF] via-[#C7B7A3] to-[#7A6A58] shadow-[0_2px_8px_rgba(0,0,0,0.6)]" />
                        <div className="mt-2 size-4 rounded-full bg-black border border-lse-sand/40 flex items-center justify-center">
                          <div className={`size-1.5 rounded-full ${doorOpen ? 'bg-emerald-400' : 'bg-red-500'}`} />
                        </div>
                      </div>

                      <div className="space-y-1 pb-4 ml-auto w-3/4">
                        {[0, 1, 2].map((v) => (
                          <div key={v} className="h-1.5 w-full rounded-full bg-black/70 shadow-inner border-b border-white/5" />
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                <div className="flex justify-between px-6 pt-2">
                  <div className="h-4 w-10 rounded-b-md bg-gradient-to-b from-[#3D141A] to-black shadow-lg" />
                  <div className="h-4 w-10 rounded-b-md bg-gradient-to-b from-[#3D141A] to-black shadow-lg" />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
                <span className="inline-block size-1.5 rounded-full bg-lse-maroon-rich" />
                <span>Klik <b>Buka Pintu</b> atau klik langsung pada jaket untuk inspeksi 360°</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default LockerHero;
