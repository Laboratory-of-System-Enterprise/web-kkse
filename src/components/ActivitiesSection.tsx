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
    <section id="kegiatan-lab" className="relative border-t border-[#722F37]/15 bg-[#EFDFBB]">
      {/* Section Header */}
      <div className="mx-auto max-w-6xl px-6 pb-4 pt-28">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
          Agenda Laboratorium
        </span>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#722F37] lg:text-5xl">
          Kegiatan Kami
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#722F37]/75">
          Scroll untuk menjelajahi agenda unggulan LSE, dari workshop TOGAF dan bootcamp ERP hingga inaugurasi asisten.
        </p>
      </div>

      {/* Orbit Carousel Display */}
      <div className="relative -mt-24 w-full">
        <DishOrbitCarousel
          dishes={lseActivities}
          height="100svh"
          loop={false}
          playLabel="Lihat Dokumentasi"
          orderLabel="Daftar / Ikuti Agenda"
          tabOverviewLabel="Ringkasan"
          tabDetailsLabel="Silabus"
          onPlay={handleDocumentation}
          onOrder={handleRegister}
          className="bg-transparent"
        />
      </div>

    </section>
  );
}
