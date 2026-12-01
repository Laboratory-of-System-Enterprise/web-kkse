"use client";

import * as React from "react";
import TigerTearReveal from "@/components/ui/tiger-tear-reveal";
import { ArrowUpRight, ArrowDown } from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

/**
 * Letakkan file foto bersama asisten lab di: public/images/foto-bersama-asisten.jpg
 * atau ganti URL di bawah ini.
 */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=85";

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <TigerTearReveal
      tagline="LABORATORY OF SYSTEM"
      word="ENTERPRISE"
      paper="#EFDFBB"
      ink="#722F37"
      taglineColor="#4E1D23"
      height="100dvh"
      hint={false}
    >
      {/* Full-Screen Hero Canvas (Edge-to-Edge) */}
      <div className="h-[100dvh] w-full bg-[#1A080B]">
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1A080B]">
          {/* =============================================================
              BACKGROUND PHOTO (Foto Bersama Asisten Lab)
             ============================================================= */}
          <div className="absolute inset-0">
            <img
              src={HERO_IMAGE}
              alt="Laboratory of System Enterprise"
              className="h-full w-full object-cover object-center"
            />
            {/* Clean, uniform editorial gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75" />
          </div>

          {/* =============================================================
              TOP BAR: LEFT PILLS + SMOOTH SVG CENTER NOTCH + RIGHT PILLS
             ============================================================= */}
          <div className="relative z-20 flex items-center justify-between px-5 pt-4 sm:px-8 sm:pt-5">
            {/* Left Navigation Pills */}
            <nav className="hidden lg:flex items-center gap-2">
              {[
                { label: "Tentang", id: "tentang-lab" },
                { label: "Riset", id: "riset-klaster" },
                { label: "Kegiatan", id: "kegiatan-lab" },
                { label: "Praktikum", id: "modul-praktikum" },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md transition-colors hover:border-white/45 hover:bg-white/15 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Top-Center Smooth S-Curve Trapezoid Notch (Single Continuous SVG) */}
            <div className="pointer-events-auto absolute left-1/2 top-0 -translate-x-1/2">
              <div className="relative flex h-[62px] w-[260px] sm:h-[68px] sm:w-[300px] items-center justify-center">
                <svg
                  viewBox="0 0 300 68"
                  className="pointer-events-none absolute inset-0 h-full w-full text-[#EFDFBB]"
                  fill="currentColor"
                  preserveAspectRatio="none"
                >
                  <path d="M 0 0 C 38 0, 50 68, 88 68 L 212 68 C 250 68, 262 0, 300 0 Z" />
                </svg>

                <a
                  href="#tentang-lab"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onExploreClick) onExploreClick();
                    else scrollTo("tentang-lab");
                  }}
                  aria-label="Laboratory of System Enterprise"
                  className="relative z-10 -mt-1 flex items-center justify-center transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src="/images/lse-logo.png"
                    alt="Logo LSE"
                    className="size-9 sm:size-10 object-contain"
                  />
                </a>
              </div>
            </div>

            {/* Right Action Pills */}
            <div className="ml-auto flex items-center gap-2">
              <a
                href="#tim-asisten"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("tim-asisten");
                }}
                className="hidden sm:inline-flex items-center rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md transition-colors hover:border-white/45 hover:bg-white/15"
              >
                Tim Asisten
              </a>

              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("kontak");
                }}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#140608]/90 py-1.5 pl-4 pr-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#722F37]"
              >
                <span>Hubungi Lab</span>
                <span className="flex size-7 items-center justify-center rounded-full bg-[#EFDFBB] text-[#722F37] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.4} />
                </span>
              </a>
            </div>
          </div>

          {/* =============================================================
              CENTER DISPLAY HEADLINE (Bold Distressed Poster Style)
             ============================================================= */}
          <div className="relative z-10 mx-auto my-auto flex w-full max-w-6xl flex-col items-center px-5 text-center">
            <h1 className="flex flex-col items-center">
              <span className="mb-0.5 sm:mb-1 text-xs sm:text-lg md:text-2xl font-bold uppercase tracking-[0.22em] text-[#FAF5EA]/75">
                Laboratory of System
              </span>
              <span
                className="relative inline-block select-none uppercase leading-[0.86] tracking-[0.02em] text-white drop-shadow-[0_12px_32px_rgba(0,0,0,0.5)] text-[3.1rem] sm:text-[5.3rem] md:text-[7rem] lg:text-[8.6rem] font-black"
                style={{
                  fontFamily: '"Archivo Black", "Arial Black", Impact, sans-serif',
                  WebkitMaskImage:
                    'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 600 180\' preserveAspectRatio=\'none\'><defs><mask id=\'m\'><rect width=\'600\' height=\'180\' fill=\'white\'/><g fill=\'black\'><polygon points=\'4,22 24,2 26,4 7,25\'/><polygon points=\'12,26 36,4 37,6 15,29\'/><polygon points=\'19,29 31,17 32,19 21,31\'/><polygon points=\'39,144 58,128 59,130 41,146\'/><polygon points=\'46,154 68,136 69,138 48,156\'/><polygon points=\'68,166 96,142 98,144 71,168\'/><polygon points=\'78,174 108,148 110,150 82,176\'/><polygon points=\'89,179 109,161 111,163 92,181\'/><polygon points=\'116,4 140,26 138,28 113,7\'/><polygon points=\'126,0 146,18 144,20 123,2\'/><polygon points=\'134,8 148,22 146,24 132,10\'/><polygon points=\'154,104 172,88 173,90 156,106\'/><polygon points=\'186,172 212,150 214,152 189,174\'/><polygon points=\'196,179 224,154 226,156 199,181\'/><polygon points=\'206,174 220,162 222,164 208,176\'/><polygon points=\'248,6 274,30 272,32 246,8\'/><polygon points=\'259,0 282,20 280,22 257,2\'/><polygon points=\'267,12 280,24 278,26 265,14\'/><polygon points=\'310,160 338,136 340,138 313,163\'/><polygon points=\'321,170 350,144 352,146 324,173\'/><polygon points=\'334,177 355,158 357,160 337,179\'/><polygon points=\'382,8 410,32 408,34 380,10\'/><polygon points=\'395,1 418,21 416,23 393,3\'/><polygon points=\'404,13 418,25 416,27 402,15\'/><polygon points=\'446,164 474,140 476,142 449,167\'/><polygon points=\'457,174 486,148 488,150 460,177\'/><polygon points=\'469,179 488,162 490,164 472,181\'/><polygon points=\'516,12 544,36 542,38 514,14\'/><polygon points=\'529,3 554,24 552,26 527,5\'/><polygon points=\'540,16 555,29 553,31 538,18\'/><polygon points=\'548,166 576,142 578,144 551,169\'/><polygon points=\'559,176 588,150 590,152 562,179\'/><polygon points=\'570,180 592,161 594,163 573,182\'/><polygon points=\'28,84 46,69 47,71 29,86\'/><polygon points=\'112,72 128,58 129,60 113,74\'/><polygon points=\'222,94 240,109 238,111 220,96\'/><polygon points=\'286,78 306,62 308,64 288,80\'/><polygon points=\'356,94 374,78 376,80 358,96\'/><polygon points=\'422,102 442,84 444,86 424,104\'/><polygon points=\'494,76 512,60 514,62 496,78\'/><polygon points=\'566,92 586,75 588,77 568,94\'/><rect x=\'14\' y=\'36\' width=\'4\' height=\'1.5\' transform=\'rotate(-36 14 36)\'/><rect x=\'64\' y=\'132\' width=\'5\' height=\'1.5\' transform=\'rotate(-40 64 132)\'/><rect x=\'152\' y=\'32\' width=\'5\' height=\'1.5\' transform=\'rotate(38 152 32)\'/><rect x=\'230\' y=\'146\' width=\'6\' height=\'1.5\' transform=\'rotate(-38 230 146)\'/><rect x=\'294\' y=\'30\' width=\'5\' height=\'1.5\' transform=\'rotate(36 294 30)\'/><rect x=\'366\' y=\'140\' width=\'6\' height=\'1.5\' transform=\'rotate(-35 366 140)\'/><rect x=\'432\' y=\'30\' width=\'5\' height=\'1.5\' transform=\'rotate(38 432 30)\'/><rect x=\'498\' y=\'144\' width=\'6\' height=\'1.5\' transform=\'rotate(-38 498 144)\'/><rect x=\'560\' y=\'34\' width=\'5\' height=\'1.5\' transform=\'rotate(35 560 34)\'/></g></mask></defs><rect width=\'600\' height=\'180\' fill=\'white\' mask=\'url(%23m)\'/></svg>")',
                  maskImage:
                    'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 600 180\' preserveAspectRatio=\'none\'><defs><mask id=\'m\'><rect width=\'600\' height=\'180\' fill=\'white\'/><g fill=\'black\'><polygon points=\'4,22 24,2 26,4 7,25\'/><polygon points=\'12,26 36,4 37,6 15,29\'/><polygon points=\'19,29 31,17 32,19 21,31\'/><polygon points=\'39,144 58,128 59,130 41,146\'/><polygon points=\'46,154 68,136 69,138 48,156\'/><polygon points=\'68,166 96,142 98,144 71,168\'/><polygon points=\'78,174 108,148 110,150 82,176\'/><polygon points=\'89,179 109,161 111,163 92,181\'/><polygon points=\'116,4 140,26 138,28 113,7\'/><polygon points=\'126,0 146,18 144,20 123,2\'/><polygon points=\'134,8 148,22 146,24 132,10\'/><polygon points=\'154,104 172,88 173,90 156,106\'/><polygon points=\'186,172 212,150 214,152 189,174\'/><polygon points=\'196,179 224,154 226,156 199,181\'/><polygon points=\'206,174 220,162 222,164 208,176\'/><polygon points=\'248,6 274,30 272,32 246,8\'/><polygon points=\'259,0 282,20 280,22 257,2\'/><polygon points=\'267,12 280,24 278,26 265,14\'/><polygon points=\'310,160 338,136 340,138 313,163\'/><polygon points=\'321,170 350,144 352,146 324,173\'/><polygon points=\'334,177 355,158 357,160 337,179\'/><polygon points=\'382,8 410,32 408,34 380,10\'/><polygon points=\'395,1 418,21 416,23 393,3\'/><polygon points=\'404,13 418,25 416,27 402,15\'/><polygon points=\'446,164 474,140 476,142 449,167\'/><polygon points=\'457,174 486,148 488,150 460,177\'/><polygon points=\'469,179 488,162 490,164 472,181\'/><polygon points=\'516,12 544,36 542,38 514,14\'/><polygon points=\'529,3 554,24 552,26 527,5\'/><polygon points=\'540,16 555,29 553,31 538,18\'/><polygon points=\'548,166 576,142 578,144 551,169\'/><polygon points=\'559,176 588,150 590,152 562,179\'/><polygon points=\'570,180 592,161 594,163 573,182\'/><polygon points=\'28,84 46,69 47,71 29,86\'/><polygon points=\'112,72 128,58 129,60 113,74\'/><polygon points=\'222,94 240,109 238,111 220,96\'/><polygon points=\'286,78 306,62 308,64 288,80\'/><polygon points=\'356,94 374,78 376,80 358,96\'/><polygon points=\'422,102 442,84 444,86 424,104\'/><polygon points=\'494,76 512,60 514,62 496,78\'/><polygon points=\'566,92 586,75 588,77 568,94\'/><rect x=\'14\' y=\'36\' width=\'4\' height=\'1.5\' transform=\'rotate(-36 14 36)\'/><rect x=\'64\' y=\'132\' width=\'5\' height=\'1.5\' transform=\'rotate(-40 64 132)\'/><rect x=\'152\' y=\'32\' width=\'5\' height=\'1.5\' transform=\'rotate(38 152 32)\'/><rect x=\'230\' y=\'146\' width=\'6\' height=\'1.5\' transform=\'rotate(-38 230 146)\'/><rect x=\'294\' y=\'30\' width=\'5\' height=\'1.5\' transform=\'rotate(36 294 30)\'/><rect x=\'366\' y=\'140\' width=\'6\' height=\'1.5\' transform=\'rotate(-35 366 140)\'/><rect x=\'432\' y=\'30\' width=\'5\' height=\'1.5\' transform=\'rotate(38 432 30)\'/><rect x=\'498\' y=\'144\' width=\'6\' height=\'1.5\' transform=\'rotate(-38 498 144)\'/><rect x=\'560\' y=\'34\' width=\'5\' height=\'1.5\' transform=\'rotate(35 560 34)\'/></g></mask></defs><rect width=\'600\' height=\'180\' fill=\'white\' mask=\'url(%23m)\'/></svg>")',
                  WebkitMaskSize: "100% 100%",
                  maskSize: "100% 100%",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                }}
              >
                Enterprise
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-sm sm:text-base font-normal leading-relaxed text-white/80">
              Pusat riset arsitektur korporat, ERP terintegrasi, dan process mining
              Jurusan Sistem Informasi Universitas Andalas.
            </p>
          </div>

          {/* Bottom spacer to keep center headline balanced vertically */}
          <div className="h-10 shrink-0" aria-hidden="true" />
        </div>
      </div>
    </TigerTearReveal>
  );
}

export default HeroSection;
