"use client";

import * as React from "react";
import { Workflow, Database, CheckCircle2, BookOpen } from "lucide-react";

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
    id: "erp",
    name: "Enterprise Resource Planning (ERP)",
    subtitle: "SAP S/4HANA, Odoo & Integrasi Sistem",
    icon: Database,
    description:
      "Pendalaman konsep, konfigurasi, serta integrasi modul inti ERP (Procure-to-Pay, Order-to-Cash, Inventory & Multi-Warehouse, Manufacturing, dan Accounting) untuk menyatukan aliran data operasional perusahaan secara real-time.",
    deliverables: [
      "Konfigurasi Alur Bisnis End-to-End (Odoo & SAP)",
      "Integrasi Modul Pembelian, Penjualan, Gudang & Akuntansi",
      "Simulasi Multi-Warehouse Distribution & MRP",
      "Kustomisasi Modul Enterprise (Python & Odoo Framework)",
    ],
    techStack: ["Odoo ERP", "SAP S/4HANA", "Python", "PostgreSQL", "Docker"],
    researchTopics: [
      "Optimalisasi Integrasi Modul Inventori dan Akuntansi pada Sistem ERP",
      "Implementasi & Kustomisasi ERP Open-Source untuk Skala UMKM",
      "Evaluasi Efisiensi Operasional Pasca-Implementasi ERP",
    ],
  },
  {
    id: "mpb",
    name: "Manajemen Proses Bisnis (MPB)",
    subtitle: "BPMN 2.0, Analisis As-Is/To-Be & Process Mining",
    icon: Workflow,
    description:
      "Dekonstruksi, pemodelan, evaluasi, dan rekayasa ulang proses bisnis operasional menggunakan standar notasi BPMN 2.0 serta analisis event log untuk menemukan bottleneck, aktivitas non-value-added, dan peluang perbaikan proses.",
    deliverables: [
      "Model Proses Bisnis Terstandar BPMN 2.0 (Pools, Lanes & Gateways)",
      "Pemetaan Proses Eksisting (As-Is) & Identifikasi Bottleneck",
      "Perancangan Proses Bisnis Target (To-Be) & Analisis Nilai Tambah",
      "Simulasi Kinerja Siklus Waktu & Pemanfaatan Sumber Daya",
    ],
    techStack: ["Bizagi Modeler", "Camunda 8", "Celonis EMS", "Disco", "BPMN 2.0"],
    researchTopics: [
      "Rekayasa Ulang Proses Bisnis Layanan Organisasi Menggunakan BPMN 2.0",
      "Identifikasi Bottleneck & Deviasi Proses Melalui Process Mining Event Logs",
      "Simulasi Efisiensi Waktu Siklus Alur Kerja Bisnis",
    ],
  },
];

export default function ResearchTracks() {
  const [activeTab, setActiveTab] = React.useState<string>("erp");
  const selectedTrack = tracks.find((t) => t.id === activeTab) || tracks[0];

  return (
    <section className="min-h-[100dvh] flex flex-col justify-center py-8 sm:py-10 bg-gradient-to-b from-[#EFDFBB] via-[#FAF5EA] to-[#EFDFBB] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
            Fokus Keilmuan Utama
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#722F37] tracking-tight mb-2 leading-tight">
            Riset Strategis ERP &amp; Manajemen Proses Bisnis
          </h2>
          <p className="text-xs sm:text-sm text-[#722F37]/80 leading-relaxed max-w-2xl mx-auto">
            Laboratorium kami mendalami dua pilar keilmuan utama yang menjadi fondasi operasional organisasi modern: Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis (MPB).
          </p>
        </div>

        {/* Track Navigation Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto gap-3 mb-4 sm:mb-5">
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
