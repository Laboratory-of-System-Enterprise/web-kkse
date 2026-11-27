"use client";

import * as React from "react";
import { Menu, X, ArrowUpRight, Cpu } from "lucide-react";

const navLinks = [
  { name: "Tentang", href: "#tentang-lab" },
  { name: "Riset", href: "#riset-klaster" },
  { name: "Kegiatan", href: "#kegiatan-lab" },
  { name: "Praktikum", href: "#modul-praktikum" },
  { name: "Proyek", href: "#proyek" },
  { name: "Tim", href: "#tim-asisten" },
  { name: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      e.preventDefault();
      const target = document.getElementById(href.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        setMobileMenuOpen(false);
      }
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-[#EFDFBB] transition-all duration-300 ${
        isScrolled ? "border-b border-[#722F37]/15 py-3" : "border-b border-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6">
        <a href="#" className="flex shrink-0 items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-[#722F37]">
            <Cpu className="size-[18px] text-[#EFDFBB]" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap text-sm font-bold tracking-tight text-[#722F37]">
              Laboratory of System Enterprise
            </span>
            <span className="whitespace-nowrap text-[11px] text-[#722F37]/60">
              Sistem Informasi · Universitas Andalas
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="whitespace-nowrap text-sm font-medium text-[#722F37]/70 transition-colors hover:text-[#722F37]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a
          href="#recruitment"
          onClick={(e) => handleScrollTo(e, "#recruitment")}
          className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#722F37] px-4 py-2 text-sm font-semibold text-[#EFDFBB] transition-colors hover:bg-[#582229] lg:inline-flex"
        >
          Daftar Asisten
          <ArrowUpRight className="size-4" />
        </a>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg border border-[#722F37]/30 p-2 text-[#722F37] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mt-3 space-y-1 border-t border-[#722F37]/15 bg-[#EFDFBB] px-6 pb-6 pt-4 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[#722F37] hover:bg-[#722F37]/10"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#recruitment"
            onClick={(e) => handleScrollTo(e, "#recruitment")}
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#722F37] px-4 py-2.5 text-sm font-semibold text-[#EFDFBB]"
          >
            Daftar Asisten
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      )}
    </header>
  );
}
