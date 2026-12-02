"use client";

import * as React from "react";
import {
  MapPin,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Check,
} from "lucide-react";
import { LseLogoShadow, LseSectionWatermark } from "@/components/ui/lse-logo-shadow";

const SUBJECT_OPTIONS = [
  "Workshop & Seminar",
  "Riset & Studi Kasus",
  "Kunjungan Lab",
] as const;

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
  const [comboOpen, setComboOpen] = React.useState(false);
  const comboRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (comboRef.current && !comboRef.current.contains(e.target as Node)) {
        setComboOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const query = formData.subject.trim().toLowerCase();
  const isPresetMatch = SUBJECT_OPTIONS.some((opt) => opt.toLowerCase() === query);
  const visibleOptions =
    !query || isPresetMatch
      ? SUBJECT_OPTIONS
      : SUBJECT_OPTIONS.filter((opt) => opt.toLowerCase().includes(query));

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
    <section className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[#FAF5EA] py-6 sm:py-8">
      <LseSectionWatermark tone="light" variant="tl-br" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Centered Header */}
        <div className="-mt-4 sm:-mt-6 mb-5 sm:mb-6 text-center">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
            Kemitraan &amp; Kontak
          </p>
          <h2 className="text-3xl font-black tracking-tight text-[#722F37] sm:text-4xl lg:text-[2.75rem]">
            Jalin Kemitraan Bersama LSE
          </h2>
          <p className="mx-auto mt-1.5 max-w-lg text-xs sm:text-[13px] leading-relaxed text-[#722F37]/75">
            Terbuka untuk kolaborasi workshop, riset terapan, maupun kunjungan akademik.
          </p>
        </div>

        {/* Unified Two-Tone Editorial Contact Card */}
        <div className="rounded-[26px] border border-[#722F37]/12 bg-[#FFFDF9] shadow-[0_24px_60px_-28px_rgba(48,14,19,0.24)] grid grid-cols-1 lg:grid-cols-12">
          {/* Left Accent Panel (Deep Wine Lanyard Tone) */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-t-[25px] bg-[#722F37] p-6 sm:p-7 text-[#FAF5EA] lg:col-span-5 lg:rounded-l-[25px] lg:rounded-tr-none">
            <LseLogoShadow className="pointer-events-none absolute -bottom-10 -right-8 w-44 -rotate-[12deg] text-[#EFDFBB]/[0.10]" />

            <div className="relative z-10">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D8C398]">
                Sekretariat LSE
              </p>
              <h3 className="mt-1.5 text-xl sm:text-2xl font-black tracking-tight text-[#FAF5EA]">
                Hubungi Kami
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#EFDFBB]/80">
                Silakan hubungi sekretariat atau sampaikan rencana kolaborasi Anda melalui formulir.
              </p>
            </div>

            {/* Minimal Contact Lines */}
            <ul className="relative z-10 mt-6 space-y-3 border-t border-[#EFDFBB]/15 pt-5 text-xs text-[#EFDFBB]/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#D8C398]" />
                <span className="leading-snug">
                  Departemen Sistem Informasi, FTI Unand, Padang
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-[#D8C398]" />
                <span>enterprise.lab@fti.unand.ac.id</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="size-4 shrink-0 text-[#D8C398]" />
                <span>Senin – Jumat · 08.00 – 17.00 WIB</span>
              </li>
            </ul>
          </div>

          {/* Right Form Surface */}
          <div className="p-6 sm:p-7 text-[#722F37] lg:col-span-7">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#722F37]">
              Kirim Pesan Kemitraan
            </h3>

            {successMessage && (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-emerald-400 bg-emerald-50 p-3 text-xs text-emerald-800">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                <span>{successMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-red-400 bg-red-50 p-3 text-xs text-red-800">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#722F37]/85">
                    Nama / Instansi *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nama lengkap atau instansi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-[#722F37]/18 bg-[#FAF5EA]/70 px-3.5 py-2 text-xs sm:text-sm text-[#722F37] placeholder:text-[#722F37]/35 transition-colors focus:border-[#722F37] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#722F37]/85">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="email@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-[#722F37]/18 bg-[#FAF5EA]/70 px-3.5 py-2 text-xs sm:text-sm text-[#722F37] placeholder:text-[#722F37]/35 transition-colors focus:border-[#722F37] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div ref={comboRef} className="relative">
                <label className="mb-1 block text-[11px] font-semibold text-[#722F37]/85">
                  Subjek *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    role="combobox"
                    aria-expanded={comboOpen}
                    aria-autocomplete="list"
                    required
                    placeholder="Pilih atau ketik topik kemitraan"
                    value={formData.subject}
                    onFocus={() => setComboOpen(true)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setComboOpen(false);
                    }}
                    onChange={(e) => {
                      setFormData({ ...formData, subject: e.target.value });
                      setComboOpen(true);
                    }}
                    className="w-full rounded-xl border border-[#722F37]/18 bg-[#FAF5EA]/70 py-2 pl-3.5 pr-9 text-xs sm:text-sm text-[#722F37] placeholder:text-[#722F37]/35 transition-colors focus:border-[#722F37] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Tampilkan daftar topik"
                    onClick={() => setComboOpen((o) => !o)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#722F37]/55 transition-colors hover:text-[#722F37]"
                  >
                    <ChevronDown
                      className={`size-4 transition-transform duration-150 ${
                        comboOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {comboOpen && visibleOptions.length > 0 && (
                  <ul
                    role="listbox"
                    className="absolute left-0 right-0 z-20 mt-1.5 overflow-hidden rounded-xl border border-[#722F37]/15 bg-[#FFFDF9] py-1 shadow-[0_14px_32px_-12px_rgba(48,14,19,0.22)]"
                  >
                    {visibleOptions.map((topic) => {
                      const selected = formData.subject === topic;
                      return (
                        <li key={topic}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setFormData((prev) => ({ ...prev, subject: topic }));
                              setComboOpen(false);
                            }}
                            className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs sm:text-[13px] transition-colors ${
                              selected
                                ? "bg-[#EFDFBB]/55 font-semibold text-[#722F37]"
                                : "text-[#722F37]/85 hover:bg-[#FAF5EA]"
                            }`}
                          >
                            <span>{topic}</span>
                            {selected && <Check className="size-3.5 text-[#722F37]" />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#722F37]/85">
                  Pesan *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tulis rencana kolaborasi atau pertanyaan Anda..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-[#722F37]/18 bg-[#FAF5EA]/70 px-3.5 py-2 text-xs sm:text-sm text-[#722F37] placeholder:text-[#722F37]/35 transition-colors focus:border-[#722F37] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#722F37] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#FAF5EA] transition-colors hover:bg-[#582229] disabled:opacity-50"
              >
                {loading ? (
                  <span>Mengirimkan...</span>
                ) : (
                  <>
                    <span>Kirim Pesan</span>
                    <Send className="size-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
