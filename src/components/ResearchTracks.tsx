"use client";

import * as React from "react";
import { Layers, Workflow, BarChart3, Database, CheckCircle2, Sparkles, BookOpen } from "lucide-react";

interface Track {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ElementType;
  description: string;
  deliverables: string[];
  techStack: string[];
  researchTopics: string[];
}

const tracks: Track[] = [
  {
    id: "ea",
    name: "Enterprise Architecture & Governance",
    subtitle: "TOGAF 10 ADM, COBIT 2019 & ArchiMate",
    icon: Layers,
    description: "Fokus pada cetak biru (blueprinting) arsitektur sistem holistik melintasi empat lapisan: Bisnis, Data, Aplikasi, dan Teknologi, guna memastikan keselarasan strategi TI dengan visi bisnis enterprise.",
    deliverables: [
      "Target Architecture Blueprint (ArchiMate 3.1)",
      "Matrix Capability & Gap Analysis",
      "Roadmap Transformasi Digital Multi-Year",
      "Kerangka Tata Kelola COBIT 2019 & Manajemen Risiko",
    ],
    techStack: ["TOGAF 10 ADM", "Archi", "Visual Paradigm", "COBIT 2019", "Sparx EA"],
    researchTopics: [
      "Agile Architecture Governance di Era Cloud-Native",
      "Pemodelan Arsitektur Mikroservis Enterprise",
      "Evaluasi Maturity Level Arsitektur TI Sektor Publik",
    ],
  },
  {
    id: "erp",
    name: "ERP & Supply Chain Engineering",
    subtitle: "SAP S/4HANA & Odoo Customization",
    icon: Database,
    description: "Eksplorasi konfigurasi modul inti ERP (Order-to-Cash, Procure-to-Pay, Inventory Valuation, Accounting) serta kustomisasi logika bisnis terdistribusi dengan framework modern.",
    deliverables: [
      "Custom Enterprise Modules (Python & Odoo)",
      "Integrasi API & Data Migration Pipeline",
      "Simulasi Multi-Warehouse Distribution Logic",
      "Automated Journal Entry & General Ledger Reconciliation",
    ],
    techStack: ["Odoo Enterprise", "SAP S/4HANA", "Python", "PostgreSQL", "Docker"],
    researchTopics: [
      "Otomasi Rekonsiliasi Rantai Pasok Berbasis Event-Driven",
      "Arsitektur ERP Terdistribusi untuk UMKM Skala Menengah",
      "Efisiensi Biaya Implementasi ERP Open-Source vs Proprietary",
    ],
  },
  {
    id: "bpmn",
    name: "BPM & Process Mining",
    subtitle: "BPMN 2.0, Camunda & Celonis Analytics",
    icon: Workflow,
    description: "Dekonstruksi proses bisnis operasional menggunakan notasi BPMN 2.0 dan analisis log transaksional nyata untuk mendeteksi bottleneck, deviasi proses, serta peluang otomatisasi cerdas (RPA).",
    deliverables: [
      "BPMN 2.0 Executable Workflows di Camunda Engine",
      "Conformance Checking & Happy Path Comparison",
      "Bottleneck & Throughput Time Heatmap",
      "RPA Trigger Logic untuk Aktivitas Repetitif",
    ],
    techStack: ["Celonis EMS", "Camunda 8", "Bizagi", "Disco", "Python Pandas"],
    researchTopics: [
      "Predictive Process Monitoring Menggunakan Machine Learning",
      "Deteksi Fraud Transaksi Finansial Melalui Process Mining",
      "Optimasi Alur Layanan Pasien Rumah Sakit Berbasis Event Logs",
    ],
  },
  {
    id: "bi",
    name: "Enterprise BI & Data Warehousing",
    subtitle: "Dimensional Modeling & Executive Analytics",
    icon: BarChart3,
    description: "Desain arsitektur data warehouse skema bintang/kepingan salju (star/snowflake schema), pipeline ELT modern, serta visualisasi indikator kinerja utama (KPI) bagi eksekutif perusahaan.",
    deliverables: [
      "Enterprise Data Warehouse Schema (Facts & Dimensions)",
      "Automated ELT Data Pipeline (dbt & Airflow)",
      "Executive Dashboard Real-Time (Power BI & Metabase)",
      "Customer Lifetime Value (CLV) & Churn Forecast",
    ],
    techStack: ["Google BigQuery", "dbt Core", "Apache Airflow", "Power BI", "SQL"],
    researchTopics: [
      "Modern Data Stack untuk Analitik Enterprise Real-Time",
      "Dimensional Modeling Terhadap Data Log ERP",
      "Executive KPI Predictive Alerting System",
    ],
  },
];

