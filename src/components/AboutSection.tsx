"use client";

import * as React from "react";
import { Server, ShieldCheck, Target, Award, Database, Network, Sparkles, Shirt } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="tentang-lab" className="py-24 bg-gradient-to-b from-[#0F0708] via-[#160B0D] to-[#0F0708] relative overflow-hidden">
      {/* Decorative subtle background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#722F37_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/50 border border-[#D8C398]/30 text-xs font-semibold text-[#EFDFBB] tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D8C398]" />
            PROFIL LABORATORIUM & FILOSOFI
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#EFDFBB] tracking-tight mb-6">
            Pusat Keunggulan Rekayasa Sistem Enterprise
          </h2>
          <p className="text-base sm:text-lg text-[#D8C398] leading-relaxed">
            Laboratory of System Enterprise (LSE) merupakan laboratorium riset dan pengajaran terdepan di Jurusan Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas. Kami mendedikasikan inovasi pada konvergensi Arsitektur Enterprise, ERP Tingkat Lanjut, dan Mining Proses Bisnis.
          </p>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Vision */}
          <div className="relative group p-8 rounded-2xl bg-[#220E12]/80 border border-[#722F37] hover:border-[#D8C398]/50 transition-all duration-300 shadow-xl shadow-black/30">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#722F37] to-[#722F37] border border-[#D8C398]/30 flex items-center justify-center mb-6 text-[#EFDFBB]">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#EFDFBB] mb-3">Visi Laboratorium</h3>
            <p className="text-sm sm:text-base text-[#D8C398] leading-relaxed">
              Menjadi pusat riset dan inkubasi talenta arsitektur sistem enterprise yang bereputasi internasional, unggul dalam integrasi rantai proses bisnis digital, tata kelola teknologi enterprise, dan kecerdasan analitik proses transaksional skala besar pada tahun 2030.
            </p>
          </div>

          {/* Mission */}
          <div className="relative group p-8 rounded-2xl bg-[#220E12]/80 border border-[#722F37] hover:border-[#D8C398]/50 transition-all duration-300 shadow-xl shadow-black/30">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#722F37] to-[#722F37] border border-[#D8C398]/30 flex items-center justify-center mb-6 text-[#EFDFBB]">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#EFDFBB] mb-3">Misi Laboratorium</h3>
            <ul className="text-sm sm:text-base text-[#D8C398] space-y-2.5">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EFDFBB] mt-2 shrink-0" />
                <span>Menyelenggarakan asistensi praktikum komprehensif berstandar industri dengan teknologi ERP, TOGAF, dan Process Mining.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EFDFBB] mt-2 shrink-0" />
                <span>Mendorong riset terapan kolaboratif antara sivitas akademika dengan industri nasional dan institusi pemerintahan.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EFDFBB] mt-2 shrink-0" />
                <span>Mencetak asisten laboratorium dan lulusan yang memiliki sertifikasi profesional di bidang Enterprise Architecture dan ERP.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Lab Uniform / Jacket Philosophy Callout */}
        <div className="mb-16 p-8 rounded-3xl bg-gradient-to-r from-[#2A0E13] via-[#36131A] to-[#2A0E13] border-2 border-[#722F37] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-[#722F37]/20 blur-3xl pointer-events-none" />
          <div className="flex flex-col lg:flex-row items-center gap-8 relative z-10">
            <div className="w-20 h-20 rounded-2xl bg-[#722F37] border border-[#D8C398]/40 flex items-center justify-center shrink-0 shadow-lg shadow-[#722F37]/50">
              <Shirt className="w-10 h-10 text-[#EFDFBB]" />
            </div>
            <div className="space-y-3 flex-1 text-center lg:text-left">
              <div className="inline-block px-3 py-1 rounded-md bg-[#722F37] border border-[#D8C398]/30 text-xs font-semibold text-[#EFDFBB]">
                FILOSOFI IDENTITAS & SERAGAM RESMI
              </div>
              <h3 className="text-2xl font-bold text-[#EFDFBB]">
                Jas Laboratorium System Enterprise: Simbol Kepemimpinan & Keteguhan
              </h3>
              <p className="text-sm sm:text-base text-[#D8C398] leading-relaxed">
                Jas resmi asisten laboratorium mengusung palet warna kehormatan: 
                <strong className="text-[#EFDFBB]"> Deep Maroon (#722F37)</strong> melambangkan integritas, keberanian intelektual, dan keteguhan analisis dalam menghadapi kompleksitas data enterprise; 
                aksen <strong className="text-[#D8C398]">Sandstone Taupe (#D8C398)</strong> merefleksikan fondasi kokoh dan kematangan arsitektur sistem; 
                serta sentuhan <strong className="text-[#EFDFBB]">Warm Cream (#EFDFBB)</strong> menyimbolkan transparansi, etika tata kelola bisnis, dan keterbukaan kolaborasi ilmiah.
              </p>
            </div>
          </div>
        </div>

        {/* Infrastructure Specs */}
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#EFDFBB] text-center mb-8">
            Infrastruktur Komputasi & Lingkungan Riset
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#220E12] border border-[#722F37] hover:border-[#D8C398]/40 transition-colors">
              <Server className="w-8 h-8 text-[#EFDFBB] mb-4" />
              <h4 className="font-bold text-[#EFDFBB] mb-2">On-Premises Hypervisor</h4>
              <p className="text-xs sm:text-sm text-[#D8C398]">
                Dual Intel Xeon Silver Cluster dengan 128GB ECC RAM dan NVMe Storage menjalankan Proxmox VE untuk sandbox ERP & DB mahasiswa.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#220E12] border border-[#722F37] hover:border-[#D8C398]/40 transition-colors">
              <Database className="w-8 h-8 text-[#EFDFBB] mb-4" />
              <h4 className="font-bold text-[#EFDFBB] mb-2">Enterprise DBMS Stack</h4>
              <p className="text-xs sm:text-sm text-[#D8C398]">
                PostgreSQL Enterprise Cluster, Redis cache, dan Google Cloud BigQuery sandbox untuk analisis dimensional data transaksional.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#220E12] border border-[#722F37] hover:border-[#D8C398]/40 transition-colors">
              <Network className="w-8 h-8 text-[#EFDFBB] mb-4" />
              <h4 className="font-bold text-[#EFDFBB] mb-2">Gigabit Isolated VLAN</h4>
              <p className="text-xs sm:text-sm text-[#D8C398]">
                Jaringan internal berkecepatan 10 Gbps dengan segmentasi VLAN terisolasi khusus simulasi serangan dan throughput stress-test ERP.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#220E12] border border-[#722F37] hover:border-[#D8C398]/40 transition-colors">
              <ShieldCheck className="w-8 h-8 text-[#EFDFBB] mb-4" />
              <h4 className="font-bold text-[#EFDFBB] mb-2">License Academic Tier</h4>
              <p className="text-xs sm:text-sm text-[#D8C398]">
                Akses lisensi pendidikan resmi SAP University Alliances, Celonis Academic Alliance, Camunda, dan ArchiMate Toolset.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
