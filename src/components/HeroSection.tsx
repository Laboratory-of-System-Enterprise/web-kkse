"use client";

import * as React from "react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

export function HeroSection({ onExploreClick, onRecruitmentClick }: HeroSectionProps) {
  const trackRef = React.useRef<HTMLElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const imgLayerRef = React.useRef<HTMLDivElement | null>(null);
  const contentLayerRef = React.useRef<HTMLDivElement | null>(null);
  const scrimLayerRef = React.useRef<HTMLDivElement | null>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let targetP = 0;
    let currentP = 0;
    let rafId = 0;
    let isRunning = false;

    // Cache natural text widths at base font size (200px) so we don't re-measure every frame
    let wLine1 = 1000;
    let wLine2 = 1200;
    const BASE_FONT = 200;

    const measureFonts = () => {
      ctx.font = `900 ${BASE_FONT}px 'Anton', Impact, 'Arial Black', sans-serif`;
      wLine1 = Math.max(100, ctx.measureText("LABORATORY OF").width);
      wLine2 = Math.max(100, ctx.measureText("SYSTEM ENTERPRISE").width);
    };

    const computeTarget = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
      targetP = scrolled / scrollable;
    };

    const renderFrame = (p: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (canvas.width !== Math.round(vw * dpr) || canvas.height !== Math.round(vh * dpr)) {
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
      }

      // 1. Portal Zoom Progress (0 -> 0.58 of total track)
      const zoomRaw = Math.min(1, Math.max(0, p / 0.58));
      // Smooth cubic ease-in so the zoom starts gentle and flies smoothly through the glyph
      const zoomEase = zoomRaw * zoomRaw * (2.6 - 1.6 * zoomRaw);
      const zoom = 1 + Math.pow(zoomRaw, 2.3) * 38; // 1x -> 39x
      const wallAlpha = zoomRaw < 0.52 ? 1 : Math.max(0, 1 - (zoomRaw - 0.52) / 0.44);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      if (wallAlpha > 0.002) {
        canvas.style.display = "block";
        canvas.style.opacity = wallAlpha.toFixed(4);

        // Fill solid Dutch White wall
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = "#EFDFBB";
        ctx.fillRect(0, 0, vw, vh);

        // Punch out transparent knockout letters ("LABORATORY OF / SYSTEM ENTERPRISE")
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "#000000";
        ctx.font = `900 ${BASE_FONT}px 'Anton', Impact, 'Arial Black', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // Target block dimensions at zoom = 1 (92% of viewport width, 66% of viewport height)
        const blockW = Math.min(vw * 0.93, 1380);
        const rowH = Math.min(vh * 0.32, 290);
        const gapY = Math.max(14, vh * 0.028);

        // Pivot slightly inside the upper-center glyph stem so we fly straight into the photo window
        const cx = vw * 0.5;
        const cy = vh * 0.5;
        const pivotOffsetY = -(rowH * 0.35 + gapY * 0.5);

        ctx.translate(cx, cy + pivotOffsetY * (1 - zoomEase));
        ctx.scale(zoom, zoom);
        ctx.translate(0, -pivotOffsetY * (1 - zoomEase));

        // Row 1: LABORATORY OF
        ctx.save();
        const row1Y = -(rowH * 0.5 + gapY * 0.5);
        ctx.translate(0, row1Y);
        ctx.scale(blockW / wLine1, rowH / (BASE_FONT * 0.78));
        ctx.fillText("LABORATORY OF", 0, 0);
        ctx.restore();

        // Row 2: SYSTEM ENTERPRISE
        ctx.save();
        const row2Y = rowH * 0.5 + gapY * 0.5;
        ctx.translate(0, row2Y);
        ctx.scale(blockW / wLine2, rowH / (BASE_FONT * 0.78));
        ctx.fillText("SYSTEM ENTERPRISE", 0, 0);
        ctx.restore();
      } else {
        canvas.style.display = "none";
      }
      ctx.restore();

      // 2. Background Image Depth Scale (1.10x -> 1.00x)
      if (imgLayerRef.current) {
        const imgScale = 1.1 - zoomEase * 0.1;
        imgLayerRef.current.style.transform = `scale(${imgScale.toFixed(4)})`;
      }

      // 3. New Section 1 Content Reveal (0.50 -> 0.82 of track)
      const uiP = Math.min(1, Math.max(0, (p - 0.5) / 0.32));
      const uiEase = 1 - Math.pow(1 - uiP, 3); // cubic ease-out
      const scrimP = Math.min(1, Math.max(0, (p - 0.38) / 0.34));

      if (scrimLayerRef.current) {
        scrimLayerRef.current.style.opacity = scrimP.toFixed(4);
      }

      if (contentLayerRef.current) {
        contentLayerRef.current.style.opacity = uiEase.toFixed(4);
        contentLayerRef.current.style.transform = `translate3d(0, ${((1 - uiEase) * 28).toFixed(2)}px, 0)`;
        contentLayerRef.current.style.pointerEvents = uiP > 0.45 ? "auto" : "none";
      }

      // 4. Broadcast smooth progress to Navbar via custom CSS variable on documentElement
      document.documentElement.style.setProperty("--hero-p", p.toFixed(4));
      window.dispatchEvent(new CustomEvent("lse-hero-progress", { detail: p }));
    };

    const tick = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) > 0.0003) {
        // Buttery-smooth damped interpolation (eliminates mouse-wheel step jumping)
        currentP += diff * 0.14;
        renderFrame(currentP);
        rafId = requestAnimationFrame(tick);
      } else {
        currentP = targetP;
        renderFrame(currentP);
        isRunning = false;
      }
    };

    const startLoop = () => {
      computeTarget();
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      measureFonts();
      computeTarget();
      renderFrame(currentP);
    };

    measureFonts();
    computeTarget();
    currentP = targetP;
    renderFrame(currentP);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measureFonts();
        renderFrame(currentP);
      });
    }

    window.addEventListener("scroll", startLoop, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", startLoop);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      className="relative w-full bg-[#EFDFBB]"
      style={{ height: "260vh" }}
    >
      {/* Sticky 100vh Viewport Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#EFDFBB]">
        <h1 className="sr-only">Laboratory of System Enterprise</h1>

        {/* =================================================================
            LAYER 1 (BASE): FULL-SCREEN PHOTOGRAPH
            Initially seen through the knockout letters; becomes Section 1 bg
           ================================================================= */}
        <div
          ref={imgLayerRef}
          className="absolute inset-0 h-full w-full will-change-transform"
          style={{ transform: "scale(1.1)" }}
        >
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2200&q=85"
            alt="Laboratory of System Enterprise"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#722F37]/12 mix-blend-multiply" />
        </div>

        {/* =================================================================
            LAYER 2 (SCRIM): WARM WINE EDITORIAL GRADIENT OVERLAY
           ================================================================= */}
        <div
          ref={scrimLayerRef}
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1E0A0D]/75 via-[#3D151B]/65 to-[#1E0A0D]/88"
          style={{ opacity: 0 }}
        />

        {/* =================================================================
            LAYER 3 (NEW SECTION 1 CONTENT): REVEALED AFTER ZOOM FINISHES
           ================================================================= */}
        <div
          ref={contentLayerRef}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center will-change-transform"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#EFDFBB]/80">
            Jurusan Sistem Informasi · Universitas Andalas · Room B.304
          </span>

          <h2
            className="mt-5 text-5xl sm:text-7xl lg:text-[6.2rem] uppercase tracking-[0.02em] text-[#EFDFBB] leading-[0.95]"
            style={{ fontFamily: "'Anton', Impact, sans-serif" }}
          >
            Laboratory of
            <br />
            System Enterprise
          </h2>

          <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#FAF5EA]/85">
            Pusat keunggulan riset arsitektur korporat (TOGAF 10), implementasi ERP terintegrasi
            (SAP S/4HANA &amp; Odoo), serta inovasi Process Mining &amp; BPMN.
          </p>

          {/* Clean Paired Pill CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="#tentang-lab"
              onClick={(e) => {
                e.preventDefault();
                if (onExploreClick) onExploreClick();
                else scrollTo("tentang-lab");
              }}
              className="inline-flex w-52 sm:w-60 items-center justify-center rounded-full bg-[#EFDFBB] py-4 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#722F37] transition-all hover:bg-white active:scale-[0.98]"
            >
              Jelajahi Lab
            </a>

            <a
              href="#kegiatan-lab"
              onClick={(e) => {
                e.preventDefault();
                if (onRecruitmentClick) onRecruitmentClick();
                else scrollTo("kegiatan-lab");
              }}
              className="inline-flex w-52 sm:w-60 items-center justify-center rounded-full border border-[#EFDFBB]/70 bg-transparent py-4 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#EFDFBB] transition-all hover:bg-[#EFDFBB] hover:text-[#722F37] active:scale-[0.98]"
            >
              Kegiatan Kami
            </a>
          </div>
        </div>

        {/* =================================================================
            LAYER 4 (FRONT PORTAL CANVAS): GPU 2D KNOCKOUT TEXT MASK
            Zero SVG buffer overflow, razor-sharp edges at every zoom scale
           ================================================================= */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />
      </div>
    </section>
  );
}

export default HeroSection;
