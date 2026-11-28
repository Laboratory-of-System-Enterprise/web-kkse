"use client";

import * as React from "react";
import { ArrowDown, ArrowUpRight, ShieldCheck, Layers, Workflow } from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

export function HeroSection({ onExploreClick, onRecruitmentClick }: HeroSectionProps) {
  const trackRef = React.useRef<HTMLElement | null>(null);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
      setProgress(scrolled / scrollable);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Phase 1 (0 -> 0.56): Zoom through the knockout text into the inner photograph
  const zoomRaw = Math.min(1, Math.max(0, progress / 0.56));
  const zoomEase = Math.pow(zoomRaw, 2.15);
  const maskScale = 1 + zoomEase * 24; // 1x -> 25x
  // Fade out the Dutch White mask wall smoothly during the second half of the zoom
  const maskOpacity = zoomRaw < 0.45 ? 1 : Math.max(0, 1 - (zoomRaw - 0.45) / 0.55);

  // Subtle counter-zoom on the background photo for 3D camera depth (1.12x -> 1.0x)
  const imageScale = 1.12 - zoomRaw * 0.12;

  // Phase 2 (0.50 -> 0.82): Once inside the photograph, reveal the new Section 1 UI
  const heroUiProgress = Math.min(1, Math.max(0, (progress - 0.5) / 0.32));
  const heroOverlayOpacity = Math.min(1, Math.max(0, (progress - 0.35) / 0.35));

  return (
    <section
      ref={trackRef}
      className="relative w-full bg-[#EFDFBB]"
      style={{ height: "280vh" }}
    >
      {/* Sticky 100vh Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#EFDFBB]">
        {/* =================================================================
            LAYER 1 (BASE): THE PHOTOGRAPH INSIDE THE LETTERS
            Becomes the full-screen background of the new Section 1 after zoom
           ================================================================= */}
        <div
          className="absolute inset-0 h-full w-full will-change-transform"
          style={{
            transform: `scale(${imageScale.toFixed(4)})`,
            transformOrigin: "center center",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2200&q=85"
            alt="Laboratory of System Enterprise"
            className="h-full w-full object-cover object-center"
          />
          {/* Subtle warm tone grade while seen through the letters */}
          <div className="absolute inset-0 bg-[#722F37]/15 mix-blend-multiply" />
        </div>

        {/* =================================================================
            LAYER 2 (REVEALED SECTION 1): APPEARS WHEN ZOOM LANDS INSIDE IMAGE
           ================================================================= */}
        <div
          className="absolute inset-0 flex flex-col justify-between transition-opacity duration-150"
          style={{
            opacity: heroOverlayOpacity,
            pointerEvents: heroUiProgress > 0.4 ? "auto" : "none",
          }}
        >
          {/* Editorial Wine & Dark Glass Gradient Scrim over the Photo */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F0A0D]/92 via-[#4E1D23]/65 to-[#1F0A0D]/50" />

          {/* Top spacing for fixed Navbar */}
          <div className="h-20 shrink-0" />

          {/* Main Section 1 Content Inside the Image */}
          <div
            className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 text-center will-change-transform"
            style={{
              opacity: heroUiProgress,
              transform: `translateY(${((1 - heroUiProgress) * 36).toFixed(1)}px)`,
            }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EFDFBB]/30 bg-[#EFDFBB]/10 px-4 py-1.5 backdrop-blur-md">
              <span className="size-2 rounded-full bg-[#EFDFBB]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#EFDFBB]">
                Jurusan Sistem Informasi · Universitas Andalas · Room B.304
              </span>
            </div>

            <h2
              className="mt-6 text-5xl sm:text-7xl lg:text-[5.5rem] uppercase tracking-[0.02em] text-[#EFDFBB] leading-[0.96]"
              style={{ fontFamily: "'Anton', Impact, sans-serif" }}
            >
              Laboratory of System Enterprise
            </h2>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#FAF5EA]/85">
              Pusat keunggulan akademik, riset arsitektur korporat (TOGAF 10), implementasi ERP terintegrasi
              (SAP S/4HANA &amp; Odoo), serta analitik proses bisnis (Celonis &amp; BPMN 2.0).
            </p>

            {/* Quick Pillar Badges */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EFDFBB]/25 bg-[#EFDFBB]/10 px-4 py-1.5 text-xs font-semibold text-[#EFDFBB] backdrop-blur-sm">
                <Layers className="size-3.5" />
                TOGAF 10 Architecture
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EFDFBB]/25 bg-[#EFDFBB]/10 px-4 py-1.5 text-xs font-semibold text-[#EFDFBB] backdrop-blur-sm">
                <ShieldCheck className="size-3.5" />
                SAP University Alliances
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EFDFBB]/25 bg-[#EFDFBB]/10 px-4 py-1.5 text-xs font-semibold text-[#EFDFBB] backdrop-blur-sm">
                <Workflow className="size-3.5" />
                Celonis Process Mining
              </span>
            </div>

            {/* Paired Pill CTA Buttons */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#tentang-lab"
                onClick={(e) => {
                  e.preventDefault();
                  if (onExploreClick) onExploreClick();
                  else scrollTo("tentang-lab");
                }}
                className="inline-flex w-56 sm:w-64 items-center justify-center gap-2 rounded-full bg-[#EFDFBB] py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-[#722F37] shadow-lg transition-all hover:bg-white active:scale-[0.98]"
              >
                <span>Jelajahi Profil Lab</span>
                <ArrowDown className="size-4" />
              </a>

              <a
                href="#kegiatan-lab"
                onClick={(e) => {
                  e.preventDefault();
                  if (onRecruitmentClick) onRecruitmentClick();
                  else scrollTo("kegiatan-lab");
                }}
                className="inline-flex w-56 sm:w-64 items-center justify-center gap-2 rounded-full border border-[#EFDFBB]/60 bg-transparent py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-[#EFDFBB] backdrop-blur-sm transition-all hover:bg-[#EFDFBB] hover:text-[#722F37] active:scale-[0.98]"
              >
                <span>Kegiatan Kami</span>
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          {/* Bottom Stats Strip Inside Section 1 */}
          <div
            className="relative z-10 border-t border-[#EFDFBB]/15 bg-[#1F0A0D]/40 backdrop-blur-md"
            style={{ opacity: heroUiProgress }}
          >
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 py-5 lg:px-10">
              <div className="flex flex-wrap items-center gap-10 sm:gap-16">
                <div>
                  <p className="text-2xl font-black text-[#EFDFBB]">4</p>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EFDFBB]/70">
                    Klaster Riset Utama
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-black text-[#EFDFBB]">15+</p>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EFDFBB]/70">
                    Partner &amp; Aliansi Industri
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-black text-[#EFDFBB]">500+</p>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EFDFBB]/70">
                    Jaringan Alumni Enterprise
                  </p>
                </div>
              </div>

              <a
                href="#tentang-lab"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("tentang-lab");
                }}
                className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#EFDFBB]/85 hover:text-white"
              >
                <span>Scroll ke Section Berikutnya</span>
                <span className="flex size-9 items-center justify-center rounded-full border border-[#EFDFBB]/30">
                  <ArrowDown className="size-4" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* =================================================================
            LAYER 3 (FRONT PORTAL MASK): DUTCH WHITE WALL WITH KNOCKOUT TEXT
            At scroll=0, only the giant text is visible (no navbar, no buttons).
            Scrolling zooms into the text cutout until the full image takes over.
           ================================================================= */}
        {maskOpacity > 0.001 && (
          <div
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center will-change-transform"
            style={{
              opacity: maskOpacity,
              transform: `scale(${maskScale.toFixed(4)})`,
              // Pivot slightly inside the upper-center letter stems so the camera flies straight through a glyph window
              transformOrigin: "50% 42%",
            }}
          >
            <h1 className="sr-only">Laboratory of System Enterprise</h1>

            <svg
              viewBox="0 0 1600 900"
              preserveAspectRatio="xMidYMid meet"
              className="h-full w-full select-none overflow-visible"
              role="img"
              aria-label="Laboratory of System Enterprise"
            >
              <defs>
                <mask
                  id="lse-portal-cutout-mask"
                  maskUnits="userSpaceOnUse"
                  x="-1600"
                  y="-900"
                  width="4800"
                  height="2700"
                >
                  {/* White = solid Dutch White (#EFDFBB) background */}
                  <rect x="-1600" y="-900" width="4800" height="2700" fill="white" />

                  {/* Black = transparent cutout window revealing the photo behind */}
                  <text
                    x="800"
                    y="432"
                    textAnchor="middle"
                    textLength="1520"
                    lengthAdjust="spacingAndGlyphs"
                    fontFamily="'Anton', Impact, 'Arial Black', sans-serif"
                    fontSize="355"
                    fontWeight="900"
                    letterSpacing="4"
                    fill="black"
                  >
                    LABORATORY OF
                  </text>

                  <text
                    x="800"
                    y="768"
                    textAnchor="middle"
                    textLength="1520"
                    lengthAdjust="spacingAndGlyphs"
                    fontFamily="'Anton', Impact, 'Arial Black', sans-serif"
                    fontSize="355"
                    fontWeight="900"
                    letterSpacing="2"
                    fill="black"
                  >
                    SYSTEM ENTERPRISE
                  </text>
                </mask>
              </defs>

              {/* Solid Dutch White wall with the giant text punched out */}
              <rect
                x="-1600"
                y="-900"
                width="4800"
                height="2700"
                fill="#EFDFBB"
                mask="url(#lse-portal-cutout-mask)"
              />
            </svg>
          </div>
        )}
      </div>
    </section>
  );
}

export default HeroSection;
