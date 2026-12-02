"use client";

import * as React from "react";
import { PhotoDeck, type DeckPhoto } from "@/components/ui/photo-deck";
import { LseSectionWatermark } from "@/components/ui/lse-logo-shadow";

const DIVISION_PHOTOS: DeckPhoto[] = [
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
    title: "RTK",
    place: "Rumah Tangga dan Kesekretariatan",
    note: "Menjaga kesiapan fasilitas ruang laboratorium, inventaris aset dan perangkat asistensi, logistik praktikum, serta layanan kesekretariatan harian.",
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    title: "Litbang",
    place: "Penelitian dan Pengembangan",
    note: "Mengembangkan kajian keilmuan sistem enterprise, pembaruan kurikulum modul ERP dan Manajemen Proses Bisnis (BPMN), serta mendorong riset terapan asisten.",
  },
  {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
    title: "Pengpel",
    place: "Pengabdian dan Pengembangan",
    note: "Menyelenggarakan workshop edukasi terbuka, program pengabdian masyarakat berbasis sistem informasi, serta penguatan kemitraan eksternal.",
  },
  {
    src: "/images/foto-bersama-asisten-hd.jpg",
    title: "Koordinator Asisten",
    place: "Rafi Yandra Maulana Fauzi · DSI.SE.11.14",
    note: "Menyelaraskan agenda korps asisten, menjaga standar mutu pelaksanaan riset dan praktikum, serta mengawal kolaborasi antar divisi laboratorium.",
  },
  {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
    title: "Sekretaris",
    place: "Administrasi & Tata Persuratan",
    note: "Mengelola tata persuratan resmi, notulensi rapat koordinasi, penyusunan jadwal asistensi, serta pengarsipan dokumen laboratorium secara tertib.",
  },
  {
    src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80",
    title: "Bendahara",
    place: "Perencanaan & Tata Kelola Keuangan",
    note: "Mengatur perencanaan anggaran program kerja, pencatatan arus kas, serta penyusunan pelaporan keuangan laboratorium secara akuntabel.",
  },
];

export default function DivisionsSection() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-start overflow-hidden bg-[#FAF5EA] pt-14 sm:pt-16 lg:pt-[7.5vh] pb-8">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#722F37_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.06]"
        aria-hidden="true"
      />
      <LseSectionWatermark tone="light" variant="tl-br" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 text-center sm:mb-6">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
            Struktur &amp; Kepengurusan
          </p>
          <h2 className="text-3xl font-black tracking-tight text-[#722F37] sm:text-4xl lg:text-[2.75rem]">
            Divisi &amp; Peran Laboratory of System Enterprise
          </h2>
        </div>

        <PhotoDeck
          photos={DIVISION_PHOTOS}
          heading=""
          ariaLabel="Divisi & Peran Laboratory of System Enterprise"
        />
      </div>
    </section>
  );
}
