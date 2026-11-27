"use client";

import * as React from "react";
import DishOrbitCarousel, { Dish } from "@/components/ui/dish-orbit-carousel";
import { Sparkles, Calendar, Award, ChevronRight } from "lucide-react";

const lseActivities: Dish[] = [
  {
    title: "Workshop Strategis",
    subtitle: "TOGAF 10 & ArchiMate",
    eyebrow: "AGENDA UNGGULAN LSE • WORKSHOP #01",
    label: "Workshop TOGAF 10",
    image: "/images/activities/activity-togaf.svg",
    alt: "Workshop Enterprise Architecture TOGAF 10",
    rating: 4.9,
    chef: "Umar Abdullah Azzam",
    kitchen: "Lead Enterprise Architect • Room B.304",
    description: "Pelatihan komprehensif pemodelan arsitektur enterprise standar global bersama praktisi korporat dan instruktur bersertifikasi TOGAF 10.",
    likes: 184,
    ingredients: [
      "TOGAF Standard 10",
      "ArchiMate 3.2",
      "Business Capability",
      "IT Roadmap Blueprint",
      "Sertifikasi Kompetensi",
      "Studi Kasus Korporat"
    ],
    accent: "#722F37"
  },
  {
    title: "Bootcamp Praktikal",
    subtitle: "SAP S/4HANA & Odoo",
    eyebrow: "AGENDA UNGGULAN LSE • BOOTCAMP #02",
    label: "ERP S/4HANA Bootcamp",
    image: "/images/activities/activity-erp.svg",
    alt: "Bootcamp ERP SAP S/4HANA & Odoo Enterprise",
    rating: 4.9,
    chef: "Siti Rahma Azzahra",
    kitchen: "Kadiv ERP Implementation • SAP Alliances",
    description: "Simulasi alur transaksi bisnis lintas fungsi terintegrasi secara realtime: Procurement, Material Management, Sales, dan Financial Accounting.",
    likes: 215,
    ingredients: [
      "SAP S/4HANA Logistics",
      "Odoo 17 Enterprise",
      "Supply Chain Mgmt",
      "Financial Ledger",
      "Database Transaksional",
      "Real-Case Business Flow"
    ],
    accent: "#8C3C46"
  },
  {
    title: "Analitik Proses",
    subtitle: "Celonis & BPMN 2.0",
    eyebrow: "AGENDA UNGGULAN LSE • HACKFEST #03",
    label: "Process Mining Hackfest",
    image: "/images/activities/activity-mining.svg",
    alt: "Process Mining Hackfest Celonis & Camunda",
    rating: 4.8,
    chef: "Fadhil Muhammad Rizky",
    kitchen: "Kadiv BPMN & Process Mining • Celonis Alliance",
    description: "Eksplorasi data event log sistem korporat untuk rekonstruksi alur proses faktual, deteksi bottleneck otomatis, serta eksekusi workflow BPMN 2.0.",
    likes: 196,
    ingredients: [
      "Celonis EMS",
      "Camunda 8 BPMN",
      "Event Log Extraction",
      "Process Discovery",
      "Conformance Check",
      "Root Cause Analytics"
    ],
    accent: "#582229"
  },
  {
    title: "Kunjungan Industri",
    subtitle: "Enterprise Benchmark",
    eyebrow: "AGENDA UNGGULAN LSE • EKSKURSI #04",
    label: "Industrial Study Visit",
    image: "/images/activities/activity-visit.svg",
    alt: "Kunjungan Industri dan Studi Banding Arsitektur TI",
    rating: 5.0,
    chef: "Daffa Anaqi Ali",
    kitchen: "Koordinator Asisten • Kemitraan Eksternal",
    description: "Kunjungan riset dan studi banding tata kelola sistem enterprise langsung ke pusat operasional BUMN dan perusahaan multinasional mitra LSE.",
    likes: 242,
    ingredients: [
      "Studi Banding Korporat",
      "Kemitraan Industri",
      "Executive Talk Session",
      "Data Center Inspection",
      "Alumni Networking",
      "Inkubasi Magang Kerja"
    ],
    accent: "#A74B56"
  },
  {
    title: "Inaugurasi Korps",
    subtitle: "Serah Terima Jas Lab",
    eyebrow: "AGENDA UNGGULAN LSE • TRADISI #05",
    label: "Inaugurasi Asisten LSE",
    image: "/images/activities/activity-inauguration.svg",
    alt: "Inaugurasi Korps dan Serah Terima Jas Lab LSE",
    rating: 5.0,
    chef: "Dewan Pembina & Asisten Senior",
    kitchen: "Sekretariat Laboratorium B.304",
    description: "Pengukuhan resmi asisten laboratorium generasi baru, penyematan jas seragam kebanggaan berkerah wine LSE, dan peresmian kartu identitas RFID.",
    likes: 310,
    ingredients: [
      "Penyematan Jas LSE",
      "Sumpah Asisten Lab",
      "Penetapan ID Badge",
      "Pemberian Kode Asisten",
      "Corps Gathering",
      "Annual Roadmap Release"
    ],
    accent: "#4E1D23"
  }
];

export default function ActivitiesSection() {
  const handleDocumentation = (item: Dish, index: number) => {
    const el = document.getElementById("modul-praktikum");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleRegister = (item: Dish, index: number) => {
    const el = document.getElementById("recruitment");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="kegiatan-lab" className="relative bg-gradient-to-b from-[#FAF5EA] via-[#EFDFBB] to-[#FAF5EA] border-b border-[#722F37]/15">
      {/* Section Header */}
      <div className="pt-20 pb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 border border-[#722F37]/25 text-xs font-semibold text-[#722F37] tracking-wide mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#722F37]" />
          AGENDA & AKTIVITAS LABORATORIUM
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#722F37] tracking-tight mb-4">
          Dinamika Kegiatan & Eksplorasi Riset
        </h2>
        <p className="text-base sm:text-lg text-[#722F37]/80 leading-relaxed max-w-3xl mx-auto">
          Geser atau scroll tampilan orbit interaktif di bawah untuk menjelajahi ragam agenda unggulan Laboratory of System Enterprise — mulai dari workshop TOGAF, simulasi ERP, hingga inaugurasi korps asisten.
        </p>
      </div>

      {/* Orbit Carousel Display */}
      <div className="relative w-full">
        <DishOrbitCarousel
          dishes={lseActivities}
          height="88vh"
          loop={true}
          playLabel="Lihat Dokumentasi"
          orderLabel="Daftar / Ikuti Agenda"
          tabOverviewLabel="Ringkasan Acara"
          tabDetailsLabel="Silabus & Output"
          onPlay={handleDocumentation}
          onOrder={handleRegister}
          className="bg-transparent"
        />
      </div>

      {/* Subtle Bottom Instruction */}
      <div className="pb-16 pt-6 flex items-center justify-center gap-4 text-xs font-medium text-[#722F37]/75">
        <span className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-[#722F37]" />
          Agenda Terbuka untuk Mahasiswa SI & Mitra
        </span>
        <span className="hidden sm:inline">•</span>
        <span className="flex items-center gap-1.5">
          <Award className="w-4 h-4 text-[#722F37]" />
          Sertifikasi Resmi Terverifikasi Laboratorium
        </span>
      </div>
    </section>
  );
}
