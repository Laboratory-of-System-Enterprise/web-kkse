"use client";

import * as React from "react";
import { Cpu, ArrowUp, Github, Instagram, Linkedin, Globe, Shield } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#FAF5EA] border-t-2 border-[#722F37]/20 text-[#722F37] text-xs pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#722F37]/15">
          {/* Col 1 & 2: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white/90 border border-[#722F37]/20 flex items-center justify-center p-1.5 shadow-sm">
                <img
                  src="/images/lse-logo.png"
                  alt="Logo Laboratory of System Enterprise"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-[#722F37] block">
                  LABORATORY OF SYSTEM ENTERPRISE
                </span>
                <span className="text-[11px] text-[#722F37]/75 tracking-wide font-medium">
                  Sistem Informasi • FTI • Universitas Andalas
                </span>
              </div>
            </div>

            <p className="text-xs text-[#722F37]/85 leading-relaxed pr-4">
              Laboratorium riset dan pendidikan terkemuka dalam bidang Arsitektur Enterprise, Rekayasa Solusi ERP, Pemodelan BPMN 2.0, serta Process Mining transaksional enterprise.
            </p>

            {/* Brand Color Tribute Indicator */}
            <div className="pt-2">
              <span className="text-[10px] uppercase tracking-wider text-[#722F37]/70 font-bold block mb-2">
                Palet Identitas Resmi LSE:
              </span>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-white border border-[#722F37]/20 shadow-xs">
                  <span className="w-3 h-3 rounded-full bg-[#EFDFBB] border border-[#722F37]/30" />
                  <span className="text-[10px] font-mono font-bold text-[#722F37]">Dutch White (#EFDFBB)</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-white border border-[#722F37]/20 shadow-xs">
                  <span className="w-3 h-3 rounded-full bg-[#722F37]" />
                  <span className="text-[10px] font-mono font-bold text-[#722F37]">Wine (#722F37)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#722F37]">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2">
              <li><a href="#tentang-lab" className="hover:text-[#582229] hover:underline transition-colors">Tentang Laboratorium</a></li>
              <li><a href="#riset-klaster" className="hover:text-[#582229] hover:underline transition-colors">Klaster Keilmuan</a></li>
              <li><a href="#kegiatan-lab" className="hover:text-[#582229] hover:underline transition-colors">Agenda & Kegiatan</a></li>
              <li><a href="#modul-praktikum" className="hover:text-[#582229] hover:underline transition-colors">Modul & Silabus Praktikum</a></li>
              <li><a href="#proyek" className="hover:text-[#582229] hover:underline transition-colors">Portofolio Proyek Terapan</a></li>
              <li><a href="#tim-asisten" className="hover:text-[#582229] hover:underline transition-colors">Tim Asisten & Alumni</a></li>
            </ul>
          </div>

          {/* Col 4: Keilmuan & Sertifikasi */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#722F37]">
              Standar & Aliansi
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#722F37]" />
                <span className="font-medium">TOGAF 10 Certified Curriculum</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#722F37]" />
                <span className="font-medium">SAP University Alliances Member</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#722F37]" />
                <span className="font-medium">Celonis Academic Alliance Partner</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#722F37]" />
                <span className="font-medium">Camunda Certified BPMN 2.0</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#722F37]" />
                <span className="font-medium">Akreditasi Unggul LAM INFOKOM</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Sistem & Status */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#722F37]">
              Status Infrastruktur
            </h4>
            <div className="p-3.5 rounded-xl bg-white/80 border border-[#722F37]/20 space-y-2 shadow-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-bold text-[11px] text-[#722F37]">Proxmox Cluster: Operational</span>
              </div>
              <p className="text-[10px] text-[#722F37]/75 font-medium">
                Uptime: 99.98% • Latency: 4ms
              </p>
              <p className="text-[10px] text-[#722F37]/75 font-medium">
                Next.js Fullstack Serverless API: Active
              </p>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://github.com/Laboratory-of-System-Enterprise/web-kkse"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-[#722F37]/20 hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#EFDFBB] flex items-center justify-center text-[#722F37] transition-all shadow-xs"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-[#722F37]/20 hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#EFDFBB] flex items-center justify-center text-[#722F37] transition-all shadow-xs"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-[#722F37]/20 hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#EFDFBB] flex items-center justify-center text-[#722F37] transition-all shadow-xs"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <button
                onClick={scrollToTop}
                className="ml-auto p-2 rounded-lg bg-[#722F37] hover:bg-[#582229] text-[#EFDFBB] transition-colors shadow-sm"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#722F37]/75 font-medium">
          <p>© {new Date().getFullYear()} Laboratory of System Enterprise (LSE). Seluruh Hak Cipta Dilindungi.</p>
          <p>Departemen Sistem Informasi • Fakultas Teknologi Informasi • Universitas Andalas</p>
        </div>
      </div>
    </footer>
  );
}
