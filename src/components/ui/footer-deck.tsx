"use client";

import * as React from "react";

type SpringState = {
  value: number;
  velocity: number;
};

const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

// Same critically-damped spring feel as original SectionDeck
const SPRING_STIFFNESS = 1400;
const SPRING_DAMPING = 52;
const SPRING_MASS = 0.24;

export interface FooterDeckProps {
  /** Renders the unified #FAF5EA middle canvas; receives ref for the sticky LSE watermark. */
  renderCanvas: (watermarkRef: React.RefObject<HTMLDivElement>) => React.ReactNode;
  footer: React.ReactNode;
}

/**
 * Preserves the original pre-critique stacked card transition specifically between
 * the end of the page content (`#kontak`) and `Footer`:
 * - Scrolling down to Footer: the content sheet holds sticky underneath while subtly
 *   receding (`scale`, `translateY`, dark scrim), as the rounded Burgundy Footer rises over it.
 * - Scrolling back up from Footer: Footer slides smoothly down to uncover Contact, while
 *   Contact scales forward and brightens cleanly with zero wheel-jacking above.
 */
export function FooterDeck({ renderCanvas, footer }: FooterDeckProps) {
  const outerRef = React.useRef<HTMLDivElement | null>(null);
  const canvasStickyRef = React.useRef<HTMLDivElement | null>(null);
  const canvasFrameRef = React.useRef<HTMLDivElement | null>(null);
  const canvasScrimRef = React.useRef<HTMLDivElement | null>(null);
  const watermarkRef = React.useRef<HTMLDivElement | null>(null);
  const dwellRef = React.useRef<HTMLDivElement | null>(null);
  const footerStickyRef = React.useRef<HTMLDivElement | null>(null);
  const footerFrameRef = React.useRef<HTMLDivElement | null>(null);

  const metricsRef = React.useRef({
    vw: 1200,
    vh: 900,
    outerFlowTop: 900,
    canvasH: 3000,
    dwellH: 140,
    footerH: 500,
    footerFlowTop: 4040,
    dwellStartY: 3000,
    footerSpan: 460,
  });

  const springsRef = React.useRef<{ dwell: SpringState; enter: SpringState }>({
    dwell: { value: 0, velocity: 0 },
    enter: { value: 0, velocity: 0 },
  });

  const rafRef = React.useRef<number>(0);
  const lastTimeRef = React.useRef<number>(0);
  const reducedRef = React.useRef<boolean>(false);
  const appliedRef = React.useRef({ key: "", wmPinned: false });

  const measure = React.useCallback(() => {
    if (typeof window === "undefined") return;
    const outer = outerRef.current;
    const cSticky = canvasStickyRef.current;
    const dwellEl = dwellRef.current;
    const fSticky = footerStickyRef.current;
    if (!outer || !cSticky || !fSticky) return;

    const vw = window.innerWidth || 1200;
    const vh = window.innerHeight || 900;
    const outerFlowTop = outer.getBoundingClientRect().top + window.scrollY;
    const canvasH = cSticky.offsetHeight;
    const dwellH = dwellEl?.offsetHeight ?? 0;
    const footerH = fSticky.offsetHeight;

    const canvasStickyTop = Math.min(0, Math.round(vh - canvasH));
    const footerStickyTop = Math.min(0, Math.round(vh - footerH));
    const nextCTop = `${canvasStickyTop}px`;
    const nextFTop = `${footerStickyTop}px`;
    if (cSticky.style.top !== nextCTop) cSticky.style.top = nextCTop;
    if (fSticky.style.top !== nextFTop) fSticky.style.top = nextFTop;

    const footerFlowTop = outerFlowTop + canvasH + dwellH;
    const footerEntryY = footerFlowTop - vh;
    const dwellStartY = footerEntryY - dwellH;
    const footerSpan = Math.max(240, Math.min(footerH || vh, vh) * 0.92);

    metricsRef.current = {
      vw,
      vh,
      outerFlowTop,
      canvasH,
      dwellH,
      footerH,
      footerFlowTop,
      dwellStartY,
      footerSpan,
    };
  }, []);

  const applyFrameStyles = React.useCallback((reduced: boolean) => {
    const m = metricsRef.current;
    const cFrame = canvasFrameRef.current;
    const cScrim = canvasScrimRef.current;
    const wm = watermarkRef.current;
    const fFrame = footerFrameRef.current;
    if (!cFrame || !fFrame) return;

    const dwellVal = clamp01(springsRef.current.dwell.value);
    const enterVal = clamp01(springsRef.current.enter.value);
    const isMobileDeck = m.vw < 768;
    const key = `${dwellVal.toFixed(4)}|${enterVal.toFixed(4)}|${reduced ? 1 : 0}|${isMobileDeck ? 1 : 0}|${Math.round(m.vh)}|${Math.round(m.canvasH)}|${Math.round(m.footerH)}`;
    if (appliedRef.current.key === key) return;
    appliedRef.current.key = key;

    const resetWatermarkSticky = () => {
      if (!wm || !appliedRef.current.wmPinned) return;
      appliedRef.current.wmPinned = false;
      wm.style.position = "";
      wm.style.top = "";
      wm.style.bottom = "";
      wm.style.left = "";
      wm.style.right = "";
      wm.style.marginBottom = "";
    };

    if (reduced || isMobileDeck) {
      cFrame.style.willChange = "";
      cFrame.style.transform = "";
      cFrame.style.transformOrigin = "";
      resetWatermarkSticky();
      if (cScrim) {
        cScrim.style.opacity = enterVal > 0.01 ? (enterVal * (reduced ? 0.22 : 0.24)).toFixed(3) : "0";
      }
      fFrame.style.willChange = "";
      fFrame.style.transform = "";
      fFrame.style.transformOrigin = "";
      return;
    }

    const preLeave = smoothstep(0, 1, dwellVal);
    const lEase = smoothstep(0, 1, enterVal);
    const lCushion = 1 - (1 - enterVal) * (1 - enterVal);

    if (cScrim) {
      const scrimOpacity = preLeave * 0.06 + lEase * 0.38;
      cScrim.style.opacity = scrimOpacity > 0.002 ? scrimOpacity.toFixed(3) : "0";
    }

    const canvasReceding = preLeave > 0.0004 || lEase > 0.0004;
    if (!canvasReceding) {
      cFrame.style.willChange = "";
      cFrame.style.transform = "";
      cFrame.style.transformOrigin = "";
      resetWatermarkSticky();
    } else {
      if (wm && m.canvasH > m.vh && !appliedRef.current.wmPinned) {
        appliedRef.current.wmPinned = true;
        wm.style.position = "absolute";
        wm.style.top = "auto";
        wm.style.bottom = "0";
        wm.style.left = "0";
        wm.style.right = "0";
        wm.style.marginBottom = "0";
      }
      const scale = 1 - 0.016 * preLeave - 0.056 * lEase;
      const ty = -8 * preLeave - 26 * lCushion;
      const originY = Math.max(m.vh * 0.45, m.canvasH - m.vh * 0.48);
      cFrame.style.willChange = "transform";
      cFrame.style.transformOrigin = `50% ${Math.round(originY)}px`;
      cFrame.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    }

    const eEase = 1 - Math.pow(1 - enterVal, 2.1);
    const eRem = 1 - eEase;
    if (eRem <= 0.0004 || enterVal <= 0.0004) {
      fFrame.style.willChange = "";
      fFrame.style.transform = enterVal > 0.5 ? "translate3d(0, 0, 0) scale(1)" : "";
      fFrame.style.transformOrigin = "";
    } else {
      const fScale = 1 - 0.05 * eRem;
      const fTy = 18 * eRem;
      const fOriginY = Math.min(m.footerH * 0.45, m.vh * 0.42);
      fFrame.style.willChange = "transform";
      fFrame.style.transformOrigin = `50% ${Math.round(fOriginY)}px`;
      fFrame.style.transform = `translate3d(0, ${fTy.toFixed(2)}px, 0) scale(${fScale.toFixed(4)})`;
    }
  }, []);

  const stepLoop = React.useCallback(
    (now: number) => {
      rafRef.current = 0;
      const dtRaw = lastTimeRef.current ? (now - lastTimeRef.current) / 1000 : 1 / 60;
      const dt = Math.min(0.05, Math.max(0.001, dtRaw));
      lastTimeRef.current = now;

      const m = metricsRef.current;
      const y = window.scrollY;
      const reduced = reducedRef.current;

      const dwellTarget = m.dwellH > 0 ? clamp01((y - m.dwellStartY) / m.dwellH) : 0;
      const enterTarget = clamp01((m.vh - (m.footerFlowTop - y)) / m.footerSpan);

      let springMoving = false;
      const subSteps = Math.max(1, Math.ceil(dt / 0.008));
      const hStep = dt / subSteps;

      const advanceSpring = (st: SpringState, target: number) => {
        if (reduced) {
          st.value = target;
          st.velocity = 0;
          return;
        }
        for (let k = 0; k < subSteps; k++) {
          const force = -SPRING_STIFFNESS * (st.value - target) - SPRING_DAMPING * st.velocity;
          const accel = force / SPRING_MASS;
          st.velocity += accel * hStep;
          st.value += st.velocity * hStep;
        }
        if (Math.abs(st.value - target) > 0.0003 || Math.abs(st.velocity) > 0.002) {
          springMoving = true;
        } else {
          st.value = target;
          st.velocity = 0;
        }
      };

      advanceSpring(springsRef.current.dwell, dwellTarget);
      advanceSpring(springsRef.current.enter, enterTarget);

      applyFrameStyles(reduced);

      if (springMoving && !reduced) {
        rafRef.current = requestAnimationFrame(stepLoop);
      } else {
        lastTimeRef.current = 0;
      }
    },
    [applyFrameStyles],
  );

  const scheduleTick = React.useCallback(() => {
    if (!rafRef.current) {
      lastTimeRef.current = 0;
      rafRef.current = requestAnimationFrame(stepLoop);
    }
  }, [stepLoop]);

  React.useLayoutEffect(() => {
    measure();
    const y = window.scrollY;
    const m = metricsRef.current;
    springsRef.current.dwell.value = m.dwellH > 0 ? clamp01((y - m.dwellStartY) / m.dwellH) : 0;
    springsRef.current.enter.value = clamp01((m.vh - (m.footerFlowTop - y)) / m.footerSpan);
    applyFrameStyles(reducedRef.current);

    let roRaf = 0;
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        if (roRaf) return;
        roRaf = requestAnimationFrame(() => {
          roRaf = 0;
          measure();
          scheduleTick();
        });
      });
      if (outerRef.current) observer.observe(outerRef.current);
      if (canvasStickyRef.current) observer.observe(canvasStickyRef.current);
      if (footerStickyRef.current) observer.observe(footerStickyRef.current);
    }

    return () => {
      if (roRaf) cancelAnimationFrame(roRaf);
      observer?.disconnect();
    };
  }, [applyFrameStyles, measure, scheduleTick]);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReduced = () => {
      reducedRef.current = media.matches;
      scheduleTick();
    };
    updateReduced();
    media.addEventListener("change", updateReduced);

    const onScroll = () => {
      scheduleTick();
    };

    const onResize = () => {
      const vw = window.innerWidth || 1200;
      const vh = window.innerHeight || 900;
      const widthSame = Math.abs(vw - metricsRef.current.vw) < 2;
      const heightDiff = Math.abs(vh - metricsRef.current.vh);
      const activeTag = document.activeElement?.tagName;
      const editingInput = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";
      if (widthSame && ((editingInput && heightDiff > 0) || heightDiff < 95)) {
        return;
      }
      measure();
      scheduleTick();
    };

    const onJumpAnchor = (e: Event) => {
      const id = String((e as CustomEvent<string>).detail ?? "");
      if (!id) return;
      if (id === "beranda") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      measure();
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (id === "footer") {
        window.scrollTo({ top: maxScroll, behavior: "smooth" });
        return;
      }
      const targetEl = document.getElementById(id);
      const cFrame = canvasFrameRef.current;
      if (!targetEl || !cFrame) return;

      let yInside = 0;
      let cur: HTMLElement | null = targetEl;
      while (cur && cur !== cFrame) {
        yInside += cur.offsetTop;
        cur = cur.offsetParent as HTMLElement | null;
      }
      const scrollMt = parseFloat(window.getComputedStyle(targetEl).scrollMarginTop) || 0;
      const targetY = Math.max(0, Math.min(maxScroll, metricsRef.current.outerFlowTop + yInside - scrollMt));
      window.scrollTo({ top: targetY, behavior: "smooth" });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("lse-jump-anchor", onJumpAnchor);

    return () => {
      media.removeEventListener("change", updateReduced);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("lse-jump-anchor", onJumpAnchor);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [measure, scheduleTick]);

  return (
    <div ref={outerRef} className="relative -mt-6 sm:-mt-8 flex flex-col bg-[#240B0E]">
      {/* Sticky Receding Cream Content Sheet */}
      <div ref={canvasStickyRef} className="sticky z-20 w-full">
        <div
          ref={canvasFrameRef}
          className="relative w-full rounded-t-[26px] sm:rounded-t-[34px] border-t border-[#FAF5EA]/30 bg-[#FAF5EA] shadow-[0_-14px_34px_-12px_rgba(20,6,8,0.34)] [overflow:clip] [backface-visibility:hidden]"
        >
          {renderCanvas(watermarkRef)}

          <div
            ref={canvasScrimRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-[#1B0609]"
            style={{ opacity: 0 }}
          />
        </div>
      </div>

      {/* Pre-Footer Dwell Gap */}
      <div
        ref={dwellRef}
        aria-hidden="true"
        className="pointer-events-none w-full"
        style={{ height: "clamp(115px, 16vh, 170px)" }}
      />

      {/* Sticky Rising Rounded Burgundy Footer */}
      <div id="footer" ref={footerStickyRef} className="sticky z-30 w-full">
        <div
          ref={footerFrameRef}
          className="relative w-full overflow-clip rounded-t-[26px] sm:rounded-t-[34px] border-t border-[#722F37]/20 shadow-[0_-10px_24px_rgba(20,6,8,0.26)] [backface-visibility:hidden] md:will-change-transform"
        >
          {footer}
        </div>
      </div>
    </div>
  );
}
