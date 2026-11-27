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
    <section className="relative min-h-[90vh] w-full overflow-hidden border-b border-lse-sand/30 bg-gradient-to-b from-lse-cream-light via-[#FAF6F0] to-lse-cream/40 dark:from-[#110507] dark:via-[#19080B] dark:to-[#150608] pt-12 pb-20">
      {/* Background ambient accents */}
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
          
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-lse-sand/50 bg-white/70 dark:bg-lse-night-surface/80 px-3.5 py-1.5 shadow-sm backdrop-blur-md mb-6">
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
              Pusat keunggulan akademik, riset arsitektur korporat, dan penguasaan solusi digital terintegrasi (ERP, Process Mining, & Business Process Automation) Universitas Andalas untuk melahirkan talenta enterprise siap industri.
            </p>

            {/* Quick Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-lse-maroon-rich/20 bg-lse-maroon-rich/5 dark:bg-lse-maroon-rich/20 px-3 py-1 text-xs font-medium text-lse-maroon-deep dark:text-lse-sand">
                <ShieldCheck className="size-3.5 text-lse-maroon-rich dark:text-lse-sand" />
                SAP University Alliances
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-lse-sand/40 bg-white/60 dark:bg-lse-night-card px-3 py-1 text-xs font-medium text-foreground">
                <Workflow className="size-3.5 text-amber-600 dark:text-amber-400" />
                TOGAF Standard
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-lse-sand/40 bg-white/60 dark:bg-lse-night-card px-3 py-1 text-xs font-medium text-foreground">
                <BarChart3 className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                Process Mining Lab
              </span>
            </div>

            {/* CTA Buttons */}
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
                className="inline-flex items-center gap-2 rounded-xl border border-lse-sand/60 bg-white/60 dark:bg-white/5 px-6 py-3.5 text-sm font-semibold text-lse-maroon-deep dark:text-lse-cream backdrop-blur-sm transition-all hover:bg-lse-sand/20 hover:border-lse-maroon-rich"
              >
                Open Recruitment Aslab
                <ChevronRight className="size-4" />
              </a>
            </div>

            {/* Stats Counter */}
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

          {/* Right Column: Modern Professional Enterprise Lab Station Card */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <div className="w-full max-w-[540px] rounded-3xl border border-lse-sand/40 bg-white/80 dark:bg-lse-night-card/90 shadow-2xl backdrop-blur-xl p-6 sm:p-7 relative overflow-hidden">
              
              {/* Header of the Station */}
              <div className="flex items-center justify-between pb-5 border-b border-lse-sand/30">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-lse-maroon-deep to-lse-maroon-rich text-lse-cream shadow-md">
                    <Building2 className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      Pilar Riset & Keunggulan
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Enterprise Solutions & Academic Center
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Aktif 2026/2027
                </div>
              </div>

              {/* Interactive Tabs */}
              <div className="mt-5 grid grid-cols-3 gap-2 p-1 rounded-xl bg-lse-cream/60 dark:bg-black/30 border border-lse-sand/30">
                <button
                  type="button"
                  onClick={() => setActiveTab("ea")}
                  className={`flex flex-col items-center py-2 px-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "ea"
                      ? "bg-lse-maroon-deep text-lse-cream shadow-sm"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  <Layers className="size-4 mb-1" />
                  <span>Architecture</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("erp")}
                  className={`flex flex-col items-center py-2 px-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "erp"
                      ? "bg-lse-maroon-deep text-lse-cream shadow-sm"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  <Server className="size-4 mb-1" />
                  <span>ERP & SCM</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("pm")}
                  className={`flex flex-col items-center py-2 px-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "pm"
                      ? "bg-lse-maroon-deep text-lse-cream shadow-sm"
                      : "text-foreground/70 hover:text-foreground"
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
                    <h4 className="text-base font-bold text-lse-maroon-deep dark:text-lse-cream">
                      {pillars[activeTab].title}
                    </h4>
                    <p className="text-xs font-mono text-muted-foreground mt-0.5">
                      {pillars[activeTab].code}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/50">
                    <CheckCircle2 className="size-3" />
                    Industri Standar
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-foreground/80 dark:text-lse-sand-light leading-relaxed">
                  {pillars[activeTab].description}
                </p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                  {pillars[activeTab].metrics.map((m, idx) => (
                    <div 
                      key={idx}
                      className="rounded-xl border border-lse-sand/30 bg-white/60 dark:bg-black/20 p-2.5 text-left"
                    >
                      <p className="text-[10px] text-muted-foreground uppercase font-medium">{m.label}</p>
                      <p className="text-xs font-bold text-foreground mt-0.5">{m.val}</p>
                    </div>
                  ))}
                </div>

                {/* Tag Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {pillars[activeTab].tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="rounded-md border border-lse-sand/30 bg-lse-sand/15 dark:bg-lse-sand/10 px-2.5 py-1 text-[10px] font-medium text-foreground/80"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Station Footer Note */}
              <div className="mt-6 pt-4 border-t border-lse-sand/30 flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Terminal className="size-3.5 text-lse-maroon-rich dark:text-lse-sand" />
                  <span className="font-mono text-[11px]">Laboratory Server Cluster • Room B.304</span>
                </div>
                <span className="font-semibold text-lse-maroon-deep dark:text-lse-cream text-[11px]">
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
