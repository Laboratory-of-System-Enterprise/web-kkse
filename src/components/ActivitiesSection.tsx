"use client";

import * as React from "react";
import PictureRailGallery, { PictureRailItem } from "@/components/ui/picture-rail-gallery";

/**
 * Daftar dokumentasi kegiatan Laboratory of System Enterprise (LSE).
 * Ganti `image` dengan foto asli dokumentasi kegiatan saat aset foto sudah tersedia.
 */
const lseActivities: PictureRailItem[] = [
  {
    id: "asistensi-praktikum",
    title: "Asistensi Praktikum ERP & MPB",
    artist: "Divisi Litbang LSE · Praktikum ERP & MPB",
    year: "Semester Aktif",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    aspect: 1.45,
    frame: "walnut",
    mat: true,
    drop: -0.02,
    details: [
      "Pendampingan praktikum mahasiswa Sistem Informasi dalam konfigurasi modul ERP serta pemodelan dan analisis Manajemen Proses Bisnis.",
      "Praktikum ERP & MPB · BPMN 2.0",
      "Sistem Informasi · Universitas Andalas",
    ],
  },
  {
    id: "upgrading-internal",
    title: "Upgrading Internal Korps Asisten",
    artist: "Koordinator Asisten · Pengurus Inti LSE",
    year: "Pembinaan SDM",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
    aspect: 1.38,
    frame: "wine",
    mat: false,
    drop: 0.08,
    details: [
      "Pembekalan teknis, penyamaan standar materi praktikum, serta penguatan kapasitas keilmuan sistem enterprise bagi seluruh asisten.",
      "Standardisasi Modul · Peer Teaching",
      "Internal Korps Asisten LSE",
    ],
  },
  {
    id: "workshop-kajian",
    title: "Workshop & Kajian Sistem Enterprise",
    artist: "Divisi Litbang & Pengpel LSE",
    year: "Edukasi Terbuka",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
    aspect: 1.48,
    frame: "cream",
    mat: true,
    drop: -0.01,
    details: [
      "Pelatihan tematik, seminar praktis, dan diskusi keilmuan mengenai implementasi ERP serta pemodelan dan optimasi proses bisnis bagi mahasiswa.",
      "Integrasi ERP · Manajemen Proses Bisnis",
      "Sistem Informasi · Universitas Andalas",
    ],
  },
  {
    id: "studi-banding",
    title: "Studi Banding & Kunjungan Lab",
    artist: "Divisi Pengpel & RTK LSE",
    year: "Relasi Akademik",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
    aspect: 1.4,
    frame: "walnut",
    mat: false,
    drop: 0.09,
    details: [
      "Agenda kunjungan dan diskusi bersama laboratorium atau himpunan lain untuk bertukar wawasan tata kelola lab dan praktik sistem informasi.",
      "Kunjungan Akademik · Sharing Kurikulum",
      "Sinergi Komunitas & Lab",
    ],
  },
  {
    id: "regenerasi-inaugurasi",
    title: "Regenerasi Korps & Inaugurasi LSE",
    artist: "Keluarga Besar LSE · FTI Unand",
    year: "Tahunan",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80",
    aspect: 1.45,
    frame: "wine",
    mat: true,
    drop: 0.02,
    details: [
      "Pengukuhan anggota baru korps asisten laboratorium, penyematan jas dinas LSE, dan serah terima amanah kepengurusan setiap periode.",
      "Pengukuhan Asisten · Jas Dinas LSE",
      "FTI Universitas Andalas",
    ],
  },
];

export default function ActivitiesSection() {
  return (
    <PictureRailGallery
      items={lseActivities}
      mode="carousel"
      eyebrow="Agenda Laboratorium"
      heading="Kegiatan Laboratorium"
      caption="Geser bingkai ke kiri atau kanan, gunakan panah, atau klik foto yang aktif untuk melihat detail kegiatan."
      autoplay={false}
      labels={{
        front: "Foto",
        back: "Catatan",
        close: "Tutup",
        open: "Klik bingkai untuk melihat",
      }}
      className="min-h-[100dvh] flex flex-col justify-start pt-14 sm:pt-16 lg:pt-[8vh] pb-8"
    />
  );
}
