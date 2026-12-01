"use client";

import * as React from "react";
import TigerTearReveal from "@/components/ui/tiger-tear-reveal";
import LanyardBadge, { Arrow, Ornament } from "@/components/ui/lanyard-badge";
import { ArrowUpRight } from "lucide-react";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

const DISPLAY_FONT = '"Archivo Black", "Arial Black", Impact, sans-serif';

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=85";

// SVG alpha mask applying crisp diagonal scratches across the backdrop wordmark
const SCRATCH_MASK =
  'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 600 180\' preserveAspectRatio=\'none\'><defs><mask id=\'m\'><rect width=\'600\' height=\'180\' fill=\'white\'/><g fill=\'black\'><polygon points=\'4,22 24,2 26,4 7,25\'/><polygon points=\'12,26 36,4 37,6 15,29\'/><polygon points=\'19,29 31,17 32,19 21,31\'/><polygon points=\'39,144 58,128 59,130 41,146\'/><polygon points=\'46,154 68,136 69,138 48,156\'/><polygon points=\'68,166 96,142 98,144 71,168\'/><polygon points=\'78,174 108,148 110,150 82,176\'/><polygon points=\'89,179 109,161 111,163 92,181\'/><polygon points=\'116,4 140,26 138,28 113,7\'/><polygon points=\'126,0 146,18 144,20 123,2\'/><polygon points=\'134,8 148,22 146,24 132,10\'/><polygon points=\'154,104 172,88 173,90 156,106\'/><polygon points=\'186,172 212,150 214,152 189,174\'/><polygon points=\'196,179 224,154 226,156 199,181\'/><polygon points=\'206,174 220,162 222,164 208,176\'/><polygon points=\'248,6 274,30 272,32 246,8\'/><polygon points=\'259,0 282,20 280,22 257,2\'/><polygon points=\'267,12 280,24 278,26 265,14\'/><polygon points=\'310,160 338,136 340,138 313,163\'/><polygon points=\'321,170 350,144 352,146 324,173\'/><polygon points=\'334,177 355,158 357,160 337,179\'/><polygon points=\'382,8 410,32 408,34 380,10\'/><polygon points=\'395,1 418,21 416,23 393,3\'/><polygon points=\'404,13 418,25 416,27 402,15\'/><polygon points=\'446,164 474,140 476,142 449,167\'/><polygon points=\'457,174 486,148 488,150 460,177\'/><polygon points=\'469,179 488,162 490,164 472,181\'/><polygon points=\'516,12 544,36 542,38 514,14\'/><polygon points=\'529,3 554,24 552,26 527,5\'/><polygon points=\'540,16 555,29 553,31 538,18\'/><polygon points=\'548,166 576,142 578,144 551,169\'/><polygon points=\'559,176 588,150 590,152 562,179\'/><polygon points=\'570,180 592,161 594,163 573,182\'/><polygon points=\'28,84 46,69 47,71 29,86\'/><polygon points=\'112,72 128,58 129,60 113,74\'/><polygon points=\'222,94 240,109 238,111 220,96\'/><polygon points=\'286,78 306,62 308,64 288,80\'/><polygon points=\'356,94 374,78 376,80 358,96\'/><polygon points=\'422,102 442,84 444,86 424,104\'/><polygon points=\'494,76 512,60 514,62 496,78\'/><polygon points=\'566,92 586,75 588,77 568,94\'/><rect x=\'14\' y=\'36\' width=\'4\' height=\'1.5\' transform=\'rotate(-36 14 36)\'/><rect x=\'64\' y=\'132\' width=\'5\' height=\'1.5\' transform=\'rotate(-40 64 132)\'/><rect x=\'152\' y=\'32\' width=\'5\' height=\'1.5\' transform=\'rotate(38 152 32)\'/><rect x=\'230\' y=\'146\' width=\'6\' height=\'1.5\' transform=\'rotate(-38 230 146)\'/><rect x=\'294\' y=\'30\' width=\'5\' height=\'1.5\' transform=\'rotate(36 294 30)\'/><rect x=\'366\' y=\'140\' width=\'6\' height=\'1.5\' transform=\'rotate(-35 366 140)\'/><rect x=\'432\' y=\'30\' width=\'5\' height=\'1.5\' transform=\'rotate(38 432 30)\'/><rect x=\'498\' y=\'144\' width=\'6\' height=\'1.5\' transform=\'rotate(-38 498 144)\'/><rect x=\'560\' y=\'34\' width=\'5\' height=\'1.5\' transform=\'rotate(35 560 34)\'/></g></mask></defs><rect width=\'600\' height=\'180\' fill=\'white\' mask=\'url(%23m)\'/></svg>")';

const NAV_LINKS = [
  { label: "Tentang", id: "tentang-lab" },
  { label: "Riset", id: "riset-klaster" },
  { label: "Kegiatan", id: "kegiatan-lab" },
  { label: "Praktikum", id: "modul-praktikum" },
] as const;

