"use client";

import * as React from "react";
import * as THREE from "three";
import { RotateCw, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { createLabJacketAssembly } from "@/lib/build-jacket-mesh";

export type ViewZone = "front" | "sideLeft" | "sideRight" | "back";

export interface JacketAttribute {
  id: string;
  zone: ViewZone;
  column: "left" | "right";
  badge: string;
  title: string;
  meaning: string;
  /** Exact 3D anchor position [x, y, z] in jacket local world space */
  anchor3d: [number, number, number];
}

const JACKET_ATTRIBUTES: JacketAttribute[] = [
  // ================= FRONT (0 deg) =================
  {
    id: "collar-wine",
    zone: "front",
    column: "left",
    badge: "01 · KERAH",
    title: "Kerah Deep Wine (#722F37)",
    meaning:
      "Simbol integritas akademik, keteguhan analisis sistem, dan kehormatan korps asisten LSE.",
    anchor3d: [-0.15, 0.67, 0.195],
  },
  {
    id: "emblem-e",
    zone: "front",
    column: "left",
    badge: "02 · DADA KANAN",
    title: 'Emblem Sirkuit "E"',
    meaning:
      "Jalur sirkuit huruf E melambangkan konektivitas Enterprise Architecture, aliran ERP, dan otomasi proses bisnis.",
    anchor3d: [-0.31, 0.40, 0.215],
  },
  {
    id: "canvas-cream",
    zone: "front",
    column: "left",
    badge: "03 · MATERIAL",
    title: "Canvas Dutch Cream (#EFDFBB)",
    meaning:
      "Warna dasar melambangkan keterbukaan kolaborasi ilmiah dan fondasi arsitektur informasi yang bersih.",
    anchor3d: [-0.25, -0.32, 0.215],
  },
  {
    id: "name-tag",
    zone: "front",
    column: "right",
    badge: "04 · DADA KIRI",
    title: "Badge Identitas DSI.SE.I.01",
    meaning:
      "Penanda resmi anggota Departemen Sistem Informasi – System Enterprise beserta kode registrasi korps asisten.",
    anchor3d: [0.47, 0.35, 0.105],
  },
  {
    id: "patch-g1",
    zone: "front",
    column: "right",
    badge: "05 · LENGAN KIRI",
    title: "Patch Generasi Pertama (G'1)",
    meaning:
      "Menandai garis angkatan dan estafet kepeloporan asisten dalam riset serta pengajaran praktikum ERP & MPB.",
    anchor3d: [0.73, 0.31, 0.05],
  },

  // ================= LEFT ARM SIDE VIEW (-90 deg) =================
  {
    id: "side-l-collar",
    zone: "sideLeft",
    column: "left",
    badge: "01 · KERAH 3D",
    title: "Lipatan Kerah Deep Wine",
    meaning:
      "Kerah tegak berlipat melingkari leher penuh, memadukan wibawa seragam dinas korps asisten dengan siluet modern.",
    anchor3d: [0.14, 0.85, -0.09],
  },
  {
    id: "side-l-silhouette",
    zone: "sideLeft",
    column: "left",
    badge: "02 · POTONGAN",
    title: "Siluet Work Jacket 3D Boxy",
    meaning:
      "Konstruksi lengan silindris penuh dan potongan dada terstruktur untuk kenyamanan asistensi praktikum & riset lapangan.",
    anchor3d: [0.27, 0.30, 0.205],
  },
  {
    id: "side-l-g1",
    zone: "sideLeft",
    column: "right",
    badge: "03 · LENGAN KIRI",
    title: "Emblem Angkatan (G'1)",
    meaning:
      "Tersemat melingkar pada sisi luar lengan kiri sebagai identitas historis generasi perdana hingga Alumni Hall of Fame.",
    anchor3d: [0.73, 0.31, 0.05],
  },
  {
    id: "side-l-cuff",
    zone: "sideLeft",
    column: "right",
    badge: "04 · DETAIL JAHITAN",
    title: "Kanvas Twill & Manset Kancing",
    meaning:
      "Kain katun kanvas bertekstur twill padat dengan pengunci kancing snap pada pergelangan lengan.",
    anchor3d: [0.68, -0.78, -0.05],
  },

  // ================= RIGHT ARM SIDE VIEW (+90 deg) =================
  {
    id: "side-r-collar",
    zone: "sideRight",
    column: "left",
    badge: "01 · KERAH 3D",
    title: "Kerah Berkontur Deep Wine",
    meaning:
      "Menjaga keseimbangan visual Deep Wine (#722F37) dan Dutch Cream (#EFDFBB) saat tampak profil dari sisi kanan.",
    anchor3d: [-0.14, 0.85, -0.04],
  },
  {
    id: "side-r-silhouette",
    zone: "sideRight",
    column: "left",
    badge: "02 · KONSTRUKSI",
    title: "Proporsi Tubuh & Bahu Lengan",
    meaning:
      "Sambungan jahitan bahu ergonomis menghubungkan bidang dada dan lengan kanan tanpa menyisakan lipatan berlebih.",
    anchor3d: [-0.62, 0.36, 0.0],
  },
  {
    id: "side-r-back",
    zone: "sideRight",
    column: "right",
    badge: "03 · JAHITAN SISI",
    title: "Jahitan Ganda Rusuk & Yoke",
    meaning:
      "Jahitan penyatu panel depan-belakang berkekuatan tinggi menjaga struktur kotak work jacket tetap rapi sepanjang waktu.",
    anchor3d: [-0.47, -0.08, -0.05],
  },
  {
    id: "side-r-cuff",
    zone: "sideRight",
    column: "right",
    badge: "04 · LENGAN KANAN",
    title: "Manset Kancing Logam Matte",
    meaning:
      "Bagian ujung lengan dilengkapi kancing snap logam tersembunyi guna menyesuaikan lingkar pergelangan asisten.",
    anchor3d: [-0.68, -0.78, -0.04],
  },

  // ================= BACK (180 deg) =================
  {
    id: "back-collar",
    zone: "back",
    column: "left",
    badge: "01 · KONSTRUKSI",
    title: "Yoke Bahu & Kerah Ganda",
    meaning:
      "Konstruksi jahitan ganda berdaya tahan tinggi untuk mendukung mobilitas praktikum, studi kasus, dan riset lapangan.",
    anchor3d: [0.16, 0.76, -0.17],
  },
  {
    id: "back-patch-g1",
    zone: "back",
    column: "left",
    badge: "02 · LENGAN",
    title: "Emblem Angkatan Asisten",
    meaning:
      "Identitas lintas angkatan yang mengikat solidaritas asisten aktif hingga Alumni Hall of Fame LSE Unand.",
    anchor3d: [0.71, 0.25, -0.06],
  },
  {
    id: "back-typography",
    zone: "back",
    column: "right",
    badge: "03 · PUNGGUNG ATAS",
    title: '"Laboratory of Enterprise System"',
    meaning:
      "Tipografi khas punggung menegaskan misi keilmuan inti pada rekayasa proses bisnis dan sistem informasi perusahaan.",
    anchor3d: [-0.36, 0.43, -0.205],
  },
  {
    id: "back-lse-seal",
    zone: "back",
    column: "right",
    badge: "04 · SEGEL RESMI",
    title: 'Oval "LSE · Information System"',
    meaning:
      "Segel afiliasi resmi di Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas.",
    anchor3d: [-0.26, 0.08, -0.22],
  },
];

function normalizeAngleDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function zoneForYaw(deg: number): { zone: ViewZone; strength: number } {
  const n = normalizeAngleDeg(deg);
  if (n <= 52 || n >= 308) {
    const dist = Math.min(n, 360 - n);
    return { zone: "front", strength: Math.max(0.35, 1 - dist / 62) };
  }
  if (n > 52 && n < 128) {
    const dist = Math.abs(n - 90);
    return { zone: "sideRight", strength: Math.max(0.35, 1 - dist / 46) };
  }
  if (n >= 128 && n <= 232) {
    const dist = Math.abs(n - 180);
    return { zone: "back", strength: Math.max(0.35, 1 - dist / 62) };
  }
  // 232 .. 308 -> -90 deg (wearer left arm G'1 faces camera!)
  const dist = Math.abs(n - 270);
  return { zone: "sideLeft", strength: Math.max(0.35, 1 - dist / 46) };
}

function defaultActiveForZone(z: ViewZone): string {
  if (z === "front") return "emblem-e";
  if (z === "sideLeft") return "side-l-g1";
  if (z === "sideRight") return "side-r-silhouette";
  return "back-lse-seal";
}

/**
 * Interactive Three.js WebGL 3D volumetric jacket viewer with 360-degree drag/pitch tilt
 * and camera-projected SVG leader arrows pointing directly to 3D surface landmarks.
 */
export function LabJacketStage() {
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const canvasWrapRef = React.useRef<HTMLDivElement | null>(null);
  const cardRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const lineRefs = React.useRef<Record<string, SVGPathElement | null>>({});
  const pinRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const svgRef = React.useRef<SVGSVGElement | null>(null);

  const [viewZone, setViewZone] = React.useState<ViewZone>("front");
  const [zoneStrength, setZoneStrength] = React.useState<number>(1);
  const [autoSpin, setAutoSpin] = React.useState<boolean>(false);
  const [activeId, setActiveId] = React.useState<string>("emblem-e");
  const [dragging, setDragging] = React.useState<boolean>(false);
  const [texturesReady, setTexturesReady] = React.useState<boolean>(false);

  const threeRef = React.useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    jacket: THREE.Group;
    projVec: THREE.Vector3;
    disposeAssembly: () => void;
  } | null>(null);

  const sim = React.useRef({
    ry: 0,
    targetRy: 0,
    vy: 0,
    rx: 3, // gentle studio pitch
    targetRx: 3,
    vrx: 0,
    autoSpin: false,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragStartRy: 0,
    dragStartRx: 3,
    lastPointerX: 0,
    lastPointerT: 0,
    raf: 0,
    lastTime: 0,
    zone: "front" as ViewZone,
    strength: 1,
  });

  const renderAndSync = React.useCallback((zoneNow: ViewZone, strengthNow: number) => {
    const t = threeRef.current;
    const stage = stageRef.current;
    const wrap = canvasWrapRef.current;
    const svg = svgRef.current;
    if (!t || !stage || !wrap || !svg) return;

    const s = sim.current;
    t.jacket.rotation.y = (s.ry * Math.PI) / 180;
    t.jacket.rotation.x = (s.rx * Math.PI) / 180;
    t.jacket.updateMatrixWorld(true);
    t.renderer.render(t.scene, t.camera);

    const stageRect = stage.getBoundingClientRect();
    const canvasRect = wrap.getBoundingClientRect();
    if (stageRect.width < 10 || canvasRect.width < 10) return;

    svg.setAttribute("viewBox", `0 0 ${stageRect.width} ${stageRect.height}`);

    const cLeft = canvasRect.left - stageRect.left;
    const cTop = canvasRect.top - stageRect.top;
    const cw = canvasRect.width;
    const ch = canvasRect.height;

    const attrs = JACKET_ATTRIBUTES.filter((a) => a.zone === zoneNow);
    const vProj = t.projVec;

    for (const attr of attrs) {
      const card = cardRefs.current[attr.id];
      const path = lineRefs.current[attr.id];
      const pinBtn = pinRefs.current[attr.id];

      vProj.set(attr.anchor3d[0], attr.anchor3d[1], attr.anchor3d[2]);
      t.jacket.localToWorld(vProj);
      vProj.project(t.camera);

      const pinX = cLeft + (vProj.x * 0.5 + 0.5) * cw;
      const pinY = cTop + (-vProj.y * 0.5 + 0.5) * ch;

      if (pinBtn) {
        pinBtn.style.left = `${pinX.toFixed(1)}px`;
        pinBtn.style.top = `${pinY.toFixed(1)}px`;
        pinBtn.style.opacity = strengthNow > 0.1 ? strengthNow.toFixed(2) : "0";
        pinBtn.style.pointerEvents = strengthNow > 0.35 ? "auto" : "none";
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

          const dx = pinX - elbowX;
          const dy = pinY - startY;
          const dist = Math.hypot(dx, dy) || 1;
          const stopDist = Math.max(0, dist - 10);
          const tx = elbowX + (dx / dist) * stopDist;
          const ty = startY + (dy / dist) * stopDist;

          path.setAttribute(
            "d",
            `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${elbowX.toFixed(1)} ${startY.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)}`,
          );
          path.style.opacity = strengthNow > 0.1 ? strengthNow.toFixed(2) : "0";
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
        const forceY = -135 * (s.ry - s.targetRy) - 20 * s.vy;
        s.vy += forceY * dt;
        s.ry += s.vy * dt;

        const forceX = -150 * (s.rx - s.targetRx) - 22 * s.vrx;
        s.vrx += forceX * dt;
        s.rx += s.vrx * dt;
      }

      const { zone: nextZone, strength: nextStrength } = zoneForYaw(s.ry);
      if (nextZone !== s.zone) {
        s.zone = nextZone;
        setViewZone(nextZone);
        setActiveId(defaultActiveForZone(nextZone));
      }
      if (Math.abs(nextStrength - s.strength) > 0.04) {
        s.strength = nextStrength;
        setZoneStrength(nextStrength);
      }

      renderAndSync(nextZone, nextStrength);

      const movingY =
        s.autoSpin || s.isDragging || Math.abs(s.ry - s.targetRy) > 0.08 || Math.abs(s.vy) > 0.25;
      const movingX = Math.abs(s.rx - s.targetRx) > 0.06 || Math.abs(s.vrx) > 0.2;
      if (movingY || movingX) {
        s.raf = requestAnimationFrame(step);
      } else {
        s.ry = s.targetRy;
        s.rx = s.targetRx;
        s.vy = 0;
        s.vrx = 0;
        s.lastTime = 0;
        renderAndSync(nextZone, nextStrength);
      }
    };

    s.lastTime = 0;
    s.raf = requestAnimationFrame(step);
  }, [renderAndSync]);

  // Initialize Three.js WebGLRenderer, studio lighting, and 3D garment assembly
  React.useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.domElement.className = "block h-full w-full pointer-events-none select-none";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
    camera.position.set(0, 0.02, 4.45);

    // Warm LSE Studio 3-Point Lighting so fabrics, creases, embroidery, and cylindrical sleeves pop in 3D
    const hemi = new THREE.HemisphereLight(0xfff5e4, 0x3b1218, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4df, 1.45);
    keyLight.position.set(2.8, 3.2, 4.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xeedbbd, 0.88);
    fillLight.position.set(-3.4, 1.4, 2.8);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf6dfbd, 0.92);
    rimLight.position.set(0.5, 2.4, -4.0);
    scene.add(rimLight);

    const { group: jacket, dispose: disposeAssembly } = createLabJacketAssembly(() => {
      setTexturesReady(true);
      const s = sim.current;
      renderAndSync(s.zone, s.strength);
    });
    scene.add(jacket);

    threeRef.current = {
      renderer,
      scene,
      camera,
      jacket,
      projVec: new THREE.Vector3(),
      disposeAssembly,
    };

    const syncSize = () => {
      const r = container.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
      renderer.setSize(r.width, r.height, false);
      const s = sim.current;
      renderAndSync(s.zone, s.strength);
    };

    syncSize();
    const t0 = window.setTimeout(syncSize, 160);
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => syncSize()) : null;
    ro?.observe(container);
    if (stageRef.current) ro?.observe(stageRef.current);
    window.addEventListener("resize", syncSize, { passive: true });

    return () => {
      window.clearTimeout(t0);
      ro?.disconnect();
      window.removeEventListener("resize", syncSize);
      if (sim.current.raf) {
        cancelAnimationFrame(sim.current.raf);
        sim.current.raf = 0;
      }
      disposeAssembly();
      renderer.dispose();
      threeRef.current = null;
      if (container) container.innerHTML = "";
    };
  }, [renderAndSync]);

  React.useEffect(() => {
    const s = sim.current;
    renderAndSync(viewZone, zoneStrength);
  }, [viewZone, zoneStrength, activeId, texturesReady, renderAndSync]);

  const turnToAngle = (targetBaseDeg: number, pitchDeg = 3) => {
    const s = sim.current;
    s.autoSpin = false;
    setAutoSpin(false);
    const turns = Math.round(s.ry / 360);
    let next = turns * 360 + targetBaseDeg;
    if (next - s.ry > 180) next -= 360;
    if (s.ry - next > 180) next += 360;
    s.targetRy = next;
    s.targetRx = pitchDeg;
    kickLoop();
  };

  const toggleAutoSpin = () => {
    const s = sim.current;
    const next = !s.autoSpin;
    s.autoSpin = next;
    setAutoSpin(next);
    if (next) {
      s.targetRx = 4;
      kickLoop();
    } else {
      s.targetRy = s.ry;
    }
  };

  const stepRotate = (deltaDeg: number) => {
    const s = sim.current;
    s.autoSpin = false;
    setAutoSpin(false);
    s.targetRy += deltaDeg;
    kickLoop();
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    s.autoSpin = false;
    setAutoSpin(false);
    s.isDragging = true;
    s.dragStartX = e.clientX;
    s.dragStartY = e.clientY;
    s.dragStartRy = s.ry;
    s.dragStartRx = s.rx;
    s.lastPointerX = e.clientX;
    s.lastPointerT = performance.now();
    s.vy = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    kickLoop();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    if (!s.isDragging) return;
    const dx = e.clientX - s.dragStartX;
    const dy = e.clientY - s.dragStartY;
    s.ry = s.dragStartRy + dx * 0.56;
    // Allow subtle realistic 3D pitch inspection (-22 deg .. +24 deg)
    s.rx = Math.max(-22, Math.min(24, s.dragStartRx + dy * 0.22));
    s.targetRy = s.ry;
    s.targetRx = s.rx;

    const now = performance.now();
    const dt = Math.max(8, now - s.lastPointerT);
    s.vy = (((e.clientX - s.lastPointerX) * 0.56) / dt) * 650;
    s.lastPointerX = e.clientX;
    s.lastPointerT = now;
    kickLoop();
  };

  const onPointerUpOrCancel = () => {
    const s = sim.current;
    if (!s.isDragging) return;
    s.isDragging = false;
    setDragging(false);
    s.targetRy = s.ry + Math.max(-80, Math.min(80, s.vy * 0.16));
    s.targetRx = 3; // ease gently back to eye-level studio pitch
    kickLoop();
  };

  const visibleAttrs = React.useMemo(
    () => JACKET_ATTRIBUTES.filter((a) => a.zone === viewZone),
    [viewZone],
  );
  const leftAttrs = visibleAttrs.filter((a) => a.column === "left");
  const rightAttrs = visibleAttrs.filter((a) => a.column === "right");
  const selectedAttr = visibleAttrs.find((a) => a.id === activeId) ?? visibleAttrs[0];

  const isSideZone = viewZone === "sideLeft" || viewZone === "sideRight";

  return (
    <div
      ref={stageRef}
      className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-3 sm:px-6"
    >
      {/* Dynamic SVG Arrow Overlay projecting live from 3D jacket vertices to attribute cards (Desktop md+) */}
      <svg
        ref={svgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full md:block"
      >
        <defs>
          <marker
            id="lse-callout-arrow"
            viewBox="0 0 10 10"
            refX="7.5"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 2 L 8.5 5 L 1 8 z" fill="#EFDFBB" />
          </marker>
          <marker
            id="lse-callout-arrow-active"
            viewBox="0 0 10 10"
            refX="7.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#FAF5EA" />
          </marker>
        </defs>

        {visibleAttrs.map((attr) => {
          const isSel = activeId === attr.id;
          return (
            <path
              key={attr.id}
              ref={(node) => {
                lineRefs.current[attr.id] = node;
              }}
              fill="none"
              stroke={isSel ? "#FAF5EA" : "rgba(239,223,187,0.62)"}
              strokeWidth={isSel ? 2.1 : 1.35}
              strokeDasharray={isSel ? undefined : "4 3"}
              markerEnd={isSel ? "url(#lse-callout-arrow-active)" : "url(#lse-callout-arrow)"}
              className="transition-[stroke,stroke-width] duration-200"
            />
          );
        })}
      </svg>

      {/* Main Responsive Stage: Left Callout Column + Center 3D WebGL Jacket + Right Callout Column */}
      <div className="relative flex w-full flex-1 items-center justify-center gap-4 lg:gap-6">
        {/* Desktop Left Callouts */}
        <div
          className="relative z-30 hidden w-[250px] shrink-0 flex-col gap-2.5 md:flex lg:w-[275px]"
          style={{
            opacity: zoneStrength,
            transition: "opacity 200ms ease-out",
          }}
        >
          {leftAttrs.map((attr) => {
            const isSel = activeId === attr.id;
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
                <p className="mt-0.5 text-xs font-bold leading-snug text-[#FAF5EA]">
                  {attr.title}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#EFDFBB]/80">
                  {attr.meaning}
                </p>
              </button>
            );
          })}
        </div>

        {/* Center Interactive Three.js 3D Jacket Canvas */}
        <div className="relative flex flex-col items-center justify-center">
          {/* Warm studio ambient halo behind garment */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[84%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(239,223,187,0.18) 0%, rgba(114,47,55,0.22) 52%, transparent 78%)",
            }}
          />

          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUpOrCancel}
            onPointerCancel={onPointerUpOrCancel}
            onDoubleClick={() => turnToAngle(0, 3)}
            role="region"
            aria-label="Model 3D Jaket Resmi Laboratory of System Enterprise — seret untuk memutar 360 derajat"
            className={cn(
              "relative aspect-[4/4.35] w-[250px] sm:w-[300px] md:w-[340px] lg:w-[385px] max-h-[55dvh] sm:max-h-[58dvh] select-none touch-none",
              dragging ? "cursor-grabbing" : "cursor-grab",
            )}
          >
            {/* Three.js WebGL Canvas Mount */}
            <div ref={canvasWrapRef} className="size-full" />

            {/* Subtle ground studio reflection disc under jacket */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[18%] bottom-1 h-4 rounded-full opacity-55 blur-md"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.68) 0%, transparent 72%)",
              }}
            />
          </div>
        </div>

        {/* Desktop Right Callouts */}
        <div
          className="relative z-30 hidden w-[250px] shrink-0 flex-col gap-2.5 md:flex lg:w-[275px]"
          style={{
            opacity: zoneStrength,
            transition: "opacity 200ms ease-out",
          }}
        >
          {rightAttrs.map((attr) => {
            const isSel = activeId === attr.id;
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
                <p className="mt-0.5 text-xs font-bold leading-snug text-[#FAF5EA]">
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

      {/* Projected 3D Attribute Pins directly anchored to the WebGL surface */}
      <div className="pointer-events-none absolute inset-0 z-30">
        {visibleAttrs.map((attr) => {
          const isSel = activeId === attr.id;
          return (
            <button
              key={attr.id}
              ref={(node) => {
                pinRefs.current[attr.id] = node;
              }}
              type="button"
              onClick={() => setActiveId(attr.id)}
              onMouseEnter={() => setActiveId(attr.id)}
              aria-label={`${attr.title}: ${attr.meaning}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1 transition-transform duration-150 hover:scale-125 focus:outline-none"
              style={{ opacity: 0 }}
            >
              <span
                className={cn(
                  "relative flex size-6 items-center justify-center rounded-full border shadow-md transition-all",
                  isSel
                    ? "border-[#FAF5EA] bg-[#722F37] ring-4 ring-[#EFDFBB]/35"
                    : "border-[#EFDFBB]/85 bg-[#240B0E]/90 group-hover:bg-[#722F37]",
                )}
              >
                <span
                  className={cn(
                    "size-2 rounded-full transition-colors",
                    isSel ? "bg-[#FAF5EA]" : "bg-[#EFDFBB]",
                  )}
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile Selected Attribute Meaning Card (< md screens) */}
      {selectedAttr && (
        <div className="relative z-30 mt-2 w-full max-w-md rounded-2xl border border-[#EFDFBB]/30 bg-[#22090D]/90 px-4 py-2.5 text-center backdrop-blur-md md:hidden">
          <div className="flex items-center justify-center gap-2">
            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#EFDFBB]/80">
              {selectedAttr.badge}
            </span>
            <span className="text-xs font-bold text-[#FAF5EA]">{selectedAttr.title}</span>
          </div>
          <p className="mt-0.5 text-[11px] leading-relaxed text-[#EFDFBB]/85">
            {selectedAttr.meaning}
          </p>
        </div>
      )}

      {/* Bottom 3D Interactive Controls & Instruction Hint */}
      <div className="relative z-30 mt-2 flex flex-col items-center gap-1.5 pb-1">
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/12 bg-black/45 p-1 backdrop-blur-md shadow-xl">
          <button
            type="button"
            onClick={() => turnToAngle(0, 3)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-all",
              viewZone === "front"
                ? "bg-[#EFDFBB] text-[#4E1D23] shadow"
                : "text-[#FAF5EA]/80 hover:bg-white/10 hover:text-white",
            )}
          >
            Depan
          </button>

          <button
            type="button"
            onClick={() => turnToAngle(-84, 3)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-all",
              isSideZone
                ? "bg-[#EFDFBB] text-[#4E1D23] shadow"
                : "text-[#FAF5EA]/80 hover:bg-white/10 hover:text-white",
            )}
          >
            Samping
          </button>

          <button
            type="button"
            onClick={() => turnToAngle(180, 3)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-all",
              viewZone === "back"
                ? "bg-[#EFDFBB] text-[#4E1D23] shadow"
                : "text-[#FAF5EA]/80 hover:bg-white/10 hover:text-white",
            )}
          >
            Belakang
          </button>

          <div className="mx-0.5 h-4 w-px bg-white/15" aria-hidden="true" />

          <button
            type="button"
            onClick={() => stepRotate(-45)}
            title="Putar ke kiri 45°"
            aria-label="Putar jaket ke kiri 45 derajat"
            className="flex size-7 items-center justify-center rounded-full border border-white/10 text-[#FAF5EA]/85 transition-colors hover:bg-white/12 hover:text-white"
          >
            <RotateCcw className="size-3.5" />
          </button>

          <button
            type="button"
            onClick={() => stepRotate(45)}
            title="Putar ke kanan 45°"
            aria-label="Putar jaket ke kanan 45 derajat"
            className="flex size-7 items-center justify-center rounded-full border border-white/10 text-[#FAF5EA]/85 transition-colors hover:bg-white/12 hover:text-white"
          >
            <RotateCw className="size-3.5" />
          </button>

          <button
            type="button"
            onClick={toggleAutoSpin}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] sm:text-xs font-semibold transition-all",
              autoSpin
                ? "bg-[#722F37] text-[#FAF5EA] ring-1 ring-[#EFDFBB]/50"
                : "border border-white/10 text-[#FAF5EA]/85 hover:bg-white/10",
            )}
          >
            <Sparkles className="size-3" />
            <span>{autoSpin ? "Hentikan Putar" : "Putar 360°"}</span>
          </button>
        </div>

        <p className="text-[11px] font-medium tracking-wide text-[#EFDFBB]/65">
          Seret jaket ke segala arah untuk memutar 3D · Klik panah atau pin untuk membaca makna atribut
        </p>
      </div>
    </div>
  );
}

export default LabJacketStage;
