"use client";

import * as React from "react";
import confetti from "canvas-confetti";
import { UserCheck, Sparkles, Send, CheckCircle2, AlertCircle, FileCheck, HelpCircle } from "lucide-react";

export default function RecruitmentSection() {
  const [formData, setFormData] = React.useState({
    name: "",
    nim: "",
    email: "",
    gpa: "",
    division: "Enterprise Architecture & TOGAF",
    jacketSize: "L",
    portfolioUrl: "",
    motivation: "",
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
      const res = await fetch("/api/recruitment/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Gagal mengirim formulir pendaftaran.");
      }

      setSuccessMessage(data.message || "Pendaftaran asisten laboratorium berhasil dikirim!");
      
      // Trigger festive confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#561C24", "#6D2932", "#C7B7A3", "#E8D8C4"],
      });

      // Reset form
      setFormData({
        name: "",
        nim: "",
        email: "",
        gpa: "",
        division: "Enterprise Architecture & TOGAF",
        jacketSize: "L",
        portfolioUrl: "",
        motivation: "",
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("Terjadi kesalahan sistem saat mengirim pendaftaran.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="recruitment" className="py-24 bg-[#0F0708] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#561C24]/50 border border-[#C7B7A3]/30 text-xs font-semibold text-[#E8D8C4] tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C7B7A3]" />
            OPEN RECRUITMENT ASISTEN LABORATORIUM
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#E8D8C4] tracking-tight mb-6">
            Bergabung Bersama Corps LSE
          </h2>
          <p className="text-base sm:text-lg text-[#C7B7A3] leading-relaxed">
            Jadilah bagian dari garda terdepan pengembang arsitektur sistem dan teknologi enterprise di Universitas Andalas. Kenakan Jas Resmi Kebanggaan LSE dan akselerasi kompetensi profesionalmu.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Requirements & Timeline */}
          <div className="lg:col-span-5 space-y-8">
            {/* Requirements Card */}
            <div className="p-8 rounded-3xl bg-[#160B0D] border-2 border-[#561C24] shadow-xl">
              <h3 className="text-xl font-bold text-[#E8D8C4] mb-6 flex items-center gap-2.5">
                <FileCheck className="w-5 h-5 text-[#C7B7A3]" />
                Kualifikasi & Persyaratan
              </h3>
              <ul className="space-y-4 text-xs sm:text-sm text-[#C7B7A3]">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D8C4] shrink-0 mt-0.5" />
                  <span>Mahasiswa aktif Jurusan Sistem Informasi (Minimal Semester 3 atau 5).</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D8C4] shrink-0 mt-0.5" />
                  <span>Indeks Prestasi Kumulatif (IPK) minimum 3.25 dari skala 4.00.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D8C4] shrink-0 mt-0.5" />
                  <span>Telah lulus mata kuliah Basis Data, Analisis & Desain Sistem, atau Pemodelan Proses Bisnis minimal nilai B+.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D8C4] shrink-0 mt-0.5" />
                  <span>Memiliki antusiasme tinggi pada ERP (Odoo/SAP), Process Mining, dan TOGAF.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#E8D8C4] shrink-0 mt-0.5" />
                  <span>Berkomitmen aktif minimal 2 semester berturut-turut.</span>
                </li>
              </ul>
            </div>

            {/* Timeline Steps */}
            <div className="p-8 rounded-3xl bg-[#160B0D] border-2 border-[#561C24] shadow-xl">
              <h3 className="text-xl font-bold text-[#E8D8C4] mb-6 flex items-center gap-2.5">
                <UserCheck className="w-5 h-5 text-[#C7B7A3]" />
                Alur Tahapan Seleksi
              </h3>
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="w-7 h-7 rounded-full bg-[#561C24] border border-[#C7B7A3]/40 flex items-center justify-center shrink-0 text-xs font-bold text-[#E8D8C4]">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#E8D8C4]">Pendaftaran & Verifikasi Berkas</h4>
                    <p className="text-xs text-[#C7B7A3] mt-0.5">Pengisian formulir online dan review portofolio akademik.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-7 h-7 rounded-full bg-[#561C24] border border-[#C7B7A3]/40 flex items-center justify-center shrink-0 text-xs font-bold text-[#E8D8C4]">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#E8D8C4]">Uji Teknis & Studi Kasus</h4>
                    <p className="text-xs text-[#C7B7A3] mt-0.5">Pemodelan BPMN / ArchiMate dan pemecahan kasus sistem enterprise.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-7 h-7 rounded-full bg-[#561C24] border border-[#C7B7A3]/40 flex items-center justify-center shrink-0 text-xs font-bold text-[#E8D8C4]">
                    3
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#E8D8C4]">Wawancara Komprehensif</h4>
                    <p className="text-xs text-[#C7B7A3] mt-0.5">Wawancara motivasi, komitmen asistensi, dan etika kerja laboratorium.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-7 h-7 rounded-full bg-[#6D2932] border border-[#E8D8C4] flex items-center justify-center shrink-0 text-xs font-bold text-[#E8D8C4]">
                    4
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#E8D8C4]">Inagurasi & Serah Terima Jas Lab</h4>
                    <p className="text-xs text-[#C7B7A3] mt-0.5">Penetapan asisten resmi dan pengukuran jas seragam kebanggaan LSE.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Application Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#220E12] border-2 border-[#561C24] shadow-2xl relative">
              <div className="mb-8">
                <h3 className="text-2xl sm:text-3xl font-black text-[#E8D8C4] mb-2">
                  Formulir Pendaftaran Calon Asisten
                </h3>
                <p className="text-xs sm:text-sm text-[#C7B7A3]">
                  Isi data di bawah secara teliti. Sistem backend Next.js akan langsung mencatat aplikasi Anda ke database registrasi laboratorium.
                </p>
              </div>

              {/* Status Messages */}
              {successMessage && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/50 flex items-start gap-3 text-emerald-200 text-xs sm:text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Pendaftaran Diterima!</p>
                    <p>{successMessage}</p>
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="mb-6 p-4 rounded-2xl bg-red-950/60 border border-red-500/50 flex items-start gap-3 text-red-200 text-xs sm:text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Gagal Mengirim</p>
                    <p>{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#E8D8C4] mb-1.5">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Muhammad Ihsan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#160B0D] border border-[#561C24] focus:border-[#C7B7A3] text-sm text-[#E8D8C4] placeholder:text-[#C7B7A3]/40 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#E8D8C4] mb-1.5">
                      Nomor Induk Mahasiswa (NIM) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: 2211522001"
                      value={formData.nim}
                      onChange={(e) => setFormData({ ...formData, nim: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#160B0D] border border-[#561C24] focus:border-[#C7B7A3] text-sm text-[#E8D8C4] placeholder:text-[#C7B7A3]/40 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#E8D8C4] mb-1.5">
                      Email Mahasiswa (Kampus) *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="nama@student.unand.ac.id"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#160B0D] border border-[#561C24] focus:border-[#C7B7A3] text-sm text-[#E8D8C4] placeholder:text-[#C7B7A3]/40 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#E8D8C4] mb-1.5">
                      Indeks Prestasi Kumulatif (IPK) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: 3.65"
                      value={formData.gpa}
                      onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#160B0D] border border-[#561C24] focus:border-[#C7B7A3] text-sm text-[#E8D8C4] placeholder:text-[#C7B7A3]/40 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#E8D8C4] mb-1.5">
                      Pilihan Divisi Keahlian *
                    </label>
                    <select
                      value={formData.division}
                      onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#160B0D] border border-[#561C24] focus:border-[#C7B7A3] text-sm text-[#E8D8C4] focus:outline-none transition-colors"
                    >
                      <option value="Enterprise Architecture & TOGAF">Enterprise Architecture & TOGAF</option>
                      <option value="ERP Implementation (Odoo/SAP)">ERP Implementation (Odoo/SAP)</option>
                      <option value="BPMN & Process Mining (Celonis)">BPMN & Process Mining (Celonis)</option>
                      <option value="Enterprise Analytics & BigQuery">Enterprise Analytics & BigQuery</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#E8D8C4] mb-1.5">
                      Ukuran Jas Laboratorium (Loker LSE) *
                    </label>
                    <select
                      value={formData.jacketSize}
                      onChange={(e) => setFormData({ ...formData, jacketSize: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#160B0D] border border-[#561C24] focus:border-[#C7B7A3] text-sm text-[#E8D8C4] focus:outline-none transition-colors"
                    >
                      <option value="S">Size S (Small)</option>
                      <option value="M">Size M (Medium)</option>
                      <option value="L">Size L (Large)</option>
                      <option value="XL">Size XL (Extra Large)</option>
                      <option value="XXL">Size XXL (Double Extra Large)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#E8D8C4] mb-1.5">
                    Tautan CV / Transkrip / Portofolio (Google Drive / GitHub) *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://drive.google.com/... atau https://github.com/..."
                    value={formData.portfolioUrl}
                    onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#160B0D] border border-[#561C24] focus:border-[#C7B7A3] text-sm text-[#E8D8C4] placeholder:text-[#C7B7A3]/40 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#E8D8C4] mb-1.5">
                    Surat Motivasi & Pengalaman Singkat
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Ceritakan motivasi Anda ingin menjadi asisten LSE, pengalaman proyek terkait, dan kontribusi yang ingin Anda berikan..."
                    value={formData.motivation}
                    onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#160B0D] border border-[#561C24] focus:border-[#C7B7A3] text-sm text-[#E8D8C4] placeholder:text-[#C7B7A3]/40 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-[#E8D8C4] bg-gradient-to-r from-[#6D2932] via-[#561C24] to-[#6D2932] hover:from-[#8E3E49] hover:to-[#561C24] border border-[#C7B7A3]/50 shadow-lg shadow-[#561C24]/50 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Memproses Pengiriman...</span>
                  ) : (
                    <>
                      <span>Kirim Pendaftaran Calon Asisten</span>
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
