"use client";

import * as React from "react";
import DishOrbitCarousel, { Dish } from "@/components/ui/dish-orbit-carousel";

/**
 * Daftar kegiatan Laboratory of System Enterprise (LSE).
 * Ganti nilai `image` dengan foto dokumentasi asli kegiatan (disimpan di `public/images/activities/...`).
 * Foto persegi atau landscape akan otomatis ter-crop rapi menjadi lingkaran di orbit carousel.
 */
const lseActivities: Dish[] = [
  {
    title: "Asistensi Praktikum",
    subtitle: "ERP & MPB",
    eyebrow: "KEGIATAN RUTIN • AGENDA #01",
    label: "Praktikum ERP & MPB",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
    alt: "Kegiatan Asistensi Praktikum ERP dan Manajemen Proses Bisnis LSE",
    rating: 5.0,
    badgeText: "01",
    chef: "Divisi Praktikum LSE",
    kitchen: "Ruang B.304 · Sistem Informasi Unand",
    description:
      "Pendampingan praktikum mahasiswa Sistem Informasi dalam konfigurasi modul ERP serta pemodelan dan analisis Manajemen Proses Bisnis.",
    likes: 120,
    footerTag: "Agenda Semester Aktif",
    ingredients: [
      "Praktikum ERP",
      "Praktikum MPB",
      "BPMN 2.0",
      "Konfigurasi Modul",
      "Studi Kasus Bisnis",
      "Evaluasi Asistensi",
    ],
    accent: "#722F37",
  },
  {
    title: "Upgrading Internal",
    subtitle: "Korps Asisten",
    eyebrow: "PENGEMBANGAN SDM • AGENDA #02",
    label: "Upgrading Asisten",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
    alt: "Pelatihan dan Upgrading Internal Asisten LSE",
    rating: 5.0,
    badgeText: "02",
    chef: "Pengurus Harian LSE",
    kitchen: "Ruang B.304 · Internal Laboratorium",
    description:
      "Pembekalan teknis, penyamaan standar materi praktikum, serta penguatan kapasitas keilmuan sistem enterprise bagi seluruh asisten.",
    likes: 98,
    footerTag: "Pembinaan Internal",
    ingredients: [
      "Standardisasi Modul",
      "Peer Teaching",
      "Bedah Studi Kasus",
      "Koordinasi Asisten",
      "Rapat Kerja",
      "Pengembangan Tim",
    ],
    accent: "#8C3C46",
  },
  {
    title: "Workshop & Kajian",
    subtitle: "Sistem Enterprise",
    eyebrow: "EDUKASI TERBUKA • AGENDA #03",
    label: "Workshop Enterprise",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
    alt: "Workshop dan Kajian Sistem Enterprise LSE",
    rating: 5.0,
    badgeText: "03",
    chef: "Divisi Riset & Edukasi",
    kitchen: "Gedung FTI · Universitas Andalas",
    description:
      "Pelatihan tematik, seminar praktis, dan diskusi keilmuan mengenai arsitektur sistem informasi dan proses bisnis bagi mahasiswa.",
    likes: 145,
    footerTag: "Terbuka untuk Mahasiswa",
    ingredients: [
      "Enterprise Architecture",
      "Proses Bisnis",
      "Integrasi ERP",
      "Diskusi Interaktif",
      "Praktik Terapan",
      "Berbagi Ilmu",
    ],
    accent: "#582229",
  },
  {
    title: "Studi Banding",
    subtitle: "Kunjungan Lab",
    eyebrow: "RELASI EKSTERNAL • AGENDA #04",
    label: "Studi Banding",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    alt: "Kegiatan Studi Banding dan Kunjungan Akademik LSE",
    rating: 5.0,
    badgeText: "04",
    chef: "Divisi Hubungan Eksternal",
    kitchen: "Kunjungan Akademik & Komunitas",
    description:
      "Agenda kunjungan dan diskusi bersama laboratorium atau himpunan lain untuk bertukar wawasan tata kelola lab dan praktik sistem informasi.",
    likes: 112,
    footerTag: "Kolaborasi & Kunjungan",
    ingredients: [
      "Kunjungan Akademik",
      "Diskusi Tata Kelola",
      "Sharing Kurikulum",
      "Pertukaran Wawasan",
      "Sinergi Komunitas",
      "Dokumentasi Kegiatan",
    ],
    accent: "#A74B56",
  },
  {
    title: "Regenerasi Korps",
    subtitle: "Inaugurasi LSE",
    eyebrow: "TRADISI KORPS • AGENDA #05",
    label: "Inaugurasi Asisten",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80",
    alt: "Inaugurasi dan Pengukuhan Asisten Baru LSE",
    rating: 5.0,
    badgeText: "05",
    chef: "Keluarga Besar LSE",
    kitchen: "FTI Universitas Andalas",
    description:
      "Pengukuhan anggota baru korps asisten laboratorium, penyematan jas dinas LSE, dan serah terima amanah kepengurusan setiap periode.",
    likes: 164,
    footerTag: "Regenerasi Tahunan",
    ingredients: [
      "Pengukuhan Asisten",
      "Serah Terima Amanah",
      "Jas Dinas LSE",
      "Kebersamaan Korps",
      "Program Kerja Baru",
      "Kekeluargaan Lab",
    ],
    accent: "#4E1D23",
  },
];

export default function ActivitiesSection() {
  const handleCollaborate = () => {
    const el = document.getElementById("kontak");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="kegiatan-lab" className="relative border-t border-[#722F37]/15 bg-[#EFDFBB]">
      {/* Section Header */}
      <div className="mx-auto max-w-6xl px-6 pb-0 pt-24">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
          Agenda Laboratorium
        </span>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#722F37] lg:text-5xl">
          Kegiatan Laboratorium
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#722F37]/75">
          Scroll atau pilih agenda di bawah untuk melihat ragam aktivitas yang dijalankan oleh
          Laboratory of System Enterprise.
        </p>
      </div>

      {/* Orbit Carousel Display */}
      <div className="relative w-full">
        <DishOrbitCarousel
          dishes={lseActivities}
          height="100svh"
          loop={false}
          playLabel="Lihat Rincian"
          orderLabel="Ajukan Kolaborasi"
          tabOverviewLabel="Ringkasan"
          tabDetailsLabel="Fokus"
          onOrder={handleCollaborate}
          className="bg-transparent"
        />
      </div>
    </section>
  );
}