const COMPETENCY_TAGS = [
  "Enterprise Architecture",
  "ERP · SAP & Odoo",
  "Process Mining & BPMN",
] as const;

/** Front face of the hanging LSE official ID card (224 x 336 proportioned). */
function LseCardFront() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFFDF9] text-[#722F37]">
      {/* Subtle architectural filigree matching the woven lanyard motif */}
      <Ornament
        className="pointer-events-none absolute -right-[108px] top-[98px] w-[250px] max-w-none text-[#D8C398]/55"
      />
      <Ornament
        className="pointer-events-none absolute -left-[44px] -bottom-[58px] w-[176px] max-w-none text-[#D8C398]/45"
      />
      <Arrow
        className="pointer-events-none absolute left-[20px] top-[116px] h-[200px] w-[12px] max-w-none -rotate-[14deg] text-[#D8C398]/60"
      />

      {/* Top identity stamp below the metal clip slot */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-7">
        <div className="flex size-8 items-center justify-center rounded-lg border border-[#722F37]/15 bg-[#EFDFBB]/45 p-1">
          <img
            src="/images/lse-logo.png"
            alt="Logo Resmi LSE"
            className="h-full w-full object-contain"
          />
        </div>
        <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/65">
          LSE · 2026
        </span>
      </div>

      {/* Main title block */}
      <div className="relative z-10 px-4 text-left">
        <p className="text-[8.5px] font-bold uppercase tracking-[0.22em] text-[#722F37]/75">
          Laboratory of System
        </p>
        <h1
          className="mt-0.5 text-[23px] font-black uppercase leading-[0.95] tracking-[0.01em] text-[#722F37]"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          Enterprise
        </h1>
        <div className="my-2 h-[2px] w-7 rounded-full bg-[#D8C398]" />
        <p className="text-[7.5px] font-semibold uppercase leading-snug tracking-[0.14em] text-[#722F37]/75">
          Jurusan Sistem Informasi
          <br />
          FTI Universitas Andalas
        </p>
      </div>

      {/* Bottom Deep Wine accent tab */}
      <div className="relative z-10 ml-5 flex items-center justify-between rounded-tl-[22px] bg-[#722F37] px-4 py-2.5 text-[#FAF5EA]">
        <span className="font-mono text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#EFDFBB]">
          Official Lab Pass
        </span>
        <span className="size-1.5 rounded-full bg-[#D8C398]" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Back face of the hanging LSE card: assistant identity, tracks, and affiliation. */
function LseCardBack() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFFDF9] text-[#722F37]">
      <Ornament
        className="pointer-events-none absolute -right-[36px] top-[24px] w-[140px] max-w-none text-[#D8C398]/50"
      />

      {/* Upper Assistant Role & Competency List */}
      <div className="relative z-10 px-4 pt-8">
        <div className="flex items-center gap-2">
          <Ornament className="w-5 text-[#D8C398]" />
          <span className="font-mono text-[7.5px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/65">
            Lab Identity
          </span>
        </div>

        <div className="my-2.5 h-[2px] w-5 bg-[#722F37]" />

        <div
          className="text-[14.5px] font-black uppercase leading-[1.08] tracking-tight text-[#722F37]"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          Tim Asisten &amp; Riset
        </div>
        <p className="mt-1 text-[7.5px] font-semibold uppercase tracking-[0.14em] text-[#722F37]/70">
          Pusat Riset Sistem Korporat
        </p>

        <ul className="mt-3 space-y-1.5">
          {COMPETENCY_TAGS.map((tag) => (
            <li
              key={tag}
              className="flex items-center gap-1.5 text-[8.5px] font-semibold text-[#722F37]/85"
            >
              <span className="size-1 shrink-0 rounded-full bg-[#722F37]" aria-hidden="true" />
              <span>{tag}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Deep Wine base echoing the card stock & strap tone */}
      <div className="relative z-10 flex h-[37%] flex-col justify-end overflow-hidden rounded-tl-[32px] bg-[#722F37] p-4 text-[#FAF5EA]">
        <Ornament
          className="pointer-events-none absolute -left-[28px] -top-[42px] w-[195px] max-w-none text-[#D8C398]/20"
        />
        <Arrow
          className="pointer-events-none absolute left-[135px] -top-[36px] h-[180px] w-[10px] max-w-none rotate-[62deg] text-[#D8C398]/35"
        />
        <div className="relative z-10">
          <div className="font-mono text-[7px] uppercase tracking-[0.18em] text-[#D8C398]">
            ID · LSE-UNAND-01
          </div>
          <div className="mt-0.5 text-[8.5px] font-bold leading-snug text-[#FAF5EA]">
            Fakultas Teknologi Informasi
            <br />
            Universitas Andalas
          </div>
        </div>
      </div>
    </div>
  );
}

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
      {/* Full-Screen Dutch White / Cream Hero Stage (Edge-to-Edge) */}
      <div className="relative h-[100dvh] w-full overflow-hidden bg-[#F5EBD4]">
        {/* =============================================================
            Z-0: BACKGROUND LAB PHOTOGRAPH TONED IN WARM DUTCH WHITE / CREAM
           ============================================================= */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src={HERO_IMAGE}
            alt="Suasana Laboratory of System Enterprise"
            className="h-full w-full object-cover object-center grayscale opacity-[0.17]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(250,245,234,0.82) 0%, rgba(239,223,187,0.48) 48%, rgba(250,245,234,0.88) 100%)",
            }}
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(#722F37_1px,transparent_1px)] [background-size:26px_26px] opacity-[0.06]"
            aria-hidden="true"
          />
        </div>

        {/* =============================================================
            Z-10: SUBTLE DEEP WINE DISTRESSED WORDMARK BACKDROP BEHIND LANYARD
           ============================================================= */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex select-none flex-col items-center justify-center -translate-y-6 sm:-translate-y-8 px-5 text-center"
        >
          <span className="mb-1 text-xs sm:text-lg md:text-2xl font-bold uppercase tracking-[0.26em] text-[#722F37]/30">
            Laboratory of System
          </span>
          <span
            className="inline-block uppercase leading-[0.86] tracking-[0.02em] text-[#722F37]/[0.13] text-[3.3rem] sm:text-[5.5rem] md:text-[7.4rem] lg:text-[9.2rem] font-black"
            style={{
              fontFamily: DISPLAY_FONT,
              WebkitMaskImage: SCRATCH_MASK,
              maskImage: SCRATCH_MASK,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
            }}
          >
            Enterprise
          </span>
        </div>

        {/* =============================================================
            TOP BAR: LEFT PILLS + CREAM SVG CENTER NOTCH + RIGHT PILLS
            `pointer-events-none` on wrapper keeps lanyard drag zones unobstructed
           ============================================================= */}
        <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-4 sm:px-8 sm:pt-5">
          {/* Left Navigation Pills */}
          <nav aria-label="Navigasi utama" className="pointer-events-auto hidden lg:flex items-center gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className="rounded-full border border-[#722F37]/15 bg-[#FAF5EA]/85 px-4 py-2 text-xs font-medium text-[#722F37] backdrop-blur-md transition-colors hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#FAF5EA]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Top-Center Smooth S-Curve Trapezoid Notch (Anchors Lanyard Straps Visually) */}
          <div className="pointer-events-auto absolute left-1/2 top-0 -translate-x-1/2">
            <div className="relative flex h-[62px] w-[260px] sm:h-[68px] sm:w-[300px] items-center justify-center">
              <svg
                viewBox="0 0 300 68"
                className="pointer-events-none absolute inset-0 h-full w-full text-[#EFDFBB]"
                fill="currentColor"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M 0 0 C 38 0, 50 68, 88 68 L 212 68 C 250 68, 262 0, 300 0 Z" />
                <path
                  d="M 0 0 C 38 0, 50 68, 88 68 L 212 68 C 250 68, 262 0, 300 0"
                  fill="none"
                  stroke="#722F37"
                  strokeOpacity="0.16"
                  strokeWidth="1.25"
                />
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
          <div className="pointer-events-auto ml-auto flex items-center gap-2">
            <a
              href="#tim-asisten"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("tim-asisten");
              }}
              className="hidden sm:inline-flex items-center rounded-full border border-[#722F37]/15 bg-[#FAF5EA]/85 px-4 py-2 text-xs font-medium text-[#722F37] backdrop-blur-md transition-colors hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#FAF5EA]"
            >
              Tim Asisten
            </a>

            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("kontak");
              }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#722F37]/20 bg-[#722F37] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[#FAF5EA] shadow-sm transition-colors hover:bg-[#4E1D23]"
            >
              <span>Hubungi Lab</span>
              <span className="flex size-7 items-center justify-center rounded-full bg-[#EFDFBB] text-[#722F37] transition-transform group-hover:rotate-45">
                <ArrowUpRight className="size-3.5" strokeWidth={2.4} />
              </span>
            </a>
          </div>
        </header>

        {/* =============================================================
            INTERACTIVE 3D LANYARD BADGE CENTERPIECE
           ============================================================= */}
        <LanyardBadge
          className="z-20"
          front={<LseCardFront />}
          back={<LseCardBack />}
          strapText="laboratory of system"
          strapLabel="LSE UNAND"
          strapColor="#722F37"
          inkColor="#D8C398"
          cardColor="#FFFDF9"
          surfaceTone="light"
          cardWidth={224}
          bottomReserve={84}
          flipButtonPosition="bottom-center"
          flipLabels={{ showBack: "Lihat Sisi Belakang", showFront: "Lihat Sisi Depan" }}
          height="100dvh"
        />
      </div>
    </TigerTearReveal>
  );
}

export default HeroSection;
