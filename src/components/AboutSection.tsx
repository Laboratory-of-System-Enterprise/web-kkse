"use client";

import * as React from "react";
import { Server, ShieldCheck, Target, Award, Database, Network, Sparkles, Shirt } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="min-h-[100dvh] flex flex-col justify-center py-8 sm:py-10 bg-gradient-to-b from-[#FAF5EA] via-[#EFDFBB] to-[#FAF5EA] relative overflow-hidden">
      {/* Decorative subtle background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#722F37_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#722F37]/10 border border-[#722F37]/25 text-[11px] font-semibold text-[#722F37] tracking-wide mb-2.5">
            <Sparkles className="w-3 h-3 text-[#722F37]" />
            PROFIL LABORATORIUM &amp; FILOSOFI
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#722F37] tracking-tight mb-2.5 leading-tight">
            Pusat Keunggulan Rekayasa Sistem Enterprise
          </h2>
          <p className="text-xs sm:text-sm text-[#722F37]/80 leading-relaxed max-w-2xl mx-auto">
            Laboratory of System Enterprise (LSE) merupakan laboratorium riset dan pengajaran terdepan di Jurusan Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas. Kami mendedikasikan inovasi pada konvergensi Arsitektur Enterprise, ERP Tingkat Lanjut, dan Mining Proses Bisnis.
          </p>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
          {/* Vision */}
          <div className="relative group p-5 sm:p-6 rounded-2xl bg-white/75 border border-[#722F37]/20 hover:border-[#722F37]/50 transition-all duration-300 shadow-sm">
            <div className="flex items-center gap-3 mb-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#722F37] border border-[#722F37]/30 flex items-center justify-center shrink-0 text-[#EFDFBB]">
                <Target className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#722F37]">Visi Laboratorium</h3>
            </div>
            <p className="text-xs sm:text-[13px] text-[#722F37]/85 leading-relaxed">
              Menjadi pusat riset dan inkubasi talenta arsitektur sistem enterprise yang bereputasi internasional, unggul dalam integrasi rantai proses bisnis digital, tata kelola teknologi enterprise, dan kecerdasan analitik proses transaksional skala besar pada tahun 2030.
            </p>
          </div>

          {/* Mission */}
          <div className="relative group p-5 sm:p-6 rounded-2xl bg-white/75 border border-[#722F37]/20 hover:border-[#722F37]/50 transition-all duration-300 shadow-sm">
            <div className="flex items-center gap-3 mb-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#722F37] border border-[#722F37]/30 flex items-center justify-center shrink-0 text-[#EFDFBB]">
                <Award className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#722F37]">Misi Laboratorium</h3>
            </div>
            <ul className="text-xs sm:text-[13px] text-[#722F37]/85 space-y-1.5">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#722F37] mt-1.5 shrink-0" />
                <span>Menyelenggarakan asistensi praktikum komprehensif berstandar industri dengan teknologi ERP, TOGAF, dan Process Mining.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#722F37] mt-1.5 shrink-0" />
                <span>Mendorong riset terapan kolaboratif antara sivitas akademika dengan industri nasional dan institusi pemerintahan.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#722F37] mt-1.5 shrink-0" />
                <span>Mencetak asisten laboratorium dan lulusan yang memiliki sertifikasi profesional di bidang Enterprise Architecture dan ERP.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Lab Uniform / Jacket Philosophy Callout */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#722F37] text-[#EFDFBB] border border-[#722F37] shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 relative z-10">
            <div className="w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-xl bg-[#FAF5EA] border border-[#EFDFBB]/40 flex items-center justify-center shrink-0 shadow-md p-2">
              <img
                src="/images/lse-logo.png"
                alt="Logo Resmi Laboratory of System Enterprise"
                className="w-full h-full object-contain drop-shadow-sm"
              />
            </div>
            <div className="space-y-1.5 flex-1 text-center sm:text-left">
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-white/20 border border-white/30 text-[10px] font-semibold tracking-wider text-[#EFDFBB]">
                FILOSOFI IDENTITAS RESMI
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#EFDFBB]">
                Identitas Laboratory of System Enterprise: Integritas &amp; Kolaborasi
              </h3>
              <p className="text-xs sm:text-[13px] text-[#EFDFBB]/90 leading-relaxed">
                Identitas resmi laboratorium mengusung palet warna kehormatan:
                <strong className="text-white"> Deep Wine (#722F37)</strong> melambangkan integritas, keteguhan analisis, dan profesionalisme dalam merancang sistem enterprise;
                aksen <strong className="text-white">Dutch White (#EFDFBB)</strong> merefleksikan keterbukaan kolaborasi akademik dan fondasi arsitektur sistem yang bersih.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
