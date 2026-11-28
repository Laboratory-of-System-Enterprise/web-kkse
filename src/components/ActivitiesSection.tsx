"use client";

import * as React from "react";
import JournalSpreadCarousel, { JournalSpread } from "@/components/ui/journal-spread-carousel";

/**
 * Buku Jurnal Agenda & Kegiatan Laboratory of System Enterprise (LSE).
 * Ganti properti `image` pada setiap spread dengan foto asli dokumentasi kegiatan
 * (disimpan di `public/images/activities/...`).
 */
const lseActivitySpreads: JournalSpread[] = [
  {
    id: "praktikum",
    label: "Asistensi Praktikum ERP & MPB",
    alt: "Dokumentasi Asistensi Praktikum ERP dan Manajemen Proses Bisnis LSE",
    paper: "#FAF5EA",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=85",
    imagePosition: "center center",
    notes: [
      {
        x: 5,
        y: 66,
        w: 38,
        rotate: -2,
        style: "card",
        title: "Asistensi Praktikum",
        body: "Pendampingan praktikum ERP & Manajemen Proses Bisnis bagi mahasiswa SI di Ruang B.304.",
      },
    ],
  },
  {
    id: "upgrading",
    label: "Upgrading Internal Korps Asisten",
    alt: "Pelatihan dan Upgrading Internal Asisten LSE",
    paper: "#FAF5EA",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=85",
    imagePosition: "center center",
    notes: [
      {
        x: 56,
        y: 66,
        w: 38,
        rotate: 1.8,
        style: "card",
        title: "Upgrading Asisten",
        body: "Pembekalan teknis & penyamaan standar materi praktikum untuk seluruh korps asisten.",
      },
    ],
  },
  {
    id: "workshop",
    label: "Workshop & Kajian Sistem Enterprise",
    alt: "Workshop dan Kajian Sistem Enterprise LSE",
    paper: "#FAF5EA",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85",
    imagePosition: "center center",
    notes: [
      {
        x: 5,
        y: 66,
        w: 38,
        rotate: -1.5,
        style: "card",
        title: "Workshop & Kajian",
        body: "Pelatihan terbuka & bedah studi kasus sistem enterprise bersama mahasiswa FTI Unand.",
      },
    ],
  },
  {
    id: "studibanding",
    label: "Studi Banding & Kunjungan Lab",
    alt: "Kegiatan Studi Banding dan Kunjungan Akademik LSE",
    paper: "#FAF5EA",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85",
    imagePosition: "center center",
    notes: [
      {
        x: 56,
        y: 66,
        w: 38,
        rotate: 2,
        style: "card",
        title: "Studi Banding",
        body: "Pertukaran wawasan tata kelola laboratorium dan kolaborasi antar-lembaga.",
      },
    ],
  },
  {
    id: "inaugurasi",
    label: "Regenerasi & Inaugurasi Asisten",
    alt: "Inaugurasi dan Pengukuhan Asisten Baru LSE",
    paper: "#FAF5EA",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1400&q=85",
    imagePosition: "center center",
    notes: [
      {
        x: 5,
        y: 66,
        w: 38,
        rotate: -1.8,
        style: "card",
        title: "Inaugurasi Korps",
        body: "Pengukuhan asisten periode baru dan serah terima amanah kepengurusan LSE.",
      },
    ],
  },
];

export default function ActivitiesSection() {
  return (
    <section
      id="kegiatan-lab"
      className="relative border-t border-b border-[#722F37]/15 bg-[#EFDFBB]"
    >
      <JournalSpreadCarousel
        spreads={lseActivitySpreads}
        eyebrow="Agenda Laboratorium"
        title="Kegiatan & Dokumentasi LSE"
        meta="5 Agenda Utama · Geser atau klik halaman"
        height="100svh"
        initialIndex={2}
        autoPlay={4000}
        showAppChrome={false}
      />
    </section>
  );
}
