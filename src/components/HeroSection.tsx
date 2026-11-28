"use client";

import * as React from "react";
import { ArrowUpRight, ArrowDown, QrCode, Layers, HeartHandshake, UserCheck } from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

export function HeroSection({ onExploreClick, onRecruitmentClick }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full overflow-hidden">
      {/* ===================================================================
          TOP HERO BLOCK (Warm Cream to Dutch White Gradient + Pill Headline)
         =================================================================== */}
      <div className="bg-gradient-to-b from-[#FAF5EA] via-[#F4E8CC] to-[#EFDFBB] pt-32 sm:pt-36 lg:pt-40">
        <div className="mx-auto max-w-7xl px-6 text-center">
          {/* Giant 2-Line Headline with Center Pill Image */}
          <h1 className="mx-auto flex flex-col items-center justify-center font-extrabold tracking-[-0.04em] text-[#722F37]">
            {/* Line 1: Laboratory + Pill Photo + of */}
            <span className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-6 lg:flex-nowrap lg:gap-x-7 text-4xl sm:text-6xl md:text-7xl lg:text-[5.1rem] xl:text-[5.6rem] leading-[1.04]">
              <span>Laboratory</span>
              <span className="relative inline-flex h-14 w-32 sm:h-20 sm:w-44 md:h-24 md:w-52 lg:h-[104px] lg:w-[220px] xl:h-[112px] xl:w-[236px] shrink-0 overflow-hidden rounded-full border-2 border-[#722F37]/15 bg-[#722F37]/10 shadow-[0_14px_34px_-12px_rgba(114,47,55,0.32)] align-middle">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=85"
                  alt="Tim Riset Laboratory of System Enterprise"
                  className="h-full w-full object-cover object-center sepia-[0.15] contrast-[1.03]"
                />
                <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-black/10" />
              </span>
              <span>of</span>
            </span>

            {/* Line 2: System Enterprise */}
            <span className="mt-1 sm:mt-2 block whitespace-nowrap text-4xl sm:text-6xl md:text-7xl lg:text-[5.1rem] xl:text-[5.6rem] leading-[1.04]">
              System Enterprise
            </span>
          </h1>

          {/* Centered Dual CTA Row */}
          <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-6">
            <a
              href="#kegiatan-lab"
              onClick={(e) => {
                e.preventDefault();
                if (onRecruitmentClick) onRecruitmentClick();
                else scrollTo("kegiatan-lab");
              }}
              className="inline-flex items-center justify-center rounded-full bg-[#722F37] px-9 py-4 text-[11px] font-bold uppercase tracking-[0.15em] text-[#FAF5EA] shadow-sm transition-all hover:bg-[#582229] hover:scale-[1.02] active:scale-[0.98]"
            >
              Kegiatan Lab
            </a>

            <a
              href="#tentang-lab"
              onClick={(e) => {
                e.preventDefault();
                if (onExploreClick) onExploreClick();
                else scrollTo("tentang-lab");
              }}
              className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.15em] text-[#722F37]"
            >
              <span>Jelajahi Lab</span>
              <span className="flex size-11 items-center justify-center rounded-full border border-[#722F37]/25 transition-all group-hover:border-[#722F37] group-hover:bg-[#722F37] group-hover:text-[#FAF5EA]">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </div>
        </div>

        {/* Hero Bottom Partner & Action Bar */}
        <div className="mt-16 sm:mt-20 border-t border-b border-[#722F37]/15">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-5 lg:px-10">
            {/* Left: Quick Access / Room B.304 */}
            <a
              href="#modul-praktikum"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("modul-praktikum");
              }}
              className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.13em] text-[#722F37]"
            >
              <span className="flex size-10 items-center justify-center rounded-full border border-[#722F37]/25 transition-colors group-hover:border-[#722F37] group-hover:bg-[#722F37]/10">
                <QrCode className="size-4 text-[#722F37]" />
              </span>
              <span>Quick Portal · B.304</span>
            </a>

            {/* Center: 3 Enterprise Ecosystem Marks (gofundme / Cancer Research UK / Medtronic style) */}
            <div className="hidden md:flex items-center gap-14 lg:gap-20 text-[#722F37]">
              {/* Logo 1: SAP Alliances with sun-rays flourish */}
              <div className="relative flex items-center font-extrabold tracking-tight text-xl select-none">
                <span>sap·alliances</span>
                <svg
                  viewBox="0 0 28 14"
                  className=" -mt-4 -ml-3 w-6 h-3.5 text-[#722F37]"
                  fill="currentColor"
                >
                  <ellipse cx="6" cy="10" rx="1.6" ry="3.2" transform="rotate(-30 6 10)" />
                  <ellipse cx="14" cy="7" rx="1.6" ry="3.8" />
                  <ellipse cx="22" cy="10" rx="1.6" ry="3.2" transform="rotate(30 22 10)" />
                </svg>
              </div>

              {/* Logo 2: Dotted C-circle + stacked uppercase label */}
              <div className="flex items-center gap-2.5 select-none">
                <svg viewBox="0 0 36 36" className="size-9 text-[#722F37]" fill="currentColor">
                  <circle cx="19" cy="5" r="2.2" />
                  <circle cx="12" cy="7" r="2.5" />
                  <circle cx="7" cy="12" r="2.6" />
                  <circle cx="6" cy="19" r="2.5" />
                  <circle cx="8" cy="25.5" r="2.4" />
                  <circle cx="13.5" cy="30" r="2.5" />
                  <circle cx="20.5" cy="31" r="2.1" />
                  <circle cx="25.5" cy="8.5" r="1.7" />
                  <circle cx="15.5" cy="11.5" r="1.9" />
                  <circle cx="11.5" cy="16.5" r="2.1" />
                  <circle cx="11.5" cy="22" r="1.9" />
                  <circle cx="16.5" cy="26" r="1.8" />
                  <circle cx="25" cy="27.5" r="1.6" />
                </svg>
                <div className="flex flex-col text-left leading-[1.05] text-[9.5px] font-black uppercase tracking-[0.06em]">
                  <span>TOGAF 10</span>
                  <span>ENTERPRISE</span>
                  <span>STANDARD</span>
                </div>
              </div>

              {/* Logo 3: Clean heavy sans wordmark */}
              <div className="text-xl font-extrabold tracking-[-0.03em] select-none">
                Celonis
              </div>
            </div>

            {/* Right: Scroll Down */}
            <a
              href="#what-we-do"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("what-we-do");
              }}
              className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.13em] text-[#722F37]"
            >
              <span>Scroll Down</span>
              <span className="flex size-10 items-center justify-center rounded-full border border-[#722F37]/25 transition-colors group-hover:border-[#722F37] group-hover:bg-[#722F37]/10">
                <ArrowDown className="size-4 text-[#722F37]" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* ===================================================================
          LOWER FIRST SECTION BLOCK ("What We Do" + 3 Clean Bento Cards)
         =================================================================== */}
      <div id="what-we-do" className="bg-[#FAF5EA] py-20 sm:py-24 border-b border-[#722F37]/12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Centered Header */}
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-lg bg-[#722F37]/10 px-4 py-1.5 text-xs font-bold text-[#722F37]">
              What We Do
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.03em] text-[#722F37] leading-[1.15]">
              Membangun Arsitektur &amp; Solusi
              <br />
              Sistem Enterprise Terintegrasi
            </h2>

            <div className="mt-6 flex justify-center">
              <a
                href="#tentang-lab"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("tentang-lab");
                }}
                className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#722F37]"
              >
                <span>Learn More</span>
                <span className="flex size-11 items-center justify-center rounded-full border border-[#722F37]/25 transition-all group-hover:border-[#722F37] group-hover:bg-[#722F37] group-hover:text-[#FAF5EA]">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            </div>
          </div>

          {/* 3 Rounded Bento Cards */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1: Make a Donation equivalent -> Enterprise Architecture */}
            <div className="group flex min-h-[305px] flex-col justify-between rounded-[28px] border border-[#722F37]/15 bg-[#FDFBF6] p-8 transition-all hover:border-[#722F37]/35 hover:shadow-[0_16px_40px_-20px_rgba(114,47,55,0.18)]">
              <div>
                <div className="flex size-12 items-center justify-center rounded-full bg-[#EFDFBB]/75">
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#722F37] text-[#FAF5EA]">
                    <Layers className="size-3.5" />
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-[#722F37]">
                  Enterprise Architecture
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#722F37]/75">
                  Perancangan blueprint strategis korporat yang menyelaraskan proses bisnis, arsitektur data, aplikasi,
                  dan infrastruktur teknologi berstandar TOGAF 10.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFDFBB]/60 px-3 py-1.5">
                    <span className="flex size-5 items-center justify-center rounded-full bg-[#722F37] text-[9px] font-black text-[#FAF5EA]">
                      T
                    </span>
                    <span className="flex size-5 items-center justify-center rounded-full bg-[#8C3C46] text-[9px] font-black text-[#FAF5EA]">
                      A
                    </span>
                    <span className="flex size-5 items-center justify-center rounded-full bg-[#4E1D23] text-[9px] font-black text-[#FAF5EA]">
                      B
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#722F37]">Framework Stack</span>
                </div>

                <a
                  href="#riset-klaster"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("riset-klaster");
                  }}
                  aria-label="Lihat Enterprise Architecture"
                  className="flex size-11 items-center justify-center rounded-full border border-[#722F37]/20 text-[#722F37] transition-all group-hover:border-[#722F37] group-hover:bg-[#722F37] group-hover:text-[#FAF5EA]"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>

            {/* Card 2: Get Support equivalent -> ERP & Process Mining */}
            <div className="group flex min-h-[305px] flex-col justify-between rounded-[28px] border border-[#722F37]/15 bg-[#FDFBF6] p-8 transition-all hover:border-[#722F37]/35 hover:shadow-[0_16px_40px_-20px_rgba(114,47,55,0.18)]">
              <div>
                <div className="flex size-12 items-center justify-center rounded-full bg-[#EFDFBB]/75 text-[#722F37]">
                  <HeartHandshake className="size-5" />
                </div>

                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-[#722F37]">
                  ERP &amp; Process Mining
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#722F37]/75">
                  Akses laboratorium praktikum SAP S/4HANA &amp; Odoo Enterprise, serta analitik event log otomatis
                  dengan Celonis dan orkestrasi BPMN 2.0.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between pt-2">
                <div className="flex items-center gap-3 text-xs font-extrabold text-[#722F37]">
                  <span>#SAP S/4HANA</span>
                  <span>#Celonis</span>
                </div>

                <a
                  href="#modul-praktikum"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("modul-praktikum");
                  }}
                  aria-label="Lihat Modul Praktikum"
                  className="flex size-11 items-center justify-center rounded-full border border-[#722F37]/20 text-[#722F37] transition-all group-hover:border-[#722F37] group-hover:bg-[#722F37] group-hover:text-[#FAF5EA]"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>

            {/* Card 3: Become a Volunteer equivalent -> Become an Assistant */}
            <div className="group flex min-h-[305px] flex-col justify-between rounded-[28px] border border-[#722F37]/15 bg-[#FDFBF6] p-8 transition-all hover:border-[#722F37]/35 hover:shadow-[0_16px_40px_-20px_rgba(114,47,55,0.18)]">
              <div>
                <div className="flex size-12 items-center justify-center rounded-full bg-[#EFDFBB]/75 text-[#722F37]">
                  <UserCheck className="size-5" />
                </div>

                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-[#722F37]">
                  Korps Asisten &amp; Riset
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#722F37]/75">
                  Bergabung bersama tim asisten Laboratorium Sistem Enterprise untuk membina praktikum mahasiswa,
                  riset arsitektur TI, dan kolaborasi industri.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80"
                      alt="Asisten LSE 1"
                      className="size-8 rounded-full border-2 border-[#FDFBF6] object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
                      alt="Asisten LSE 2"
                      className="size-8 rounded-full border-2 border-[#FDFBF6] object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
                      alt="Asisten LSE 3"
                      className="size-8 rounded-full border-2 border-[#FDFBF6] object-cover"
                    />
                  </div>
                  <span className="text-xs font-bold text-[#722F37]">Join Our Team</span>
                </div>

                <a
                  href="#tim-asisten"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("tim-asisten");
                  }}
                  aria-label="Lihat Tim Asisten"
                  className="flex size-11 items-center justify-center rounded-full border border-[#722F37]/20 text-[#722F37] transition-all group-hover:border-[#722F37] group-hover:bg-[#722F37] group-hover:text-[#FAF5EA]"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
