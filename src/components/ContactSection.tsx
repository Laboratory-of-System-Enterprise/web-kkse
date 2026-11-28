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

const partnershipOpportunities = [
  {
    title: "Workshop & Seminar Bersama",
    description:
      "Kolaborasi penyelenggaraan pelatihan, kuliah tamu, atau workshop praktis di bidang Enterprise Architecture, ERP, dan Manajemen Proses Bisnis.",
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
      "Kunjungan silaturahmi, diskusi kurikulum praktikum, dan benchmarking tata kelola laboratorium di Ruang B.304 FTI Universitas Andalas.",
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
      id="kontak"
      className="relative border-b border-[#722F37]/15 bg-[#FAF5EA] py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#722F37]/65">
            Kemitraan &amp; Kontak
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#722F37]">
            Jalin Kemitraan Bersama LSE
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#722F37]/80">
            Laboratory of System Enterprise membuka pintu kolaborasi dengan berbagai pihak—baik
            institusi pendidikan, himpunan mahasiswa, maupun mitra industri—untuk mengembangkan
            ekosistem keilmuan sistem enterprise.
          </p>
        </div>

        {/* 3 Partnership Opportunity Cards (Invitation to Partner, No Past Partner Claims) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {partnershipOpportunities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#722F37]/20 bg-[#EFDFBB]/45 p-6"
              >
                <div>
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#722F37] text-[#FAF5EA]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#722F37]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#722F37]/80">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Info & Partnership Inquiry Form */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Location & Contact Info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-6 rounded-3xl border border-[#722F37]/20 bg-white/85 p-8 text-[#722F37] shadow-sm">
              <h3 className="text-xl font-bold text-[#722F37]">Sekretariat Laboratorium</h3>

              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#722F37] text-[#EFDFBB]">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#722F37]">Lokasi Ruangan</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#722F37]/80">
                    Laboratory of System Enterprise, Ruang B.304, Lantai 3, Gedung B Fakultas
                    Teknologi Informasi, Universitas Andalas, Kampus Limau Manis, Padang 25163.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#722F37] text-[#EFDFBB]">
                  <Mail className="size-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#722F37]">Email Resmi</h4>
                  <p className="mt-1 text-xs font-medium text-[#722F37]/80">
                    enterprise.lab@fti.unand.ac.id
                  </p>
                  <p className="text-xs font-medium text-[#722F37]/80">asisten.lse@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#722F37] text-[#EFDFBB]">
                  <Clock className="size-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#722F37]">Waktu Kunjungan</h4>
                  <p className="mt-1 text-xs font-medium text-[#722F37]/80">
                    Senin – Jumat: 08.00 – 17.00 WIB
                  </p>
                  <p className="text-[11px] text-[#722F37]/65">
                    (Mengikuti jadwal operasional perkuliahan &amp; praktikum)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Partnership & Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#722F37]/25 bg-white p-8 sm:p-10 text-[#722F37] shadow-sm">
              <div className="mb-6">
                <h3 className="text-2xl font-extrabold text-[#722F37]">
                  Ajukan Kemitraan / Hubungi Kami
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#722F37]/75">
                  Silakan isi formulir di bawah ini apabila instansi, organisasi, atau tim Anda
                  ingin menjalin kemitraan atau berdiskusi dengan pengelola laboratorium.
                </p>
              </div>

              {successMessage && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-400 bg-emerald-50 p-4 text-xs sm:text-sm text-emerald-800">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-bold">Terkirim!</p>
                    <p>{successMessage}</p>
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-400 bg-red-50 p-4 text-xs sm:text-sm text-red-800">
                  <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" />
                  <div>
                    <p className="font-bold">Gagal</p>
                    <p>{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#722F37]">
                      Nama Anda / Instansi *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama lengkap atau instansi"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-[#722F37]/25 bg-[#FAF5EA] px-4 py-2.5 text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:border-[#722F37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#722F37]">
                      Alamat Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="email@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-[#722F37]/25 bg-[#FAF5EA] px-4 py-2.5 text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:border-[#722F37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#722F37]">
                    Bentuk Kemitraan / Subjek *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Pengajuan Kemitraan Workshop / Kunjungan Studi Banding"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full rounded-xl border border-[#722F37]/25 bg-[#FAF5EA] px-4 py-2.5 text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:border-[#722F37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#722F37]">
                    Rincian Pesan / Proposal Singkat *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tuliskan rencana kolaborasi, jadwal, atau pertanyaan Anda..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full resize-none rounded-xl border border-[#722F37]/25 bg-[#FAF5EA] px-4 py-2.5 text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:border-[#722F37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#722F37] px-6 py-3.5 text-sm font-bold text-[#EFDFBB] transition-colors hover:bg-[#582229] disabled:opacity-50"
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
