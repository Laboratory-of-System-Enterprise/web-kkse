"use client";

import * as React from "react";
import { 
  Building2, 
  Workflow, 
  Cpu, 
  Database, 
  Award, 
  ChevronRight, 
  ArrowDown, 
  Users, 
  Layers, 
  CheckCircle2, 
  BarChart3, 
  ShieldCheck, 
  Terminal,
  Server
} from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

export function HeroSection({ onExploreClick, onRecruitmentClick }: HeroSectionProps) {
  const [activeTab, setActiveTab] = React.useState<"ea" | "erp" | "pm">("ea");

  const pillars = {
    ea: {
      title: "Enterprise Architecture",
      code: "TOGAF 10 • ArchiMate 3.2",
      description: "Penyelarasan strategi bisnis korporat dengan kapabilitas teknologi informasi menyeluruh melalui kerangka kerja enterprise bertaraf global.",
      metrics: [
        { label: "Framework", val: "TOGAF Standard" },
        { label: "Cakupan", val: "Bisnis, Data, Aplikasi, Teknologi" },
        { label: "Target", val: "Corporate Blueprint" },
      ],
      tags: ["Business Capability", "IT Roadmap", "Value Stream Mapping", "Governance"],
    },
    erp: {
      title: "Enterprise Resource Planning",
      code: "SAP S/4HANA • Odoo Enterprise",
      description: "Implementasi dan konfigurasi alur kerja transaksional end-to-end terintegrasi pada modul Finance, Procurement, Sales, dan Supply Chain Management.",
      metrics: [
        { label: "Partner", val: "SAP University Alliances" },
        { label: "Integrasi", val: "Cross-Functional Realtime" },
        { label: "Praktikum", val: "Modul ERP Terapan" },
      ],
      tags: ["SAP Ecosystem", "Supply Chain", "Financial Accounting", "Material Mgmt"],
    },
    pm: {
      title: "Process Mining & BPMN",
      code: "Celonis • Camunda • Signavio",
      description: "Eksplorasi data event log sistem korporat untuk rekonstruksi proses faktual, deteksi bottleneck otomatis, serta otomatisasi alur kerja cerdas.",
      metrics: [
        { label: "Platform", val: "Celonis Academic" },
        { label: "Standar", val: "BPMN 2.0 & DMN" },
        { label: "Metode", val: "Conformance & Bottleneck Check" },
      ],
      tags: ["Event Log Analytics", "Process Discovery", "Workflow Automation", "Root Cause Analysis"],
    },
  };

  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden border-b border-[#722F37]/15 bg-gradient-to-b from-[#FAF5EA] via-[#EFDFBB] to-[#FAF5EA] pt-12 pb-20">
      {/* Background ambient accents */}
      <div className="enterprise-grid-pattern absolute inset-0 opacity-25 pointer-events-none" />
      <div 
        className="pointer-events-none absolute -top-40 -left-40 size-96 rounded-full blur-[140px] opacity-20"
        style={{ background: "#722F37" }}
      />
      <div 
        className="pointer-events-none absolute top-1/3 -right-32 size-96 rounded-full blur-[160px] opacity-15"
        style={{ background: "#722F37" }}
      />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#722F37]/20 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-md mb-6">
              <span className="flex size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold tracking-wider uppercase text-[#722F37]">
                Jurusan Sistem Informasi • Room B.304
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#722F37] leading-[1.12]">
              Laboratory of <br />
              <span className="bg-gradient-to-r from-[#722F37] via-[#8C3C46] to-[#722F37] bg-clip-text text-transparent">
                System Enterprise
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#722F37]/85 font-normal leading-relaxed max-w-xl">
              Pusat keunggulan akademik, riset arsitektur korporat, dan penguasaan solusi digital terintegrasi (ERP, Process Mining, & Business Process Automation) Universitas Andalas untuk melahirkan talenta enterprise siap industri.
            </p>

            {/* Quick Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#722F37]/20 bg-white/80 px-3 py-1 text-xs font-semibold text-[#722F37] shadow-xs">
                <ShieldCheck className="size-3.5 text-[#722F37]" />
                SAP University Alliances
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#722F37]/20 bg-white/80 px-3 py-1 text-xs font-semibold text-[#722F37] shadow-xs">
                <Workflow className="size-3.5 text-[#722F37]" />
                TOGAF Standard
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#722F37]/20 bg-white/80 px-3 py-1 text-xs font-semibold text-[#722F37] shadow-xs">
                <BarChart3 className="size-3.5 text-[#722F37]" />
                Process Mining Lab
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#tentang-lab"
                onClick={(e) => { e.preventDefault(); onExploreClick?.(); }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#722F37] px-6 py-3.5 text-sm font-bold text-[#EFDFBB] shadow-lg shadow-[#722F37]/25 transition-all hover:bg-[#582229] hover:scale-[1.02] active:scale-[0.98]"
              >
                Jelajahi Profil Lab
                <ArrowDown className="size-4" />
              </a>

              <a
                href="#recruitment"
                onClick={(e) => { e.preventDefault(); onRecruitmentClick?.(); }}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#722F37]/30 bg-white/80 px-6 py-3.5 text-sm font-bold text-[#722F37] backdrop-blur-sm transition-all hover:bg-white hover:border-[#722F37] shadow-sm"
              >
                Open Recruitment Aslab
                <ChevronRight className="size-4" />
              </a>
            </div>

            {/* Stats Counter */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#722F37]/20 pt-6 max-w-lg">
              <div>
                <p className="text-2xl font-black text-[#722F37]">4</p>
                <p className="text-xs text-[#722F37]/70 font-semibold">Cluster Riset</p>
              </div>
              <div>
                <p className="text-2xl font-black text-[#722F37]">15+</p>
                <p className="text-xs text-[#722F37]/70 font-semibold">Partner Korporat</p>
              </div>
              <div>
                <p className="text-2xl font-black text-[#722F37]">500+</p>
                <p className="text-xs text-[#722F37]/70 font-semibold">Jaringan Alumni</p>
              </div>
            </div>
          </div>

          {/* Right Column: Modern Professional Enterprise Lab Station Card */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <div className="w-full max-w-[540px] rounded-3xl border-2 border-[#722F37]/25 bg-white/90 shadow-2xl backdrop-blur-xl p-6 sm:p-7 relative overflow-hidden">
              
              {/* Header of the Station */}
              <div className="flex items-center justify-between pb-5 border-b border-[#722F37]/15">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#722F37] text-[#EFDFBB] shadow-md">
                    <Building2 className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#722F37]">
                      Pilar Riset & Keunggulan
                    </h3>
                    <p className="text-xs text-[#722F37]/70 font-medium">
                      Enterprise Solutions & Academic Center
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-full bg-[#722F37]/10 px-2.5 py-1 text-[11px] font-bold text-[#722F37] border border-[#722F37]/20">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Aktif 2026/2027
                </div>
              </div>

              {/* Interactive Tabs */}
              <div className="mt-5 grid grid-cols-3 gap-2 p-1 rounded-xl bg-[#FAF5EA] border border-[#722F37]/20">
                <button
                  type="button"
                  onClick={() => setActiveTab("ea")}
                  className={`flex flex-col items-center py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "ea"
                      ? "bg-[#722F37] text-[#EFDFBB] shadow-sm"
                      : "text-[#722F37]/75 hover:text-[#722F37]"
                  }`}
                >
                  <Layers className="size-4 mb-1" />
                  <span>Architecture</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("erp")}
                  className={`flex flex-col items-center py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "erp"
                      ? "bg-[#722F37] text-[#EFDFBB] shadow-sm"
                      : "text-[#722F37]/75 hover:text-[#722F37]"
                  }`}
                >
                  <Server className="size-4 mb-1" />
                  <span>ERP & SCM</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("pm")}
                  className={`flex flex-col items-center py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "pm"
                      ? "bg-[#722F37] text-[#EFDFBB] shadow-sm"
                      : "text-[#722F37]/75 hover:text-[#722F37]"
                  }`}
                >
                  <Workflow className="size-4 mb-1" />
                  <span>Process Mining</span>
                </button>
              </div>

              {/* Tab Content Display */}
              <div className="mt-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-base font-bold text-[#722F37]">
                      {pillars[activeTab].title}
                    </h4>
                    <p className="text-xs font-mono text-[#722F37]/70 font-semibold mt-0.5">
                      {pillars[activeTab].code}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#722F37] bg-[#722F37]/10 px-2 py-0.5 rounded border border-[#722F37]/20">
                    <CheckCircle2 className="size-3 text-[#722F37]" />
                    Industri Standar
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#722F37]/85 leading-relaxed">
                  {pillars[activeTab].description}
                </p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                  {pillars[activeTab].metrics.map((m, idx) => (
                    <div 
                      key={idx}
                      className="rounded-xl border border-[#722F37]/20 bg-[#FAF5EA] p-2.5 text-left"
                    >
                      <p className="text-[10px] text-[#722F37]/70 uppercase font-bold">{m.label}</p>
                      <p className="text-xs font-bold text-[#722F37] mt-0.5">{m.val}</p>
                    </div>
                  ))}
                </div>

                {/* Tag Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {pillars[activeTab].tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="rounded-md border border-[#722F37]/20 bg-[#FAF5EA] px-2.5 py-1 text-[10px] font-semibold text-[#722F37]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Station Footer Note */}
              <div className="mt-6 pt-4 border-t border-[#722F37]/15 flex items-center justify-between text-xs text-[#722F37]/70">
                <div className="flex items-center gap-2">
                  <Terminal className="size-3.5 text-[#722F37]" />
                  <span className="font-mono text-[11px] font-medium">Laboratory Server Cluster • Room B.304</span>
                </div>
                <span className="font-bold text-[#722F37] text-[11px]">
                  Unand SI
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;
