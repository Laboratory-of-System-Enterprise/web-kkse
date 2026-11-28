"use client";

import * as React from "react";
import { Database, Workflow, CheckCircle2, Terminal, BookOpen } from "lucide-react";

interface PracticumCourse {
  id: string;
  code: string;
  name: string;
  englishName: string;
  icon: React.ElementType;
  focus: string;
  software: string[];
  description: string;
  topics: string[];
  outcomes: string[];
}

const practicumCourses: PracticumCourse[] = [
  {
    id: "erp",
    code: "PRAKTIKUM 01",
    name: "Enterprise Resource Planning (ERP)",
    englishName: "Integrated Enterprise Systems Practicum",
    icon: Database,
    focus: "Integrasi Proses Bisnis Lintas Fungsi & Konfigurasi Modul ERP",
    software: ["Odoo Enterprise / Community", "SAP S/4HANA", "PostgreSQL"],
    description:
      "Praktikum yang membekali mahasiswa Sistem Informasi dengan pemahaman praktis mengenai cara kerja, konfigurasi, dan integrasi modul-modul inti ERP dalam menyatukan aliran data bisnis perusahaan secara real-time.",
    topics: [
      "Pengenalan Arsitektur Sistem ERP & Konfigurasi Master Data",
      "Siklus Procure-to-Pay (Purchasing, Penerimaan Barang & Invoicing Vendor)",
      "Manajemen Inventori, Multi-Gudang & Pergerakan Stok",
      "Siklus Order-to-Cash (Sales Order, CRM, Delivery & Penagihan)",
      "Manajemen Produksi (Bill of Materials & Manufacturing Order)",
      "Integrasi Modul Akuntansi Keuangan & Pelaporan Transaksional",
    ],
    outcomes: [
      "Mampu mengonfigurasi alur bisnis end-to-end di dalam platform ERP",
      "Memahami keterkaitan transaksi antar-departemen terhadap buku besar keuangan",
      "Mampu menyusun skenario implementasi ERP sesuai kebutuhan proses bisnis organisasi",
    ],
  },
  {
    id: "mpb",
    code: "PRAKTIKUM 02",
    name: "Manajemen Proses Bisnis (MPB)",
    englishName: "Business Process Management Practicum",
    icon: Workflow,
    focus: "Pemodelan BPMN 2.0, Analisis Bottleneck & Rekayasa Ulang Proses",
    software: ["Bizagi Modeler", "Camunda BPMN 2.0", "Process Simulation Tools"],
    description:
      "Praktikum yang melatih mahasiswa dalam mengidentifikasi, memodelkan, menganalisis, dan mengoptimalkan proses bisnis organisasi menggunakan standar notasi BPMN 2.0 untuk meningkatkan efisiensi operasional.",
    topics: [
      "Konsep Dasar Manajemen Proses Bisnis & Siklus Hidup BPM (BPM Lifecycle)",
      "Pemodelan Proses Bisnis Standar Menggunakan Notasi BPMN 2.0 (Pools, Lanes, Events, Gateways)",
      "Kolaborasi Proses & Orkestrasi Alur Kerja Antar-Unit Organisasi",
      "Pemetaan & Analisis Proses Eksisting (As-Is) serta Identifikasi Bottleneck",
      "Perancangan Ulang Proses Bisnis Target (To-Be) & Analisis Nilai Tambah",
      "Simulasi Kinerja Proses Bisnis (Waktu Siklus, Utilisasi Sumber Daya & Efisiensi)",
    ],
    outcomes: [
      "Mampu memodelkan proses bisnis kompleks secara bebas error sesuai standar BPMN 2.0",
      "Mampu menemukan titik inefisiensi pada proses berjalan (As-Is)",
      "Mampu merancang dan memvalidasi rekomendasi perbaikan proses bisnis (To-Be)",
    ],
  },
];

