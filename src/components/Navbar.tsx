"use client";

import * as React from "react";
import { Menu, X, ArrowUpRight, Cpu } from "lucide-react";

const navLinks = [
  { name: "Beranda", href: "#" },
  { name: "Tentang Lab", href: "#tentang-lab" },
  { name: "Riset & Klaster", href: "#riset-klaster" },
  { name: "Kegiatan", href: "#kegiatan-lab" },
  { name: "Praktikum", href: "#modul-praktikum" },
  { name: "Proyek Enterprise", href: "#proyek" },
  { name: "Tim Asisten", href: "#tim-asisten" },
  { name: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      e.preventDefault();
      const targetId = href.replace("#", "");
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        setMobileMenuOpen(false);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#EFDFBB]/95 backdrop-blur-md border-b border-[#722F37]/20 shadow-md shadow-[#722F37]/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a
            href="#"
            className="flex items-center gap-3.5 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-[#722F37] border border-[#722F37]/30 flex items-center justify-center shadow-md shadow-[#722F37]/20 group-hover:scale-105 transition-transform">
              <Cpu className="w-5 h-5 text-[#EFDFBB]" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-bold tracking-tight text-[#722F37] transition-colors">
                LABORATORY OF SYSTEM ENTERPRISE
              </span>
              <span className="text-[11px] text-[#722F37]/75 font-medium tracking-wide">
                Sistem Informasi • Universitas Andalas
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold text-[#722F37]/80 hover:text-[#722F37] hover:bg-[#722F37]/10 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#recruitment"
              onClick={(e) => handleScrollTo(e, "#recruitment")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs xl:text-sm font-semibold text-[#EFDFBB] bg-[#722F37] hover:bg-[#8A3A44] border border-[#722F37] shadow-sm hover:shadow-md hover:shadow-[#722F37]/25 transition-all duration-300 active:scale-95"
            >
              <span>Daftar Asisten</span>
              <ArrowUpRight className="w-4 h-4 text-[#EFDFBB]" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/80 border border-[#722F37]/30 text-[#722F37] hover:bg-white transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#160B0D]/95 backdrop-blur-xl border-b border-[#722F37] px-4 pt-4 pb-6 space-y-2 mt-2 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#D8C398] hover:text-[#EFDFBB] hover:bg-[#722F37]/40 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-[#3A1218]">
            <a
              href="#recruitment"
              onClick={(e) => handleScrollTo(e, "#recruitment")}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#EFDFBB] bg-gradient-to-r from-[#722F37] to-[#722F37] border border-[#D8C398]/40"
            >
              <span>Open Recruitment Asisten</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
