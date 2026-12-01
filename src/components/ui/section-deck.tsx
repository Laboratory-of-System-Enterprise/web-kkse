"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type SlotRecord = {
  index: number;
  anchorEl: HTMLElement | null;
  stickyEl: HTMLElement | null;
  frameEl: HTMLElement | null;
  scrimEl: HTMLElement | null;
  shadowEl: HTMLElement | null;
  isLast: boolean;
  height: number;
  flowTop: number;
};

type SpringState = {
  value: number;
  velocity: number;
};

type DeckContextValue = {
  registerSlot: (index: number, patch: Partial<SlotRecord>) => void;
  unregisterSlot: (index: number) => void;
  requestMeasure: () => void;
};

const DeckContext = React.createContext<DeckContextValue | null>(null);

const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

// Fast critically damped spring (zeta ~ 0.97, responsive settling without bounce)
const SPRING_STIFFNESS = 520;
const SPRING_DAMPING = 26;
const SPRING_MASS = 0.35;

/**
 * Scroll-dealt 3D section deck adapted to LSE's multi-height sections:
 * - Each section acts as a tactile sheet stacking inside one continuous studio surface (`#240B0E`).
 * - Incoming sections rise with rounded shoulders (`26-36px`), slight forward 3D lean (`rotateX`),
 *   gentle scale, and soft out-of-focus blur that sharpens & flattens smoothly as they land.
 * - Covered sections beneath stay pinned at their bottom/top edge, gently leaning back,
 *   scaling down, rounding their frame, and dimming under a warm Wine scrim.
 * - Falls back cleanly to static crisp cards when `prefers-reduced-motion: reduce` is enabled.
 */