export default function ResearchTracks() {
  const [activeTab, setActiveTab] = React.useState<string>("ea");
  const selectedTrack = tracks.find((t) => t.id === activeTab) || tracks[0];

  return (
    <section className="min-h-[100dvh] flex flex-col justify-center py-8 sm:py-10 bg-gradient-to-b from-[#EFDFBB] via-[#FAF5EA] to-[#EFDFBB] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#722F37]/10 border border-[#722F37]/25 text-[11px] font-semibold text-[#722F37] tracking-wide mb-2">
            <Sparkles className="w-3 h-3 text-[#722F37]" />
            KLASTER KEILMUAN UTAMA
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#722F37] tracking-tight mb-2 leading-tight">
            Riset Strategis &amp; Rekayasa Enterprise
          </h2>
          <p className="text-xs sm:text-sm text-[#722F37]/80 leading-relaxed max-w-2xl mx-auto">
            Laboratorium kami menyatukan 4 pilar kompetensi utama yang selaras dengan kebutuhan transformasi digital industri global dan kurikulum mutakhir Sistem Informasi.
          </p>
        </div>

        {/* Track Navigation Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4 sm:mb-5">
          {tracks.map((track) => {
            const Icon = track.icon;
            const isActive = activeTab === track.id;
            return (
              <button
                key={track.id}
                onClick={() => setActiveTab(track.id)}
                className={`p-3 rounded-xl text-left border transition-all duration-300 flex items-center gap-3 ${
                  isActive
                    ? "bg-[#722F37] text-[#EFDFBB] border-[#722F37] shadow-md shadow-[#722F37]/20 scale-[1.01]"
                    : "bg-white/75 border-[#722F37]/20 hover:bg-white text-[#722F37]"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                    isActive
                      ? "bg-white/20 border-white/30 text-[#EFDFBB]"
                      : "bg-[#722F37]/10 border-[#722F37]/20 text-[#722F37]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h4 className={`text-xs sm:text-[13px] font-bold truncate ${isActive ? "text-[#EFDFBB]" : "text-[#722F37]"}`}>
                    {track.name}
                  </h4>
                  <p className={`text-[10px] truncate mt-0.5 ${isActive ? "text-[#EFDFBB]/80" : "text-[#722F37]/70"}`}>
                    {track.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Track Detailed Panel */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white/90 border border-[#722F37]/25 shadow-lg relative overflow-hidden">
          <div className="flex flex-col lg:flex-row gap-5 lg:gap-7 items-stretch">
            {/* Left Column: Description & Deliverables */}
            <div className="space-y-3.5 flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#722F37] flex items-center justify-center text-[#EFDFBB] shadow-sm shadow-[#722F37]/20 shrink-0">
                    {React.createElement(selectedTrack.icon, { className: "w-5 h-5" })}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#722F37] leading-tight">{selectedTrack.name}</h3>
                    <p className="text-[11px] sm:text-xs text-[#722F37]/75 font-semibold">{selectedTrack.subtitle}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-[#722F37]/90 leading-relaxed">
                  {selectedTrack.description}
                </p>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#722F37] mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#722F37]" />
                  Luaran &amp; Deliverable Utama
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedTrack.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-[#FAF5EA] border border-[#722F37]/20 text-[11px] sm:text-xs text-[#722F37] flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#722F37] shrink-0" />
                      <span className="font-medium leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Tech Stack & Research Topics */}
            <div className="w-full lg:w-80 space-y-4 bg-[#FAF5EA] p-4 sm:p-5 rounded-xl border border-[#722F37]/20 shadow-xs shrink-0 flex flex-col justify-between">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#722F37] mb-2">
                  Teknologi &amp; Toolset
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTrack.techStack.map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-white border border-[#722F37]/25 text-[11px] font-semibold text-[#722F37]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#722F37]/15">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#722F37] mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#722F37]" />
                  Contoh Topik Skripsi &amp; Riset
                </h4>
                <ul className="space-y-1.5 text-[11px] sm:text-xs text-[#722F37]/85">
                  {selectedTrack.researchTopics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#722F37] font-bold">›</span>
                      <span className="font-medium leading-snug">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
