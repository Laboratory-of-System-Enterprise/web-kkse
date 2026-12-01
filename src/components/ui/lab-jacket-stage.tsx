"use client";

import * as React from "react";
import { RotateCw, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface JacketAttribute {
  id: string;
  side: "front" | "back";
  column: "left" | "right";
  badge: string;
  title: string;
  meaning: string;
  /** Pin position in percentage (0..100) relative to aligned 900x1020 jacket canvas */
  pinX: number;
  pinY: number;
}

const JACKET_ATTRIBUTES: JacketAttribute[] = [
  // ================= FRONT ATTRIBUTES =================
  {
    id: "collar-wine",
    side: "front",
    column: "left",
    badge: "01 · KERAH",
    title: "Kerah Deep Wine (#722F37)",
    meaning:
      "Simbol integritas akademik, keteguhan analisis sistem, dan kehormatan korps asisten LSE.",
    pinX: 42.5,
    pinY: 16.0,
  },
  {
    id: "emblem-e",
    side: "front",
    column: "left",
    badge: "02 · DADA KANAN",
    title: 'Emblem Sirkuit "E"',
    meaning:
      "Jalur sirkuit huruf E melambangkan konektivitas Enterprise Architecture, aliran ERP, dan otomasi proses bisnis.",
    pinX: 33.8,
    pinY: 31.5,
  },
  {
    id: "canvas-cream",
    side: "front",
    column: "left",
    badge: "03 · MATERIAL",
    title: "Canvas Dutch Cream (#EFDFBB)",
    meaning:
      "Warna dasar melambangkan keterbukaan kolaborasi ilmiah dan fondasi arsitektur informasi yang bersih.",
    pinX: 37.8,
    pinY: 64.0,
  },
  {
    id: "name-tag",
    side: "front",
    column: "right",
    badge: "04 · DADA KIRI",
    title: "Badge Identitas DSI.SE.I.01",
    meaning:
      "Penanda resmi anggota Departemen Sistem Informasi – System Enterprise beserta kode registrasi korps asisten.",
    pinX: 73.2,
    pinY: 33.8,
  },
  {
    id: "patch-g1",
    side: "front",
    column: "right",
    badge: "05 · LENGAN KIRI",
    title: "Patch Generasi Pertama (G'1)",
    meaning:
      "Menandai garis angkatan dan estafet kepeloporan asisten dalam riset serta pengajaran praktikum ERP & MPB.",
    pinX: 83.8,
    pinY: 42.8,
  },

  // ================= BACK ATTRIBUTES =================
  {
    id: "back-collar",
    side: "back",
    column: "left",
    badge: "01 · KONSTRUKSI",
    title: "Yoke Bahu & Kerah Ganda",
    meaning:
      "Konstruksi jahitan ganda berdaya tahan tinggi untuk mendukung mobilitas praktikum, studi kasus, dan riset lapangan.",
    pinX: 41.5,
    pinY: 14.5,
  },
  {
    id: "back-patch-g1",
    side: "back",
    column: "left",
    badge: "02 · LENGAN",
    title: "Emblem Angkatan Asisten",
    meaning:
      "Identitas lintas angkatan yang mengikat solidaritas asisten aktif hingga Alumni Hall of Fame LSE Unand.",
    pinX: 12.8,
    pinY: 35.8,
  },
  {
    id: "back-typography",
    side: "back",
    column: "right",
    badge: "03 · PUNGGUNG ATAS",
    title: '"Laboratory of Enterprise System"',
    meaning:
      "Tipografi khas punggung menegaskan misi keilmuan inti pada rekayasa proses bisnis dan sistem informasi perusahaan.",
    pinX: 68.5,
    pinY: 29.8,
  },
  {
    id: "back-lse-seal",
    side: "back",
    column: "right",
    badge: "04 · SEGEL RESMI",
    title: 'Oval "LSE · Information System"',
    meaning:
      "Segel afiliasi resmi di Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas.",
    pinX: 62.5,
    pinY: 46.2,
  },
];

function normalizeAngleDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/**
 * Interactive 3D volumetric jacket viewer with real-time SVG leader arrows pointing
 * to attributes on both front and back faces as the user drags/rotates 360 degrees.
 */
export function LabJacketStage() {
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const garmentRef = React.useRef<HTMLDivElement | null>(null);
  const rotorRef = React.useRef<HTMLDivElement | null>(null);
  const coreWrapRef = React.useRef<HTMLDivElement | null>(null);
  const sheenFrontRef = React.useRef<HTMLDivElement | null>(null);
  const sheenBackRef = React.useRef<HTMLDivElement | null>(null);
  const cardRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const lineRefs = React.useRef<Record<string, SVGPathElement | null>>({});
  const pinRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const svgRef = React.useRef<SVGSVGElement | null>(null);

  const [facingSide, setFacingSide] = React.useState<"front" | "back">("front");
  const [faceStrength, setFaceStrength] = React.useState<number>(1);
  const [autoSpin, setAutoSpin] = React.useState<boolean>(false);
  const [activeId, setActiveId] = React.useState<string>("emblem-e");
  const [dragging, setDragging] = React.useState<boolean>(false);

  const sim = React.useRef({
    ry: 0,
    targetRy: 0,
    vy: 0,
    rx: 0,
    targetRx: 0,
    vrx: 0,
    autoSpin: false,
    isDragging: false,
    dragStartX: 0,
    dragStartRy: 0,
    lastPointerX: 0,
    lastPointerT: 0,
    raf: 0,
    lastTime: 0,
    facing: "front" as "front" | "back",
    strength: 1,
  });

  // Update exact SVG leader lines & pin overlay coordinates every animation frame
  const syncCalloutGeometry = React.useCallback((ryDeg: number, rxDeg: number, side: "front" | "back", vis: number) => {
    const stage = stageRef.current;
    const garment = garmentRef.current;
    const svg = svgRef.current;
    if (!stage || !garment || !svg) return;

    const stageRect = stage.getBoundingClientRect();
    const gRect = garment.getBoundingClientRect();
    if (stageRect.width < 10 || gRect.width < 10) return;

    const sw = stageRect.width;
    const sh = stageRect.height;
    svg.setAttribute("viewBox", `0 0 ${sw} ${sh}`);

    const radY = (ryDeg * Math.PI) / 180;
    const radX = (rxDeg * Math.PI) / 180;
    const cosY = Math.cos(radY);
    const sinY = Math.sin(radY);
    const cosX = Math.cos(radX);

    if (coreWrapRef.current) {
      coreWrapRef.current.style.opacity = Math.pow(Math.abs(sinY), 1.4).toFixed(3);
    }

    const gCx = gRect.left - stageRect.left + gRect.width / 2;
    const gCy = gRect.top - stageRect.top + gRect.height / 2;

    const attrs = JACKET_ATTRIBUTES.filter((a) => a.side === side);
    for (const attr of attrs) {
      const card = cardRefs.current[attr.id];
      const path = lineRefs.current[attr.id];
      const pinBtn = pinRefs.current[attr.id];

      // Local centered coordinate in unrotated garment space
      const lx = ((attr.pinX - 50) / 100) * gRect.width;
      const ly = ((attr.pinY - 50) / 100) * gRect.height;
      // Rotate horizontally around Y (mirror lx when showing rotated 180 back face)
      const faceSign = side === "front" ? 1 : -1;
      const rxLocal = lx * faceSign;
      const zOff = 6 * faceSign;

      const wx = rxLocal * cosY + zOff * sinY;
      const wy = ly * cosX;

      const pinX = gCx + wx;
      const pinY = gCy + wy;

      if (pinBtn) {
        pinBtn.style.left = `${pinX.toFixed(1)}px`;
        pinBtn.style.top = `${pinY.toFixed(1)}px`;
        pinBtn.style.opacity = vis > 0.04 ? vis.toFixed(2) : "0";
        pinBtn.style.pointerEvents = vis > 0.35 ? "auto" : "none";
      }

      if (card && path) {
        const cRect = card.getBoundingClientRect();
        if (cRect.width > 0) {
          const isLeft = attr.column === "left";
          const startX = isLeft
            ? cRect.right - stageRect.left + 4
            : cRect.left - stageRect.left - 4;
          const startY = cRect.top - stageRect.top + cRect.height / 2;
          const elbowX = startX + (isLeft ? 28 : -28);

          // Crisp horizontal shoulder -> angled arrow straight to pin on the jacket
          const dx = pinX - elbowX;
          const dy = pinY - startY;
          const dist = Math.hypot(dx, dy) || 1;
          const stopDist = Math.max(0, dist - 10);
          const tx = elbowX + (dx / dist) * stopDist;
          const ty = startY + (dy / dist) * stopDist;

          path.setAttribute("d", `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${elbowX.toFixed(1)} ${startY.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)}`);
          path.style.opacity = vis > 0.04 ? vis.toFixed(2) : "0";
        } else {
          path.style.opacity = "0";
        }
      }
    }
  }, []);

  const kickLoop = React.useCallback(() => {
    const s = sim.current;
    if (s.raf) return;

    const step = (now: number) => {
      s.raf = 0;
      const dtRaw = s.lastTime ? (now - s.lastTime) / 1000 : 1 / 60;
      const dt = Math.min(0.05, Math.max(0.001, dtRaw));
      s.lastTime = now;

      if (s.autoSpin && !s.isDragging) {
        s.targetRy += 34 * dt;
      }

      if (!s.isDragging) {
        const forceY = -140 * (s.ry - s.targetRy) - 21 * s.vy;
        s.vy += forceY * dt;
        s.ry += s.vy * dt;
      }

      const forceX = -180 * (s.rx - s.targetRx) - 24 * s.vrx;
      s.vrx += forceX * dt;
      s.rx += s.vrx * dt;

      if (rotorRef.current) {
        rotorRef.current.style.transform = `rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg)`;
      }

      const norm = normalizeAngleDeg(s.ry);
      const rad = (norm * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);

      if (sheenFrontRef.current) {
        sheenFrontRef.current.style.opacity = String(Math.max(0, 0.28 * Math.abs(sin)).toFixed(3));
        sheenFrontRef.current.style.transform = `translateX(${(sin * 42).toFixed(1)}%)`;
      }
      if (sheenBackRef.current) {
        sheenBackRef.current.style.opacity = String(Math.max(0, 0.26 * Math.abs(sin)).toFixed(3));
        sheenBackRef.current.style.transform = `translateX(${(-sin * 42).toFixed(1)}%)`;
      }

      const nextSide: "front" | "back" = cos >= 0 ? "front" : "back";
      // Fade callouts smoothly near edge-on view (between ~68deg and 112deg)
      const nextStrength = Math.max(0, Math.min(1, (Math.abs(cos) - 0.22) / 0.45));

      if (nextSide !== s.facing) {
        s.facing = nextSide;
        setFacingSide(nextSide);
        setActiveId(nextSide === "front" ? "emblem-e" : "back-lse-seal");
      }
      if (Math.abs(nextStrength - s.strength) > 0.04) {
        s.strength = nextStrength;
        setFaceStrength(nextStrength);
      }

      syncCalloutGeometry(s.ry, s.rx, nextSide, nextStrength);

      const movingY = s.autoSpin || s.isDragging || Math.abs(s.ry - s.targetRy) > 0.08 || Math.abs(s.vy) > 0.3;
      const movingX = Math.abs(s.rx - s.targetRx) > 0.05 || Math.abs(s.vrx) > 0.2;
      if (movingY || movingX) {
        s.raf = requestAnimationFrame(step);
      } else {
        s.ry = s.targetRy;
        s.rx = s.targetRx;
        s.vy = 0;
        s.vrx = 0;
        s.lastTime = 0;
        if (rotorRef.current) {
          rotorRef.current.style.transform = `rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg)`;
        }
        syncCalloutGeometry(s.ry, s.rx, nextSide, nextStrength);
      }
    };

    s.lastTime = 0;
    s.raf = requestAnimationFrame(step);
  }, [syncCalloutGeometry]);

  React.useEffect(() => {
    const syncOnce = () => {
      const s = sim.current;
      syncCalloutGeometry(s.ry, s.rx, s.facing, s.strength);
    };
    syncOnce();
    const t = window.setTimeout(syncOnce, 180);
    window.addEventListener("resize", syncOnce, { passive: true });
    const stageEl = stageRef.current;
    const ro =
      typeof ResizeObserver !== "undefined" && stageEl
        ? new ResizeObserver(() => syncOnce())
        : null;
    if (ro && stageEl) ro.observe(stageEl);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", syncOnce);
      ro?.disconnect();
      if (sim.current.raf) {
        cancelAnimationFrame(sim.current.raf);
        sim.current.raf = 0;
      }
    };
  }, [syncCalloutGeometry]);

  React.useEffect(() => {
    const s = sim.current;
    syncCalloutGeometry(s.ry, s.rx, facingSide, faceStrength);
  }, [facingSide, faceStrength, activeId, syncCalloutGeometry]);

  const turnToSide = (side: "front" | "back") => {
    const s = sim.current;
    s.autoSpin = false;
    setAutoSpin(false);
    const turns = Math.round(s.ry / 360);
    let next = turns * 360 + (side === "back" ? 180 : 0);
    if (next - s.ry > 180) next -= 360;
    if (s.ry - next > 180) next += 360;
    s.targetRy = next;
    setActiveId(side === "front" ? "emblem-e" : "back-lse-seal");
    kickLoop();
  };

  const toggleAutoSpin = () => {
    const s = sim.current;
    const next = !s.autoSpin;
    s.autoSpin = next;
    setAutoSpin(next);
    if (next) kickLoop();
  };

  const rotateBy = (deltaDeg: number) => {
    const s = sim.current;
    s.autoSpin = false;
    setAutoSpin(false);
    s.targetRy = s.ry + deltaDeg;
    kickLoop();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as Element)?.closest?.("[data-jacket-pin]")) return;
    const s = sim.current;
    s.autoSpin = false;
    setAutoSpin(false);
    s.isDragging = true;
    setDragging(true);
    s.dragStartX = e.clientX;
    s.dragStartRy = s.ry;
    s.lastPointerX = e.clientX;
    s.lastPointerT = performance.now();
    s.vy = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    kickLoop();
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const s = sim.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const relY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    s.targetRx = Math.max(-9, Math.min(9, -relY * 14));

    if (!s.isDragging) {
      kickLoop();
      return;
    }

    const dx = e.clientX - s.dragStartX;
    s.ry = s.dragStartRy + dx * 0.52;
    s.targetRy = s.ry;

    const now = performance.now();
    const dt = Math.max(8, now - s.lastPointerT);
    s.vy = ((e.clientX - s.lastPointerX) * 0.52 / dt) * 650;
    s.lastPointerX = e.clientX;
    s.lastPointerT = now;
    kickLoop();
  };

  const onPointerUpOrCancel = () => {
    const s = sim.current;
    if (!s.isDragging) {
      s.targetRx = 0;
      kickLoop();
      return;
    }
    s.isDragging = false;
    setDragging(false);
    // Add inertial release glide based on swipe speed
    s.targetRy = s.ry + Math.max(-75, Math.min(75, s.vy * 0.16));
    s.targetRx = 0;
    kickLoop();
  };

  const visibleAttrs = React.useMemo(
    () => JACKET_ATTRIBUTES.filter((a) => a.side === facingSide),
    [facingSide],
  );
  const leftAttrs = visibleAttrs.filter((a) => a.column === "left");
  const rightAttrs = visibleAttrs.filter((a) => a.column === "right");
  const selectedAttr =
    visibleAttrs.find((a) => a.id === activeId) ?? visibleAttrs[0];

  return (
    <div
      ref={stageRef}
      className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-3 sm:px-6"
    >
      {/* Dynamic SVG Arrow Overlay connecting side cards cleanly to attributes on the 3D jacket (Desktop md+) */}
      <svg
        ref={svgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full md:block"
      >
        <defs>
          <marker
            id="lse-callout-arrow"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#EFDFBB" />
          </marker>
          <marker
            id="lse-callout-arrow-active"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill="#FAF5EA" />
          </marker>
        </defs>

        {visibleAttrs.map((attr) => {
          const isSel = selectedAttr?.id === attr.id;
          return (
            <path
              key={attr.id}
              ref={(node) => {
                lineRefs.current[attr.id] = node;
              }}
              fill="none"
              stroke={isSel ? "#FAF5EA" : "rgba(239, 223, 187, 0.55)"}
              strokeWidth={isSel ? 1.85 : 1.15}
              strokeDasharray={isSel ? undefined : "4 3"}
              strokeLinecap="round"
              strokeLinejoin="round"
              markerEnd={isSel ? "url(#lse-callout-arrow-active)" : "url(#lse-callout-arrow)"}
              className="transition-[stroke,stroke-width] duration-200"
            />
          );
        })}
      </svg>

      {/* Main 3-Column Studio Composition: Left Attribute Callouts | Center 3D Jacket | Right Attribute Callouts */}
      <div className="relative z-10 grid w-full grid-cols-1 items-center gap-3 md:grid-cols-[minmax(0,15.5rem)_minmax(0,1fr)_minmax(0,15.5rem)] lg:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)_minmax(0,17.5rem)] lg:gap-4">
        {/* Left Attribute Meanings (Desktop) */}
        <div
          className="hidden flex-col gap-2.5 md:flex"
          style={{ opacity: Math.max(0.15, faceStrength) }}
        >
          {leftAttrs.map((attr) => {
            const isSel = selectedAttr?.id === attr.id;
            return (
              <button
                key={attr.id}
                ref={(node) => {
                  cardRefs.current[attr.id] = node;
                }}
                type="button"
                onMouseEnter={() => setActiveId(attr.id)}
                onFocus={() => setActiveId(attr.id)}
                onClick={() => setActiveId(attr.id)}
                className={cn(
                  "group relative rounded-2xl border p-3 text-left transition-all duration-200",
                  isSel
                    ? "border-[#EFDFBB]/75 bg-[#2A0E12]/90 shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
                    : "border-white/12 bg-black/30 hover:border-[#EFDFBB]/40 hover:bg-[#240B0E]/75",
                )}
              >
                <span className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#EFDFBB]/75">
                  {attr.badge}
                </span>
                <p className="mt-0.5 text-xs font-bold text-[#FAF5EA] leading-snug">
                  {attr.title}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#EFDFBB]/80">
                  {attr.meaning}
                </p>
              </button>
            );
          })}
        </div>

        {/* Center Interactive 3D Jacket Turntable */}
        <div className="relative flex flex-col items-center justify-center">
          {/* Warm studio ambient halo behind garment */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[84%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(239,223,187,0.18) 0%, rgba(114,47,55,0.22) 52%, transparent 78%)",
            }}
          />

          <div
            ref={garmentRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUpOrCancel}
            onPointerCancel={onPointerUpOrCancel}
            onPointerLeave={() => {
              if (!sim.current.isDragging) {
                sim.current.targetRx = 0;
                kickLoop();
              }
            }}
            role="region"
            aria-label="Model 3D Jaket Resmi Laboratory of System Enterprise — seret untuk memutar 360 derajat"
            className={cn(
              "relative aspect-[900/1020] w-[235px] sm:w-[285px] md:w-[320px] lg:w-[365px] max-h-[54dvh] sm:max-h-[58dvh] select-none touch-pan-y",
              dragging ? "cursor-grabbing" : "cursor-grab",
            )}
            style={{ perspective: "1400px" }}
          >
            {/* 3D Rotating Garment Assembly */}
            <div
              ref={rotorRef}
              className="relative size-full [transform-style:preserve-3d]"
            >
              {/* Volumetric mid-fabric core slabs: fade in smoothly via |sin(ry)| during 3D spin so 0° & 180° stay razor-clean */}
              <div
                ref={coreWrapRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]"
                style={{ opacity: 0 }}
              >
                {[1, 3].map((zOffset) => (
                  <div
                    key={`f-${zOffset}`}
                    className="pointer-events-none absolute inset-0 [backface-visibility:hidden]"
                    style={{ transform: `translateZ(${zOffset}px) scale(0.992)` }}
                  >
                    <img
                      src="/images/jacket-front-clean.png"
                      alt=""
                      draggable={false}
                      className="size-full object-contain brightness-[0.45] contrast-125"
                    />
                  </div>
                ))}
                {[1, 3].map((zOffset) => (
                  <div
                    key={`b-${zOffset}`}
                    className="pointer-events-none absolute inset-0 [backface-visibility:hidden]"
                    style={{ transform: `rotateY(180deg) translateZ(${zOffset}px) scale(0.992)` }}
                  >
                    <img
                      src="/images/jacket-back-clean.png"
                      alt=""
                      draggable={false}
                      className="size-full object-contain brightness-[0.45] contrast-125"
                    />
                  </div>
                ))}
              </div>

              {/* Front Studio Face (facing 0 deg) */}
              <div
                className="pointer-events-none absolute inset-0 [backface-visibility:hidden]"
                style={{ transform: "translateZ(5px)" }}
              >
                <img
                  src="/images/jacket-front-clean.png"
                  alt="Tampak depan jaket resmi Laboratory of System Enterprise"
                  draggable={false}
                  className="size-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.55)]"
                />
                {/* Dynamic lighting sheen masked strictly to the front garment silhouette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{
                    WebkitMaskImage: "url(/images/jacket-front-clean.png)",
                    maskImage: "url(/images/jacket-front-clean.png)",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                  }}
                >
                  <div
                    ref={sheenFrontRef}
                    className="size-full opacity-0"
                    style={{
                      background:
                        "linear-gradient(108deg, transparent 34%, rgba(255,250,238,0.34) 50%, transparent 66%)",
                    }}
                  />
                </div>
              </div>

              {/* Back Studio Face (facing 180 deg) */}
              <div
                className="pointer-events-none absolute inset-0 [backface-visibility:hidden]"
                style={{ transform: "rotateY(180deg) translateZ(5px)" }}
              >
                <img
                  src="/images/jacket-back-clean.png"
                  alt="Tampak belakang jaket resmi Laboratory of System Enterprise"
                  draggable={false}
                  className="size-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.55)]"
                />
                {/* Dynamic lighting sheen masked strictly to the back garment silhouette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{
                    WebkitMaskImage: "url(/images/jacket-back-clean.png)",
                    maskImage: "url(/images/jacket-back-clean.png)",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                  }}
                >
                  <div
                    ref={sheenBackRef}
                    className="size-full opacity-0"
                    style={{
                      background:
                        "linear-gradient(108deg, transparent 34%, rgba(255,250,238,0.32) 50%, transparent 66%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Ground contact studio shadow */}
          <div
            aria-hidden="true"
            className="-mt-3 h-4 w-44 sm:w-56 rounded-[50%] bg-black/55 blur-md"
          />
        </div>

        {/* Right Attribute Meanings (Desktop) */}
        <div
          className="hidden flex-col gap-2.5 md:flex"
          style={{ opacity: Math.max(0.15, faceStrength) }}
        >
          {rightAttrs.map((attr) => {
            const isSel = selectedAttr?.id === attr.id;
            return (
              <button
                key={attr.id}
                ref={(node) => {
                  cardRefs.current[attr.id] = node;
                }}
                type="button"
                onMouseEnter={() => setActiveId(attr.id)}
                onFocus={() => setActiveId(attr.id)}
                onClick={() => setActiveId(attr.id)}
                className={cn(
                  "group relative rounded-2xl border p-3 text-left transition-all duration-200",
                  isSel
                    ? "border-[#EFDFBB]/75 bg-[#2A0E12]/90 shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
                    : "border-white/12 bg-black/30 hover:border-[#EFDFBB]/40 hover:bg-[#240B0E]/75",
                )}
              >
                <span className="block font-mono text-[10px] font-bold tracking-[0.16em] text-[#EFDFBB]/75">
                  {attr.badge}
                </span>
                <p className="mt-0.5 text-xs font-bold text-[#FAF5EA] leading-snug">
                  {attr.title}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#EFDFBB]/80">
                  {attr.meaning}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Glowing Hotspot Pins rendered directly in Stage Coordinate Space tracking the 3D Jacket */}
      {visibleAttrs.map((attr, idx) => {
        const isSel = selectedAttr?.id === attr.id;
        return (
          <button
            key={attr.id}
            ref={(node) => {
              pinRefs.current[attr.id] = node;
            }}
            type="button"
            data-jacket-pin
            aria-label={`${attr.title}: ${attr.meaning}`}
            onMouseEnter={() => setActiveId(attr.id)}
            onClick={() => setActiveId(attr.id)}
            className={cn(
              "absolute z-30 -translate-x-1/2 -translate-y-1/2 flex size-5 sm:size-6 items-center justify-center rounded-full border transition-transform duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#EFDFBB]",
              isSel
                ? "scale-125 border-[#FAF5EA] bg-[#722F37] text-[#FAF5EA] shadow-[0_0_0_4px_rgba(239,223,187,0.38)]"
                : "border-[#EFDFBB]/85 bg-[#240B0E]/90 text-[#EFDFBB] hover:scale-110",
            )}
          >
            <span className="hidden md:block size-1.5 rounded-full bg-[#FAF5EA]" />
            <span className="md:hidden font-mono text-[9px] font-bold">{idx + 1}</span>
          </button>
        );
      })}

      {/* Mobile Compact Meaning Card (shown below jacket on screens < md) */}
      {selectedAttr && (
        <div className="mt-2 w-full max-w-sm rounded-2xl border border-[#EFDFBB]/35 bg-[#240B0E]/90 px-3.5 py-2.5 text-center md:hidden">
          <p className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#EFDFBB]/75">
            {selectedAttr.badge}
          </p>
          <p className="text-xs font-bold text-[#FAF5EA]">{selectedAttr.title}</p>
          <p className="mt-0.5 text-[11px] leading-snug text-[#EFDFBB]/85">
            {selectedAttr.meaning}
          </p>
        </div>
      )}

      {/* Interactive Rotation Control Bar */}
      <div className="relative z-30 mt-3 flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center rounded-full border border-white/15 bg-black/45 p-1 shadow-lg">
          <button
            type="button"
            onClick={() => turnToSide("front")}
            className={cn(
              "rounded-full px-3.5 py-1 text-[11px] font-semibold transition-colors",
              facingSide === "front" && !autoSpin
                ? "bg-[#EFDFBB] text-[#4E1D23]"
                : "text-[#FAF5EA]/80 hover:text-white",
            )}
          >
            Tampak Depan
          </button>
          <button
            type="button"
            onClick={() => turnToSide("back")}
            className={cn(
              "rounded-full px-3.5 py-1 text-[11px] font-semibold transition-colors",
              facingSide === "back" && !autoSpin
                ? "bg-[#EFDFBB] text-[#4E1D23]"
                : "text-[#FAF5EA]/80 hover:text-white",
            )}
          >
            Tampak Belakang
          </button>
        </div>

        <button
          type="button"
          onClick={() => rotateBy(-45)}
          aria-label="Putar jaket ke kiri 45 derajat"
          className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-[#EFDFBB] transition-colors hover:border-[#EFDFBB]/45 hover:bg-[#722F37]"
        >
          <RotateCcw className="size-3.5" />
        </button>

        <button
          type="button"
          onClick={() => rotateBy(45)}
          aria-label="Putar jaket ke kanan 45 derajat"
          className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-[#EFDFBB] transition-colors hover:border-[#EFDFBB]/45 hover:bg-[#722F37]"
        >
          <RotateCw className="size-3.5" />
        </button>

        <button
          type="button"
          onClick={toggleAutoSpin}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors",
            autoSpin
              ? "border-[#EFDFBB] bg-[#722F37] text-[#FAF5EA]"
              : "border-white/15 bg-black/45 text-[#EFDFBB]/90 hover:border-[#EFDFBB]/45",
          )}
        >
          <Sparkles className="size-3" />
          <span>{autoSpin ? "Hentikan Putar" : "Putar 360°"}</span>
        </button>
      </div>

      <p className="mt-1.5 text-[11px] text-[#EFDFBB]/60 select-none">
        Seret jaket untuk memutar 360° · Klik atau arahkan kursor ke panah untuk melihat makna atribut
      </p>
    </div>
  );
}

export default LabJacketStage;
