"use client";

import * as React from "react";
import { MapPin, Mail, Clock, Phone, Send, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";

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

      setSuccessMessage(data.message || "Pesan Anda telah berhasil diterima oleh pengelola lab.");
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
    <section id="kontak" className="py-24 bg-gradient-to-b from-[#FAF5EA] via-[#EFDFBB] to-[#FAF5EA] relative border-b border-[#722F37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 border border-[#722F37]/25 text-xs font-semibold text-[#722F37] tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#722F37]" />
            HUBUNGI LABORATORIUM
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#722F37] tracking-tight mb-6">
            Kolaborasi, Riset & Layanan
          </h2>
          <p className="text-base sm:text-lg text-[#722F37]/80 leading-relaxed">
            Terbuka untuk kolaborasi riset institusi, program magang, kunjungan akademik, dan kemitraan implementasi solusi enterprise industri.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Location & Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-white/85 border-2 border-[#722F37]/20 shadow-xl space-y-6 text-[#722F37]">
              <h3 className="text-xl font-bold text-[#722F37]">Informasi Sekretariat Lab</h3>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#722F37] flex items-center justify-center shrink-0 text-[#EFDFBB] shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#722F37]">Lokasi Fisik</h4>
                  <p className="text-xs text-[#722F37]/80 mt-1 leading-relaxed">
                    Laboratorium of System Enterprise, Ruang B.304, Lantai 3, Gedung B Fakultas Teknologi Informasi, Universitas Andalas, Kampus Limau Manis, Padang 25163.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#722F37] flex items-center justify-center shrink-0 text-[#EFDFBB] shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#722F37]">Email Korespondensi</h4>
                  <p className="text-xs text-[#722F37]/80 mt-1 font-medium">
                    enterprise.lab@fti.unand.ac.id
                  </p>
                  <p className="text-xs text-[#722F37]/80 font-medium">
                    asisten.lse@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#722F37] flex items-center justify-center shrink-0 text-[#EFDFBB] shadow-sm">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#722F37]">Jam Operasional</h4>
                  <p className="text-xs text-[#722F37]/80 mt-1 font-medium">
                    Senin – Jumat: 08.00 – 17.00 WIB
                  </p>
                  <p className="text-[11px] text-[#722F37]/65">
                    (Jadwal asistensi praktikum disesuaikan dengan kalender akademik)
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Map Placeholder Card */}
            <div className="p-6 rounded-3xl bg-white/85 border border-[#722F37]/20 text-xs text-[#722F37]/85 space-y-2 shadow-sm">
              <span className="font-bold text-[#722F37] block">Navigasi Gedung Kampus:</span>
              <p className="leading-relaxed">
                Dari lobi Gedung B FTI Unand, naik lift atau tangga utama menuju Lantai 3, belok kanan melalui selasar sayap barat. Laboratorium Sistem Enterprise terletak di Ruang B.304 bersebelahan dengan Ruang Riset AI.
              </p>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white/95 border-2 border-[#722F37]/30 shadow-2xl text-[#722F37]">
              <div className="mb-8">
                <h3 className="text-2xl font-black text-[#722F37] mb-2">
                  Kirim Pesan / Pengajuan Kemitraan
                </h3>
                <p className="text-xs sm:text-sm text-[#722F37]/80">
                  Gunakan formulir ini untuk mengajukan pertanyaan terkait praktikum, riset skripsi, atau penawaran proyek industri.
                </p>
              </div>

              {successMessage && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-400 flex items-start gap-3 text-emerald-800 text-xs sm:text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
                  <div>
                    <p className="font-bold">Terkirim!</p>
                    <p>{successMessage}</p>
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-400 flex items-start gap-3 text-red-800 text-xs sm:text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
                  <div>
                    <p className="font-bold">Gagal</p>
                    <p>{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#722F37] mb-1.5">
                      Nama Anda / Instansi *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama lengkap atau nama perusahaan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF5EA] border border-[#722F37]/30 focus:border-[#722F37] text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#722F37] mb-1.5">
                      Alamat Email Aktif *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="email@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF5EA] border border-[#722F37]/30 focus:border-[#722F37] text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#722F37] mb-1.5">
                    Subjek Keperluan *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Kemitraan Riset BPMN / Permohonan Narasumber Workshop"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF5EA] border border-[#722F37]/30 focus:border-[#722F37] text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#722F37] mb-1.5">
                    Pesan Detail *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Tuliskan detail pertanyaan atau proposal kerja sama Anda di sini..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF5EA] border border-[#722F37]/30 focus:border-[#722F37] text-sm text-[#722F37] placeholder:text-[#722F37]/40 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-[#EFDFBB] bg-[#722F37] hover:bg-[#582229] border border-[#722F37] shadow-lg shadow-[#722F37]/25 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Mengirimkan Pesan...</span>
                  ) : (
                    <>
                      <span>Kirim Pesan ke Pengelola Lab</span>
                      <Send className="w-4 h-4" />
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