export default function PracticumModules() {
  const [activeId, setActiveId] = React.useState<string>("erp");
  const activeCourse = practicumCourses.find((c) => c.id === activeId) || practicumCourses[0];

  return (
    <section
      id="modul-praktikum"
      className="relative border-b border-[#722F37]/15 bg-[#EFDFBB] py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#722F37]/65">
            Praktikum Laboratorium
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#722F37]">
            Praktikum yang Diampu
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#722F37]/80">
            Laboratory of System Enterprise mengampu dua praktikum utama di Jurusan Sistem Informasi
            Universitas Andalas: <strong>Enterprise Resource Planning (ERP)</strong> dan{" "}
            <strong>Manajemen Proses Bisnis (MPB)</strong>.
          </p>
        </div>

        {/* 2 Primary Practicum Selector Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {practicumCourses.map((course) => {
            const Icon = course.icon;
            const isSelected = course.id === activeCourse.id;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setActiveId(course.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-7 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-2 border-[#722F37] bg-[#FAF5EA] shadow-lg"
                    : "border-[#722F37]/20 bg-[#FAF5EA]/65 hover:border-[#722F37]/50 hover:bg-[#FAF5EA]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-md px-3 py-1 font-mono text-xs font-bold ${
                        isSelected
                          ? "bg-[#722F37] text-[#FAF5EA]"
                          : "bg-[#722F37]/10 text-[#722F37]"
                      }`}
                    >
                      {course.code}
                    </span>
                    <div
                      className={`flex size-10 items-center justify-center rounded-xl ${
                        isSelected
                          ? "bg-[#722F37] text-[#FAF5EA]"
                          : "bg-[#722F37]/10 text-[#722F37]"
                      }`}
                    >
                      <Icon className="size-5" />
                    </div>
                  </div>

                  <h3 className="mt-5 text-xl sm:text-2xl font-extrabold tracking-tight text-[#722F37]">
                    {course.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#722F37]/60">
                    {course.englishName}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#722F37]/80">
                    {course.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-[#722F37]/15 pt-4">
                  {course.software.map((sw) => (
                    <span
                      key={sw}
                      className="rounded-md border border-[#722F37]/20 bg-[#EFDFBB]/60 px-2.5 py-1 text-[11px] font-semibold text-[#722F37]"
                    >
                      {sw}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Syllabus Panel for Selected Practicum */}
        <div className="mt-8 rounded-3xl border border-[#722F37]/25 bg-[#FAF5EA] p-8 sm:p-10 shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-[#722F37]/15 pb-6 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#722F37]/60">
                Detail Materi &amp; Capaian Praktikum
              </span>
              <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#722F37]">
                Praktikum {activeCourse.name}
              </h3>
              <p className="mt-1 text-sm text-[#722F37]/75">
                Fokus Utama: <strong className="text-[#722F37]">{activeCourse.focus}</strong>
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start rounded-xl border border-[#722F37]/20 bg-[#EFDFBB]/60 px-4 py-2.5 text-xs font-semibold text-[#722F37]">
              <Terminal className="size-4 shrink-0" />
              <span>Laboratorium Sistem Enterprise</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Pokok Bahasan (Left 7 cols) */}
            <div className="lg:col-span-7">
              <h4 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#722F37]">
                <BookOpen className="size-4" />
                Pokok Bahasan Praktikum
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {activeCourse.topics.map((topic, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 rounded-xl border border-[#722F37]/15 bg-white/80 p-3.5 text-sm text-[#722F37]"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[#722F37] font-mono text-xs font-bold text-[#FAF5EA]">
                      0{idx + 1}
                    </span>
                    <span className="font-medium leading-snug">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Capaian Kompetensi & Tools (Right 5 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#722F37]/15 bg-[#EFDFBB]/45 p-6 lg:col-span-5">
              <div>
                <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#722F37]">
                  Capaian Pembelajaran
                </h4>
                <ul className="space-y-3">
                  {activeCourse.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#722F37]/90">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#722F37]" />
                      <span className="leading-relaxed">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[#722F37]/15 pt-5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#722F37]/70">
                  Perangkat Lunak yang Digunakan
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeCourse.software.map((sw) => (
                    <span
                      key={sw}
                      className="rounded-lg bg-[#722F37] px-3 py-1.5 text-xs font-semibold text-[#FAF5EA]"
                    >
                      {sw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
