"use client";

import * as React from "react";
import {
  MapPin,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Handshake,
  Presentation,
  Users,
} from "lucide-react";
import { LseSectionWatermark } from "@/components/ui/lse-logo-shadow";

const partnershipOpportunities = [
  {
    title: "Workshop & Seminar Bersama",
    description:
      "Kolaborasi penyelenggaraan pelatihan, kuliah tamu, atau workshop praktis di bidang Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis.",
    icon: Presentation,
  },
  {
    title: "Kolaborasi Riset & Studi Kasus",
    description:
      "Kerja sama pemodelan dan evaluasi proses bisnis maupun eksplorasi penerapan sistem enterprise bersama instansi, organisasi, atau industri.",
    icon: Handshake,
  },
  {
    title: "Kunjungan Akademik & Studi Banding",
    description:
      "Kunjungan silaturahmi, diskusi kurikulum praktikum, dan benchmarking tata kelola laboratorium bersama tim Laboratory of System Enterprise.",
    icon: Users,
  },
];

export default function ContactSection() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Gagal mengirim pesan.");
      }

      setSuccessMessage(
        data.message || "Pengajuan Anda telah berhasil diterima oleh tim Laboratory of System Enterprise."
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("Terjadi kesalahan jaringan saat mengirim pesan.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[#FAF5EA] py-8 sm:py-10"
    >
      <LseSectionWatermark tone="light" variant="tl-br" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 w-full">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 -mt-3 sm:-mt-5 mb-6 sm:mb-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/65">
              Kemitraan &amp; Kontak
            </span>
            <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#722F37]">
              Jalin Kemitraan Bersama LSE
            </h2>
          </div>
          <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-[#722F37]/80">
            Membuka kolaborasi bersama institusi pendidikan, himpunan mahasiswa, dan mitra industri untuk ekosistem keilmuan sistem enterprise.
          </p>
        </div>

        {/* Unified 2-Column 100%-Zoom Layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
          {/* Left Column: Partnership Pillars + Secretariat Info */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* Compact Partnership Pillars */}
            <div className="grid grid-cols-1 gap-2.5">
              {partnershipOpportunities.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-xl border border-[#722F37]/20 bg-[#EFDFBB]/45 p-3.5"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#722F37] text-[#FAF5EA] mt-0.5">
                      <Icon className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-[#722F37]">{item.title}</h3>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#722F37]/80 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Secretariat Info */}
            <div className="space-y-3 rounded-2xl border border-[#722F37]/20 bg-white/85 p-4 text-[#722F37] shadow-xs">
              <h3 className="text-sm font-bold text-[#722F37]">Sekretariat Laboratorium</h3>

              <div className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#722F37] text-[#EFDFBB]">
                  <MapPin className="size-4" />
                </div>
                <p className="text-[11px] leading-snug text-[#722F37]/80">
                  <strong className="text-[#722F37]">Lokasi:</strong> Departemen Sistem Informasi, FTI Universitas Andalas, Kampus Limau Manis, Padang.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#722F37] text-[#EFDFBB]">
                  <Mail className="size-4" />
                </div>
                <p className="text-[11px] font-medium text-[#722F37]/80">
                  enterprise.lab@fti.unand.ac.id · asisten.lse@gmail.com
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#722F37] text-[#EFDFBB]">
                  <Clock className="size-4" />
                </div>
                <p className="text-[11px] font-medium text-[#722F37]/80">
                  Senin – Jumat: 08.00 – 17.00 WIB
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Partnership & Contact Form */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 flex flex-col justify-between rounded-2xl border border-[#722F37]/25 bg-white p-5 sm:p-6 text-[#722F37] shadow-sm">
              <div className="mb-3.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#722F37]">
                  Ajukan Kemitraan / Hubungi Kami
                </h3>
                <p className="mt-0.5 text-xs text-[#722F37]/75">
                  Silakan isi formulir apabila instansi atau tim Anda ingin menjalin kemitraan atau berdiskusi dengan pengelola laboratorium.
                </p>
              </div>

              {successMessage && (
                <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-emerald-400 bg-emerald-50 p-3 text-xs text-emerald-800">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-bold">Terkirim!</p>
                    <p>{successMessage}</p>
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-red-400 bg-red-50 p-3 text-xs text-red-800">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-600" />
                  <div>
                    <p className="font-bold">Gagal</p>
                    <p>{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#722F37]">
                      Nama Anda / Instansi *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama lengkap atau instansi"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-[#722F37]/25 bg-[#FAF5EA] px-3.5 py-2 text-xs sm:text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:border-[#722F37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#722F37]">
                      Alamat Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="email@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-[#722F37]/25 bg-[#FAF5EA] px-3.5 py-2 text-xs sm:text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:border-[#722F37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#722F37]">
                    Bentuk Kemitraan / Subjek *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Pengajuan Kemitraan Workshop / Kunjungan Studi Banding"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full rounded-xl border border-[#722F37]/25 bg-[#FAF5EA] px-3.5 py-2 text-xs sm:text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:border-[#722F37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#722F37]">
                    Rincian Pesan / Proposal Singkat *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tuliskan rencana kolaborasi, jadwal, atau pertanyaan Anda..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full resize-none rounded-xl border border-[#722F37]/25 bg-[#FAF5EA] px-3.5 py-2 text-xs sm:text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:border-[#722F37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#722F37] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#EFDFBB] transition-colors hover:bg-[#582229] disabled:opacity-50"
                >
                  {loading ? (
                    <span>Mengirimkan...</span>
                  ) : (
                    <>
                      <span>Kirim Pengajuan Kemitraan</span>
                      <Send className="size-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
