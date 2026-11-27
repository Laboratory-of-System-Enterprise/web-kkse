"use client";

import * as React from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Tentang Lab", href: "#tentang-lab" },
  { name: "Klaster Riset", href: "#riset-klaster" },
  { name: "Kegiatan & Acara", href: "#kegiatan-lab" },
  { name: "Praktikum", href: "#modul-praktikum" },
  { name: "Tim Asisten", href: "#tim-asisten" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF5EA]/95 backdrop-blur-md border-b border-[#722F37]/12 py-3.5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Left Brand Mark (matches HOPE RISE emblem + uppercase title) */}
        <a href="#" className="flex shrink-0 items-center gap-3 group">
          <svg
            viewBox="0 0 36 36"
            className="size-8 text-[#722F37] transition-transform duration-300 group-hover:scale-105"
            fill="none"
          >
            {/* Central oval core */}
            <ellipse cx="18" cy="18" rx="5.2" ry="7.2" fill="currentColor" />
            {/* Top & Bottom nodes */}
            <circle cx="18" cy="6" r="2.6" fill="currentColor" />
            <circle cx="18" cy="30" r="2.6" fill="currentColor" />
            {/* Side rings */}
            <ellipse cx="8.5" cy="18" rx="2.6" ry="4.5" stroke="currentColor" strokeWidth="2" />
            <ellipse cx="27.5" cy="18" rx="2.6" ry="4.5" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#722F37]">
            Laboratory of System Enterprise
          </span>
        </a>

        {/* Center Uppercase Navigation Links */}
        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.13em] text-[#722F37]/80 transition-colors hover:text-[#722F37]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Actions: Circular Phone Icon + Outline Pill CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="#kontak"
            onClick={(e) => handleScrollTo(e, "#kontak")}
            aria-label="Hubungi Laboratorium"
            className="flex size-10 items-center justify-center rounded-full border border-[#722F37]/25 text-[#722F37] transition-colors hover:border-[#722F37] hover:bg-[#722F37]/5"
          >
            <Phone className="size-4" />
          </a>
          <a
            href="#recruitment"
            onClick={(e) => handleScrollTo(e, "#recruitment")}
            className="inline-flex items-center justify-center rounded-full border border-[#722F37]/25 px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#722F37] transition-all hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#FAF5EA]"
          >
            Daftar Asisten
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-full border border-[#722F37]/25 p-2.5 text-[#722F37] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mt-3 space-y-1 border-t border-[#722F37]/15 bg-[#FAF5EA] px-6 pb-6 pt-4 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="block rounded-lg px-3 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#722F37] hover:bg-[#722F37]/10"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-2 pt-3">
            <a
              href="#kontak"
              onClick={(e) => handleScrollTo(e, "#kontak")}
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#722F37]/25 text-[#722F37]"
            >
              <Phone className="size-4" />
            </a>
            <a
              href="#recruitment"
              onClick={(e) => handleScrollTo(e, "#recruitment")}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#722F37] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF5EA]"
            >
              Daftar Asisten
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
