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
    <section id="riset-klaster" className="py-24 bg-[#0F0708] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/50 border border-[#D8C398]/30 text-xs font-semibold text-[#EFDFBB] tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D8C398]" />
            KLASTER KEILMUAN UTAMA
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#EFDFBB] tracking-tight mb-6">
            Riset Strategis & Rekayasa Enterprise
          </h2>
          <p className="text-base sm:text-lg text-[#D8C398] leading-relaxed">
            Laboratorium kami menyatukan 4 pilar kompetensi utama yang selaras dengan kebutuhan transformasi digital industri global dan kurikulum mutakhir Sistem Informasi.
          </p>
        </div>

        {/* Track Navigation Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {tracks.map((track) => {
            const Icon = track.icon;
            const isActive = activeTab === track.id;
            return (
              <button
                key={track.id}
                onClick={() => setActiveTab(track.id)}
                className={`p-4 rounded-2xl text-left border transition-all duration-300 flex items-start gap-3.5 ${
                  isActive
                    ? "bg-gradient-to-br from-[#722F37] to-[#722F37] border-[#D8C398] shadow-lg shadow-[#722F37]/50 scale-[1.02]"
                    : "bg-[#220E12]/60 border-[#722F37]/60 hover:bg-[#220E12] hover:border-[#722F37]"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                    isActive
                      ? "bg-[#722F37] border-[#EFDFBB] text-[#EFDFBB]"
                      : "bg-[#160B0D] border-[#722F37] text-[#D8C398]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`text-sm font-bold line-clamp-1 ${isActive ? "text-[#EFDFBB]" : "text-[#D8C398]"}`}>
                    {track.name}
                  </h4>
                  <p className="text-[11px] text-[#D8C398]/80 line-clamp-1 mt-0.5">
                    {track.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Track Detailed Panel */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#160B0D] border-2 border-[#722F37] shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            {/* Left Column: Description & Deliverables */}
            <div className="space-y-6 flex-1">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#722F37] border border-[#D8C398]/40 flex items-center justify-center text-[#EFDFBB]">
                  {React.createElement(selectedTrack.icon, { className: "w-6 h-6" })}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#EFDFBB]">{selectedTrack.name}</h3>
                  <p className="text-xs sm:text-sm text-[#D8C398]">{selectedTrack.subtitle}</p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#D8C398] leading-relaxed">
                {selectedTrack.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#EFDFBB] mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D8C398]" />
                  Luaran & Deliverable Utama
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedTrack.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#220E12] border border-[#722F37] text-xs text-[#EFDFBB] flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D8C398] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Tech Stack & Research Topics */}
            <div className="w-full lg:w-96 space-y-6 bg-[#220E12]/80 p-6 rounded-2xl border border-[#722F37]">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#EFDFBB] mb-3">
                  Teknologi & Toolset
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTrack.techStack.map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-[#722F37]/50 border border-[#D8C398]/30 text-xs font-medium text-[#EFDFBB]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#3A1218]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#EFDFBB] mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#D8C398]" />
                  Contoh Topik Skripsi & Riset
                </h4>
                <ul className="space-y-2 text-xs text-[#D8C398]">
                  {selectedTrack.researchTopics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#EFDFBB] font-bold">›</span>
                      <span>{topic}</span>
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
