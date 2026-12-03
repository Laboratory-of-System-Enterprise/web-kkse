"use client";

import * as React from "react";
import { ArrowUp, Mail, Github, Instagram, Linkedin } from "lucide-react";
import { useSectionDeck } from "@/components/ui/section-deck";
import { useLandingConfig } from "@/components/LandingProvider";

export default function Footer() {
  const { footer } = useLandingConfig();
  const deck = useSectionDeck();

  const jumpTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (deck) {
      deck.jumpToAnchor(id);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    if (deck) {
      deck.jumpToAnchor("beranda");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative z-10 flex flex-col overflow-hidden bg-[#722F37] pt-12 text-[#FAF5EA] sm:pt-24 md:pt-20"
    >
      {/* Top Grid Content */}
      <div className="relative z-10 w-full px-5 sm:px-6 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-3 md:gap-10 lg:grid-cols-6">
          {/* Brand Summary (Left 3 cols on lg) */}
          <div className="col-span-2 lg:col-span-3">
            <a
              href="#tentang-lab"
              onClick={jumpTo("tentang-lab")}
              className="mb-3.5 sm:mb-5 inline-flex items-center gap-3 text-[#FAF5EA] transition-opacity hover:opacity-90"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF5EA] p-1">
                <img
                  src="/images/lse-logo.png"
                  alt="Logo LSE"
                  className="h-full w-full object-contain"
                />
              </span>
              <h3 className="text-[14px] font-bold tracking-tight text-[#FAF5EA]">
                {footer.brandName}
              </h3>
            </a>
            <p className="max-w-md md:max-w-[300px] text-[13px] font-medium leading-relaxed text-[#EFDFBB]/85">
              {footer.brandDesc}
            </p>
          </div>

          {/* Column 4: Layanan */}
          <div className="col-span-1">
            <h3 className="mb-3 sm:mb-5 text-[14px] font-bold text-[#FAF5EA]">Layanan</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#modul-praktikum"
                  onClick={jumpTo("modul-praktikum")}
                  className="text-[13px] font-medium text-[#EFDFBB]/85 transition-colors hover:text-[#FAF5EA]"
                >
                  Enterprise Resource Planning
                </a>
              </li>
              <li>
                <a
                  href="#modul-praktikum"
                  onClick={jumpTo("modul-praktikum")}
                  className="text-[13px] font-medium text-[#EFDFBB]/85 transition-colors hover:text-[#FAF5EA]"
                >
                  Manajemen Proses Bisnis
                </a>
              </li>
              <li>
                <a
                  href="#kegiatan-lab"
                  onClick={jumpTo("kegiatan-lab")}
                  className="text-[13px] font-medium text-[#EFDFBB]/85 transition-colors hover:text-[#FAF5EA]"
                >
                  Kegiatan Laboratorium
                </a>
              </li>
              <li>
                <a
                  href="#tim-asisten"
                  onClick={jumpTo("tim-asisten")}
                  className="text-[13px] font-medium text-[#EFDFBB]/85 transition-colors hover:text-[#FAF5EA]"
                >
                  Tim Asisten
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Kontak & Kemitraan */}
          <div className="col-span-1">
            <h3 className="mb-3 sm:mb-5 text-[14px] font-bold text-[#FAF5EA]">Kontak</h3>
            <div className="space-y-3">
              <a
                href="#kontak"
                onClick={jumpTo("kontak")}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#EFDFBB]/85 transition-colors hover:text-[#FAF5EA]"
                aria-label="Ajukan Kemitraan dan Kontak"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>Ajukan Kemitraan</span>
              </a>
            </div>
          </div>

          {/* Column 6: Ikuti Kami */}
          <div className="col-span-2 flex items-center justify-between border-t border-[#EFDFBB]/15 pt-5 md:block md:col-span-1 md:border-t-0 md:pt-0">
            <h3 className="mb-0 text-[14px] font-bold text-[#FAF5EA] md:mb-5">Ikuti Kami</h3>
            <div className="flex items-center gap-4">
              <a
                href={footer.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-[#EFDFBB]/85 transition-colors hover:text-[#FAF5EA]"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={footer.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-[#EFDFBB]/85 transition-colors hover:text-[#FAF5EA]"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={footer.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-[#EFDFBB]/85 transition-colors hover:text-[#FAF5EA]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Gradient Fade Wordmark */}
      <div className="pointer-events-none mt-8 flex w-full select-none justify-center overflow-hidden px-4 pb-2 md:mt-16">
        <h2 className="whitespace-nowrap bg-gradient-to-b from-[#EFDFBB]/25 to-transparent bg-clip-text pb-2 text-[11vw] font-bold leading-[0.95] tracking-tight text-transparent">
          System Enterprise
        </h2>
      </div>

      {/* Bottom Legal / Academic Attribution Bar */}
      <div className="relative z-10 mt-4 md:mt-6 w-full px-5 sm:px-6 pb-6 pt-5 md:px-12 md:pb-8 md:pt-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:gap-4 md:flex-row">
          <p className="text-center text-xs sm:text-[13px] font-medium text-[#EFDFBB]/85 md:text-left">
            © {new Date().getFullYear()} Laboratory of System Enterprise. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-[13px] font-medium text-[#EFDFBB]/85 md:gap-6">
            <span>Departemen Sistem Informasi</span>
            <span>FTI • Universitas Andalas</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#EFDFBB] transition-colors hover:text-[#FAF5EA]"
              aria-label="Kembali ke atas"
            >
              <span>Kembali ke atas</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
