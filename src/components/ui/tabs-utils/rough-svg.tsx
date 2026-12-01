"use client";

import * as React from "react";
import { useIsomorphicLayoutEffect } from "./use-isomorphic-layout-effect";

export interface RoughSvgProps {
  shape: "line";
  roughness?: number;
  seed?: number;
  sketchColor?: string;
  bowing?: number;
  strokeWidth?: number;
  inset?: number;
}

function createRng(seed: number) {
  let state = (seed >>> 0) || 1;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildRoughLinePaths(
  width: number,
  height: number,
  inset: number,
  roughness: number,
  bowing: number,
  seed: number,
): [string, string] {
  const rng = createRng(seed);
  const rand = (amp: number) => (rng() - 0.5) * 2 * amp;

  const x0 = Math.max(1, inset);
  const x1 = Math.max(x0 + 8, width - inset);
  const len = x1 - x0;
  const midY = height / 2;

  const bowOffset = bowing * Math.min(2.6, Math.max(1, len * 0.014)) * (rng() > 0.5 ? 1 : -1);
  const makeStroke = (jitterScale: number, bowMul: number) => {
    const sy = midY + rand(roughness * 1.1 * jitterScale);
    const ey = midY + rand(roughness * 1.1 * jitterScale);
    const sx = x0 + rand(roughness * 0.9 * jitterScale);
    const ex = x1 + rand(roughness * 0.9 * jitterScale);

    const c1x = x0 + len * 0.34 + rand(len * 0.03);
    const c1y = midY + bowOffset * bowMul + rand(roughness * 1.2 * jitterScale);
    const c2x = x0 + len * 0.68 + rand(len * 0.03);
    const c2y = midY + bowOffset * 0.65 * bowMul + rand(roughness * 1.2 * jitterScale);

    return `M ${sx.toFixed(2)} ${sy.toFixed(2)} C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${ex.toFixed(2)} ${ey.toFixed(2)}`;
  };

  return [makeStroke(1, 1), makeStroke(1.25, -0.45)];
}

/**
 * Renders deterministic two-pass hand-drawn rough SVG strokes fitted to its parent box.
 */
export function RoughSvg({
  roughness = 1.2,
  seed = 1,
  sketchColor = "#722F37",
  bowing = 1.8,
  strokeWidth = 2,
  inset = 2,
}: RoughSvgProps) {
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const [size, setSize] = React.useState({ w: 120, h: 10 });

  useIsomorphicLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const measure = () => {
      const w = Math.max(16, Math.round(svg.clientWidth));
      const h = Math.max(8, Math.round(svg.clientHeight));
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  const [primaryPath, secondaryPath] = React.useMemo(
    () => buildRoughLinePaths(size.w, size.h, inset, roughness, bowing, seed),
    [size.w, size.h, inset, roughness, bowing, seed],
  );

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${size.w} ${size.h}`}
      className="block h-full w-full overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={primaryPath}
        stroke={sketchColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={secondaryPath}
        stroke={sketchColor}
        strokeWidth={Math.max(1.1, strokeWidth * 0.78)}
        strokeOpacity={0.72}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
