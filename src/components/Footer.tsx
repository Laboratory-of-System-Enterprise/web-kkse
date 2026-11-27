"use client";

import * as React from "react";
import { Cpu, ArrowUp, Github, Instagram, Linkedin, Globe, Shield } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A0405] border-t border-[#3A1218] text-[#D8C398] text-xs pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#220E12]">
          {/* Col 1 & 2: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#722F37] border border-[#D8C398]/30 flex items-center justify-center text-[#EFDFBB]">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-[#EFDFBB] block">
                  LABORATORY OF SYSTEM ENTERPRISE
                </span>
                <span className="text-[11px] text-[#D8C398] tracking-wide">
                  Sistem Informasi • FTI • Universitas Andalas
                </span>
              </div>
            </div>

            <p className="text-xs text-[#D8C398]/90 leading-relaxed pr-4">
              Laboratorium riset dan pendidikan terkemuka dalam bidang Arsitektur Enterprise, Rekayasa Solusi ERP, Pemodelan BPMN 2.0, serta Process Mining transaksional enterprise.
            </p>

            {/* Brand Color Tribute Indicator */}
            <div className="pt-2">
              <span className="text-[10px] uppercase tracking-wider text-[#D8C398]/70 font-semibold block mb-2">
                Palet Identitas Resmi LSE:
              </span>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#160B0D] border border-[#3A1218]">
                  <span className="w-3 h-3 rounded-full bg-[#722F37]" />
                  <span className="text-[10px] font-mono text-[#EFDFBB]">#722F37</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#160B0D] border border-[#3A1218]">
                  <span className="w-3 h-3 rounded-full bg-[#722F37]" />
                  <span className="text-[10px] font-mono text-[#EFDFBB]">#722F37</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#160B0D] border border-[#3A1218]">
                  <span className="w-3 h-3 rounded-full bg-[#D8C398]" />
                  <span className="text-[10px] font-mono text-[#D8C398]">#D8C398</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#160B0D] border border-[#3A1218]">
                  <span className="w-3 h-3 rounded-full bg-[#EFDFBB]" />
                  <span className="text-[10px] font-mono text-[#EFDFBB]">#EFDFBB</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#EFDFBB]">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2">
              <li><a href="#tentang-lab" className="hover:text-[#EFDFBB] transition-colors">Tentang Laboratorium</a></li>
              <li><a href="#riset-klaster" className="hover:text-[#EFDFBB] transition-colors">Klaster Keilmuan</a></li>
              <li><a href="#modul-praktikum" className="hover:text-[#EFDFBB] transition-colors">Modul & Silabus Praktikum</a></li>
              <li><a href="#proyek" className="hover:text-[#EFDFBB] transition-colors">Portofolio Proyek Terapan</a></li>
              <li><a href="#tim-asisten" className="hover:text-[#EFDFBB] transition-colors">Tim Asisten & Alumni</a></li>
              <li><a href="#recruitment" className="hover:text-[#EFDFBB] transition-colors">Open Recruitment</a></li>
            </ul>
          </div>

          {/* Col 4: Keilmuan & Sertifikasi */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#EFDFBB]">
              Standar & Aliansi
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-[#D8C398]" />
                <span>TOGAF 10 Certified Curriculum</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-[#D8C398]" />
                <span>SAP University Alliances Member</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-[#D8C398]" />
                <span>Celonis Academic Alliance Partner</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-[#D8C398]" />
                <span>Camunda Certified BPMN 2.0</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-[#D8C398]" />
                <span>Akreditasi Unggul LAM INFOKOM</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Sistem & Status */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#EFDFBB]">
              Status Infrastruktur
            </h4>
            <div className="p-3.5 rounded-xl bg-[#160B0D] border border-[#3A1218] space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold text-[11px] text-[#EFDFBB]">Proxmox Cluster: Operational</span>
              </div>
              <p className="text-[10px] text-[#D8C398]/70">
                Uptime: 99.98% • Latency: 4ms
              </p>
              <p className="text-[10px] text-[#D8C398]/70">
                Next.js Fullstack Serverless API: Active
              </p>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://github.com/Laboratory-of-System-Enterprise/web-kkse"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#160B0D] border border-[#3A1218] hover:border-[#D8C398] flex items-center justify-center text-[#D8C398] hover:text-[#EFDFBB] transition-colors"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#160B0D] border border-[#3A1218] hover:border-[#D8C398] flex items-center justify-center text-[#D8C398] hover:text-[#EFDFBB] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#160B0D] border border-[#3A1218] hover:border-[#D8C398] flex items-center justify-center text-[#D8C398] hover:text-[#EFDFBB] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <button
                onClick={scrollToTop}
                className="ml-auto p-2 rounded-lg bg-[#722F37] hover:bg-[#722F37] border border-[#D8C398]/30 text-[#EFDFBB] transition-colors"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#D8C398]/70">
          <p>© {new Date().getFullYear()} Laboratory of System Enterprise (LSE). Seluruh Hak Cipta Dilindungi.</p>
          <p>Departemen Sistem Informasi • Fakultas Teknologi Informasi • Universitas Andalas</p>
        </div>
      </div>
    </footer>
  );
}
