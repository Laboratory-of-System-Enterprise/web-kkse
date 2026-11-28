"use client";

import * as React from "react";
import { Menu, X, Globe, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Tentang Lab", href: "#tentang-lab" },
  { name: "Klaster Riset", href: "#riset-klaster" },
  { name: "Kegiatan", href: "#kegiatan-lab" },
  { name: "Praktikum", href: "#modul-praktikum" },
  { name: "Tim Asisten", href: "#tim-asisten" },
  { name: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  // navStage: "hidden" (during initial knockout text & zoom), "hero" (over the revealed image section 1), "solid" (on subsequent sections)
  const [navStage, setNavStage] = React.useState<"hidden" | "hero" | "solid">("hidden");

  React.useEffect(() => {
    const handleScroll = () => {
      const vh = window.innerHeight || 800;
      const y = window.scrollY;
      // HeroSection track is 260vh tall (160vh of scroll distance).
      // Zoom completes around 0.54 * 160vh = ~0.86 * vh.
      if (y < vh * 0.82) {
        setNavStage("hidden");
      } else if (y < vh * 1.65) {
        setNavStage("hero");
      } else {
        setNavStage("solid");
      }
    };
    const onHeroProgress = (e: Event) => {
      const p = (e as CustomEvent<number>).detail;
      const vh = window.innerHeight || 800;
      if (window.scrollY >= vh * 1.65) {
        setNavStage("solid");
      } else if (p < 0.52) {
        setNavStage("hidden");
      } else {
        setNavStage("hero");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    window.addEventListener("lse-hero-progress", onHeroProgress as EventListener);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("lse-hero-progress", onHeroProgress as EventListener);
    };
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

  const isHeroOverlay = navStage === "hero";
  const isHidden = navStage === "hidden";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isHidden
          ? "opacity-0 -translate-y-6 pointer-events-none"
          : isHeroOverlay
          ? "opacity-100 translate-y-0 bg-[#2A0E12]/35 backdrop-blur-md border-b border-[#EFDFBB]/15 py-4"
          : "opacity-100 translate-y-0 bg-[#EFDFBB]/95 backdrop-blur-md border-b border-[#722F37]/15 py-3.5 shadow-sm"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left Brand: Striped Circle Emblem + Condensed Uppercase Name */}
        <a href="#" className="flex shrink-0 items-center gap-3 group">
          <svg
            viewBox="0 0 32 32"
            className={`size-7 transition-transform duration-300 group-hover:scale-105 ${
              isHeroOverlay ? "text-[#EFDFBB]" : "text-[#722F37]"
            }`}
            fill="currentColor"
          >
            <rect x="4" y="10" width="2.2" height="12" rx="1.1" />
            <rect x="8" y="6" width="2.2" height="20" rx="1.1" />
            <rect x="12" y="4" width="2.2" height="24" rx="1.1" />
            <rect x="16" y="4" width="2.2" height="24" rx="1.1" />
            <rect x="20" y="6" width="2.2" height="20" rx="1.1" />
            <rect x="24" y="10" width="2.2" height="12" rx="1.1" />
          </svg>
          <span
            className={`text-base sm:text-lg uppercase tracking-[0.03em] leading-none transition-colors ${
              isHeroOverlay ? "text-[#EFDFBB]" : "text-[#722F37]"
            }`}
            style={{ fontFamily: "'Anton', Impact, sans-serif" }}
          >
            Laboratory of System Enterprise
          </span>
        </a>

        {/* Center Uppercase Navigation Links */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className={`whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                isHeroOverlay
                  ? "text-[#EFDFBB]/85 hover:text-white"
                  : "text-[#722F37]/85 hover:text-[#722F37]"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Actions: Globe Selector + Outline Pill Button */}
        <div className="hidden items-center gap-5 lg:flex">
          <button
            type="button"
            aria-label="Bahasa Indonesia"
            className={`inline-flex items-center gap-1 transition-colors ${
              isHeroOverlay
                ? "text-[#EFDFBB]/85 hover:text-white"
                : "text-[#722F37]/85 hover:text-[#722F37]"
            }`}
          >
            <Globe className="size-4" strokeWidth={1.8} />
            <ChevronDown className="size-3.5" strokeWidth={2} />
          </button>

          <a
            href="#kontak"
            onClick={(e) => handleScrollTo(e, "#kontak")}
            className={`inline-flex items-center justify-center rounded-full px-7 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] transition-all ${
              isHeroOverlay
                ? "border border-[#EFDFBB] text-[#EFDFBB] hover:bg-[#EFDFBB] hover:text-[#722F37]"
                : "border border-[#722F37] text-[#722F37] hover:bg-[#722F37] hover:text-[#FAF5EA]"
            }`}
          >
            Hubungi Lab
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`rounded-full p-2.5 lg:hidden ${
            isHeroOverlay
              ? "border border-[#EFDFBB]/40 text-[#EFDFBB]"
              : "border border-[#722F37]/30 text-[#722F37]"
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mt-3 space-y-1 border-t border-[#722F37]/15 bg-[#EFDFBB] px-6 pb-6 pt-4 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="block rounded-lg px-3 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#722F37] hover:bg-[#722F37]/10"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#kontak"
              onClick={(e) => handleScrollTo(e, "#kontak")}
              className="flex w-full items-center justify-center rounded-full border border-[#722F37] bg-[#722F37] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#FAF5EA]"
            >
              Hubungi Lab
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