export function SectionDeck({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const slotsRef = React.useRef<Map<number, SlotRecord>>(new Map());
  const springsRef = React.useRef<Map<number, SpringState>>(new Map());
  const targetsRef = React.useRef<Map<number, number>>(new Map());
  const rafRef = React.useRef<number>(0);
  const lastTimeRef = React.useRef<number>(0);
  const reducedRef = React.useRef<boolean>(false);
  const viewportHRef = React.useRef<number>(900);
  const viewportWRef = React.useRef<number>(1280);
  const needsRenderRef = React.useRef<boolean>(true);

  const measureSlots = React.useCallback(() => {
    if (typeof window === "undefined") return;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1280;
    viewportHRef.current = vh;
    viewportWRef.current = vw;
    const scrollY = window.scrollY;

    const ordered = Array.from(slotsRef.current.values()).sort((a, b) => a.index - b.index);
    for (const slot of ordered) {
      if (!slot.stickyEl || !slot.anchorEl) continue;
      const h = slot.stickyEl.offsetHeight;
      slot.height = h;
      slot.flowTop = slot.anchorEl.getBoundingClientRect().top + scrollY;

      // Short or viewport-sized sections pin at top=0; taller sections scroll normally to bottom, then pin!
      const stickyTop = Math.min(0, Math.round(vh - h));
      slot.stickyEl.style.top = `${stickyTop}px`;
      slot.stickyEl.style.zIndex = String((slot.index + 1) * 10);
    }
    needsRenderRef.current = true;
  }, []);

  const applyFrameStyles = React.useCallback((ordered: SlotRecord[], reduced: boolean) => {
    const vh = viewportHRef.current || 900;
    const isMobile = (viewportWRef.current || 1280) < 640;
    const shoulderRadius = isMobile ? 26 : 36;
    const sinkRadius = isMobile ? 22 : 30;

    for (let i = 0; i < ordered.length; i++) {
      const slot = ordered[i];
      const frame = slot.frameEl;
      if (!frame) continue;

      const nextSlot = ordered[i + 1];
      const enter = slot.index === 0 ? 1 : (springsRef.current.get(slot.index)?.value ?? 1);
      const leave = nextSlot ? (springsRef.current.get(nextSlot.index)?.value ?? 0) : 0;

      if (reduced) {
        frame.style.transform = "";
        frame.style.filter = "";
        frame.style.willChange = "auto";
        frame.style.borderTopLeftRadius = slot.index > 0 ? `${shoulderRadius}px` : "";
        frame.style.borderTopRightRadius = slot.index > 0 ? `${shoulderRadius}px` : "";
        frame.style.borderBottomLeftRadius = "";
        frame.style.borderBottomRightRadius = "";
        if (slot.scrimEl) {
          slot.scrimEl.style.opacity = leave > 0.02 ? (leave * 0.24).toFixed(3) : "0";
        }
        if (slot.shadowEl) {
          slot.shadowEl.style.opacity = slot.index > 0 ? "1" : "0";
        }
        continue;
      }

      const eInv = 1 - enter;
      const settleEdge = slot.isLast || slot.index === 0 ? 0 : smoothstep(0.9, 1.0, enter);
      const topR =
        slot.index === 0
          ? leave * sinkRadius
          : Math.max((1 - settleEdge) * shoulderRadius, leave * sinkRadius);
      const bottomR = leave * sinkRadius;

      frame.style.borderTopLeftRadius = topR > 0.2 ? `${topR.toFixed(1)}px` : "";
      frame.style.borderTopRightRadius = topR > 0.2 ? `${topR.toFixed(1)}px` : "";
      frame.style.borderBottomLeftRadius = bottomR > 0.2 ? `${bottomR.toFixed(1)}px` : "";
      frame.style.borderBottomRightRadius = bottomR > 0.2 ? `${bottomR.toFixed(1)}px` : "";

      if (slot.scrimEl) {
        const scrimOpacity = leave * 0.42;
        slot.scrimEl.style.opacity = scrimOpacity > 0.002 ? scrimOpacity.toFixed(3) : "0";
      }

      if (slot.shadowEl) {
        const edgeGlow = slot.index > 0 ? Math.max(slot.isLast ? 0.85 : 0, (1 - settleEdge) * 0.95) : 0;
        slot.shadowEl.style.opacity = edgeGlow > 0.01 ? edgeGlow.toFixed(3) : "0";
      }

      const scale = 1 - 0.075 * eInv - 0.075 * leave;
      const translateY = 18 * eInv - 22 * leave;
      const rotateX = -6.5 * eInv + 4.5 * leave;

      // Focus sharpens cleanly before the section finishes landing
      const focusGap = Math.max(0, 1 - enter * 1.32);
      const blur = 5.5 * Math.pow(focusGap, 1.6) + 1.8 * leave;

      const isSettled =
        Math.abs(1 - scale) < 0.0005 &&
        Math.abs(translateY) < 0.08 &&
        Math.abs(rotateX) < 0.02 &&
        blur < 0.05;

      if (isSettled) {
        frame.style.transform = "";
        frame.style.filter = "";
        frame.style.willChange = "auto";
        frame.style.transformOrigin = "";
      } else {
        const h = slot.height || vh;
        // Leaving sections pivot right around the vertical center of their visible pinned window;
        // entering sections pivot near their upper reading zone as they lean in.
        const originY =
          leave >= eInv
            ? Math.max(vh * 0.45, h - vh * 0.48)
            : Math.min(h * 0.45, vh * 0.42);
        frame.style.transformOrigin = `50% ${Math.round(originY)}px`;
        frame.style.willChange = blur > 0.08 ? "transform, filter" : "transform";
        frame.style.transform = `perspective(1800px) translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotateX(${rotateX.toFixed(2)}deg)`;
        frame.style.filter = blur > 0.08 ? `blur(${blur.toFixed(2)}px)` : "";
      }
    }
  }, []);

  const stepLoop = React.useCallback(
    (now: number) => {
      rafRef.current = 0;
      const dtRaw = lastTimeRef.current ? (now - lastTimeRef.current) / 1000 : 1 / 60;
      const dt = Math.min(0.08, Math.max(0.001, dtRaw));
      lastTimeRef.current = now;

      const vh = viewportHRef.current || 900;
      const scrollY = window.scrollY;
      const reduced = reducedRef.current;
      const ordered = Array.from(slotsRef.current.values()).sort((a, b) => a.index - b.index);

      // Refresh flowTop dynamically during frame to stay resilient against content reflows/font loads
      for (const slot of ordered) {
        if (slot.anchorEl) {
          slot.flowTop = slot.anchorEl.getBoundingClientRect().top + scrollY;
        }
      }

      let anyMoving = false;
      const subSteps = Math.max(1, Math.ceil(dt / 0.008));
      const hStep = dt / subSteps;

      for (const slot of ordered) {
        let target = 1;
        if (slot.index > 0) {
          const span = Math.max(220, Math.min(slot.height || vh, vh) * (slot.isLast ? 0.92 : 0.94));
          const enteredPx = vh - (slot.flowTop - scrollY);
          target = clamp01(enteredPx / span);
        }
        targetsRef.current.set(slot.index, target);

        let st = springsRef.current.get(slot.index);
        if (!st) {
          st = { value: target, velocity: 0 };
          springsRef.current.set(slot.index, st);
        }

        if (reduced) {
          st.value = target;
          st.velocity = 0;
          continue;
        }

        for (let k = 0; k < subSteps; k++) {
          const force = -SPRING_STIFFNESS * (st.value - target) - SPRING_DAMPING * st.velocity;
          const accel = force / SPRING_MASS;
          st.velocity += accel * hStep;
          st.value += st.velocity * hStep;
        }

        if (Math.abs(st.value - target) > 0.0006 || Math.abs(st.velocity) > 0.002) {
          anyMoving = true;
        } else {
          st.value = target;
          st.velocity = 0;
        }
      }

      applyFrameStyles(ordered, reduced);
      needsRenderRef.current = false;

      if (anyMoving && !reduced) {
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

  const registerSlot = React.useCallback(
    (index: number, patch: Partial<SlotRecord>) => {
      const existing = slotsRef.current.get(index) ?? {
        index,
        anchorEl: null,
        stickyEl: null,
        frameEl: null,
        scrimEl: null,
        shadowEl: null,
        isLast: false,
        height: 900,
        flowTop: 0,
      };
      slotsRef.current.set(index, { ...existing, ...patch, index });
      measureSlots();
      scheduleTick();
    },
    [measureSlots, scheduleTick],
  );

  const unregisterSlot = React.useCallback((index: number) => {
    slotsRef.current.delete(index);
    springsRef.current.delete(index);
    targetsRef.current.delete(index);
  }, []);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReduced = () => {
      reducedRef.current = media.matches;
      scheduleTick();
    };
    updateReduced();
    media.addEventListener("change", updateReduced);

    const onScroll = () => scheduleTick();
    const onResize = () => {
      measureSlots();
      scheduleTick();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    measureSlots();
    scheduleTick();

    const timer = window.setTimeout(() => {
      measureSlots();
      scheduleTick();
    }, 350);

    return () => {
      media.removeEventListener("change", updateReduced);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [measureSlots, scheduleTick]);

  const contextValue = React.useMemo<DeckContextValue>(
    () => ({
      registerSlot,
      unregisterSlot,
      requestMeasure: () => {
        measureSlots();
        scheduleTick();
      },
    }),
    [measureSlots, scheduleTick, registerSlot, unregisterSlot],
  );

  return (
    <DeckContext.Provider value={contextValue}>
      <div ref={containerRef} className={cn("relative flex flex-col bg-[#240B0E]", className)}>
        {children}
      </div>
    </DeckContext.Provider>
  );
}

/**
 * Individual card wrapper inside `SectionDeck`.
 * Keeps an invisible non-sticky anchor sentinel BEFORE the sticky section so `scrollIntoView`
 * from anywhere on the page always resolves cleanly to the natural arrival top of the section.
 */
export function DeckSection({
  index,
  anchorId,
  isLast = false,
  className,
  children,
}: {
  index: number;
  anchorId?: string;
  isLast?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const deck = React.useContext(DeckContext);
  const anchorRef = React.useRef<HTMLDivElement | null>(null);
  const stickyRef = React.useRef<HTMLDivElement | null>(null);
  const frameRef = React.useRef<HTMLDivElement | null>(null);
  const scrimRef = React.useRef<HTMLDivElement | null>(null);
  const shadowRef = React.useRef<HTMLDivElement | null>(null);

  React.useLayoutEffect(() => {
    if (!deck) return;
    deck.registerSlot(index, {
      anchorEl: anchorRef.current,
      stickyEl: stickyRef.current,
      frameEl: frameRef.current,
      scrimEl: scrimRef.current,
      shadowEl: shadowRef.current,
      isLast,
    });

    const node = stickyRef.current;
    let observer: ResizeObserver | null = null;
    if (node && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => deck.requestMeasure());
      observer.observe(node);
    }

    return () => {
      observer?.disconnect();
      deck.unregisterSlot(index);
    };
  }, [deck, index, isLast]);

  return (
    <>
      <div
        ref={anchorRef}
        id={anchorId}
        className="pointer-events-none h-0 w-full scroll-mt-0"
        aria-hidden="true"
      />
      <div
        ref={stickyRef}
        className={cn("sticky w-full", className)}
        style={{ zIndex: (index + 1) * 10 }}
      >
        <div
          ref={frameRef}
          className="relative w-full overflow-hidden shadow-[0_-28px_80px_-14px_rgba(20,6,8,0.48)]"
        >
          {/* Crisp top edge hairline highlight for overlapping sheets */}
          {index > 0 && (
            <div
              ref={shadowRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-40 h-px bg-gradient-to-r from-transparent via-[#722F37]/30 to-transparent"
              style={{ opacity: 0 }}
            />
          )}

          {children}

          {/* Warm Wine dim scrim that deepens subtly as the next deck card rides over this one */}
          <div
            ref={scrimRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-[#1B0609] transition-none"
            style={{ opacity: 0 }}
          />
        </div>
      </div>
    </>
  );
}
