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

const clamp = (v: number, min: number, max: number) => (v <= min ? min : v >= max ? max : v);
const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

// Snappy critically-damped spring layered over unified inertial scroll (zero bounce, zero lag)
const SPRING_STIFFNESS = 680;
const SPRING_DAMPING = 32;
const SPRING_MASS = 0.3;

// Lenis-tuned exponential wheel inertia (rate ~8.5/s): immediate first-frame response + liquid glide
const WHEEL_EASE_RATE = 8.5;

function canInnerScroll(target: EventTarget | null, deltaY: number): boolean {
  let el = target as Node | null;
  while (el && el !== document.body && el !== document.documentElement) {
    if (el instanceof HTMLElement) {
      const style = window.getComputedStyle(el);
      const overflowY = style.overflowY;
      if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight + 2) {
        if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
        if (deltaY < 0 && el.scrollTop > 1) return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Scroll-dealt 3D section deck with unified 120fps inertial wheel smoothing:
 * - Intercepts desktop mouse-wheel ticks (`!e.defaultPrevented`) inside the exact same rAF loop as
 *   3D card transforms so scroll motion and section stacking move in lockstep with zero frame jitter.
 * - Uses pure GPU compositor properties (`transform`, `opacity`, `border-radius`) — zero heavy DOM
 *   `filter: blur()` repaints that stall mid-frame on large full-page sections.
 * - Yields automatically to `TigerTearReveal`, modals (`role="dialog"`), horizontal carousels,
 *   scrollbar drags, keyboard scrolling, and `scrollIntoView`.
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
  const rafRef = React.useRef<number>(0);
  const lastTimeRef = React.useRef<number>(0);
  const reducedRef = React.useRef<boolean>(false);
  const viewportHRef = React.useRef<number>(900);
  const viewportWRef = React.useRef<number>(1280);

  // Unified inertial wheel scroller state (synced bidirectionally with native scroll)
  const scrollRef = React.useRef({
    current: 0,
    target: 0,
    active: false,
  });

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

      const stickyTop = Math.min(0, Math.round(vh - h));
      slot.stickyEl.style.top = `${stickyTop}px`;
      slot.stickyEl.style.zIndex = String((slot.index + 1) * 10);
    }
  }, []);

  const applyFrameStyles = React.useCallback((ordered: SlotRecord[], reduced: boolean) => {
    const vh = viewportHRef.current || 900;
    const isMobile = (viewportWRef.current || 1280) < 640;
    const shoulderRadius = isMobile ? 24 : 34;
    const sinkRadius = isMobile ? 20 : 28;

    for (let i = 0; i < ordered.length; i++) {
      const slot = ordered[i];
      const frame = slot.frameEl;
      if (!frame) continue;

      const nextSlot = ordered[i + 1];
      const enter = slot.index === 0 ? 1 : clamp01(springsRef.current.get(slot.index)?.value ?? 1);
      const leave = nextSlot ? clamp01(springsRef.current.get(nextSlot.index)?.value ?? 0) : 0;

      if (reduced) {
        frame.style.transform = "";
        frame.style.willChange = "auto";
        frame.style.borderTopLeftRadius = slot.index > 0 ? `${shoulderRadius}px` : "";
        frame.style.borderTopRightRadius = slot.index > 0 ? `${shoulderRadius}px` : "";
        frame.style.borderBottomLeftRadius = "";
        frame.style.borderBottomRightRadius = "";
        if (slot.scrimEl) {
          slot.scrimEl.style.opacity = leave > 0.02 ? (leave * 0.22).toFixed(3) : "0";
        }
        if (slot.shadowEl) {
          slot.shadowEl.style.opacity = slot.index > 0 ? "1" : "0";
        }
        continue;
      }

      // Smooth eased entry (zero abrupt arrival corner snap) & magnetic cushioned braking on exit
      const eEase = 1 - Math.pow(1 - enter, 2.1);
      const eRem = 1 - eEase;
      const lEase = smoothstep(0, 1, leave);
      const lCushion = 1 - (1 - leave) * (1 - leave);

      const settleEdge = slot.isLast || slot.index === 0 ? 0 : smoothstep(0.62, 1.0, enter);
      const topR =
        slot.index === 0
          ? lEase * sinkRadius
          : Math.max((1 - settleEdge) * shoulderRadius, lEase * sinkRadius);
      const bottomR = lEase * sinkRadius;

      frame.style.borderTopLeftRadius = topR > 0.25 ? `${topR.toFixed(1)}px` : "";
      frame.style.borderTopRightRadius = topR > 0.25 ? `${topR.toFixed(1)}px` : "";
      frame.style.borderBottomLeftRadius = bottomR > 0.25 ? `${bottomR.toFixed(1)}px` : "";
      frame.style.borderBottomRightRadius = bottomR > 0.25 ? `${bottomR.toFixed(1)}px` : "";

      if (slot.scrimEl) {
        const scrimOpacity = lEase * 0.44;
        slot.scrimEl.style.opacity = scrimOpacity > 0.002 ? scrimOpacity.toFixed(3) : "0";
      }

      if (slot.shadowEl) {
        const edgeGlow = slot.index > 0 ? Math.max(slot.isLast ? 0.85 : 0, (1 - settleEdge) * 0.9) : 0;
        slot.shadowEl.style.opacity = edgeGlow > 0.01 ? edgeGlow.toFixed(3) : "0";
      }

      const scale = 1 - 0.055 * eRem - 0.065 * lEase;
      const translateY = 24 * eRem - 36 * lCushion;
      const rotateX = -4.5 * eRem + 3.2 * lEase;

      const isSettled =
        Math.abs(1 - scale) < 0.0004 &&
        Math.abs(translateY) < 0.06 &&
        Math.abs(rotateX) < 0.015;

      if (isSettled) {
        frame.style.transform = "";
        frame.style.transformOrigin = "";
        frame.style.willChange = "auto";
      } else {
        const h = slot.height || vh;
        const originY =
          leave >= eRem
            ? Math.max(vh * 0.45, h - vh * 0.48)
            : Math.min(h * 0.45, vh * 0.42);
        frame.style.willChange = "transform";
        frame.style.transformOrigin = `50% ${Math.round(originY)}px`;
        frame.style.transform = `perspective(1800px) translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotateX(${rotateX.toFixed(2)}deg)`;
      }
    }
  }, []);

  const stepLoop = React.useCallback(
    (now: number) => {
      rafRef.current = 0;
      const dtRaw = lastTimeRef.current ? (now - lastTimeRef.current) / 1000 : 1 / 60;
      const dt = Math.min(0.05, Math.max(0.001, dtRaw));
      lastTimeRef.current = now;

      const vh = viewportHRef.current || 900;
      const reduced = reducedRef.current;

      // 1) Step inertial smooth scroll BEFORE reading transforms so both stay 100% locked in the same frame
      const sc = scrollRef.current;
      let scrollMoving = false;
      if (sc.active && !reduced) {
        const diff = sc.target - sc.current;
        if (Math.abs(diff) < 0.35) {
          sc.current = sc.target;
          sc.active = false;
        } else {
          const alpha = 1 - Math.exp(-WHEEL_EASE_RATE * dt);
          sc.current += diff * alpha;
          scrollMoving = true;
        }
        window.scrollTo({ top: sc.current, behavior: "instant" });
      } else {
        sc.current = window.scrollY;
        sc.target = sc.current;
      }

      const scrollY = window.scrollY;
      const ordered = Array.from(slotsRef.current.values()).sort((a, b) => a.index - b.index);

      for (const slot of ordered) {
        if (slot.anchorEl) {
          slot.flowTop = slot.anchorEl.getBoundingClientRect().top + scrollY;
        }
      }

      // 2) Advance critically damped spring curves
      let springMoving = false;
      const subSteps = Math.max(1, Math.ceil(dt / 0.008));
      const hStep = dt / subSteps;

      for (const slot of ordered) {
        let target = 1;
        if (slot.index > 0) {
          const span = Math.max(240, Math.min(slot.height || vh, vh) * (slot.isLast ? 0.92 : 1.0));
          const enteredPx = vh - (slot.flowTop - scrollY);
          target = clamp01(enteredPx / span);
        }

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

        if (Math.abs(st.value - target) > 0.0005 || Math.abs(st.velocity) > 0.002) {
          springMoving = true;
        } else {
          st.value = target;
          st.velocity = 0;
        }
      }

      applyFrameStyles(ordered, reduced);

      if ((scrollMoving || springMoving) && !reduced) {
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
  }, []);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReduced = () => {
      reducedRef.current = media.matches;
      if (media.matches) scrollRef.current.active = false;
      scheduleTick();
    };
    updateReduced();
    media.addEventListener("change", updateReduced);

    scrollRef.current.current = window.scrollY;
    scrollRef.current.target = window.scrollY;

    const onWheel = (e: WheelEvent) => {
      if (reducedRef.current) return;
      // Yield to TigerTearReveal, horizontal carousels, zoom gestures, or open dialogs
      if (e.defaultPrevented || e.ctrlKey) return;
      if (document.body.style.overflow === "hidden") return;
      if ((e.target as Element | null)?.closest?.('[role="dialog"]')) return;
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY) || Math.abs(e.deltaY) < 0.01) return;

      const vh = window.innerHeight || 900;
      const dy =
        e.deltaMode === 1
          ? e.deltaY * 36
          : e.deltaMode === 2
            ? e.deltaY * vh
            : e.deltaY;

      if (canInnerScroll(e.target, dy)) return;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      if (maxScroll <= 0) return;

      const sc = scrollRef.current;
      // Sync with actual scrollY if starting a new gesture
      if (!sc.active) {
        sc.current = window.scrollY;
        sc.target = window.scrollY;
      }

      // Let scroll-up at scrollY=0 pass through cleanly to TigerTearReveal
      if (sc.target <= 0.5 && dy < 0 && window.scrollY <= 1) return;

      e.preventDefault();
      sc.target = clamp(sc.target + dy, 0, maxScroll);
      sc.active = true;
      scheduleTick();
    };

    const onScroll = () => {
      const sc = scrollRef.current;
      // Detect external scrolls (scrollbar drag, keyboard, scrollIntoView) and re-sync immediately
      if (!sc.active && Math.abs(window.scrollY - sc.current) > 2) {
        sc.current = window.scrollY;
        sc.target = window.scrollY;
      } else if (sc.active && Math.abs(window.scrollY - sc.current) > 35) {
        sc.active = false;
        sc.current = window.scrollY;
        sc.target = window.scrollY;
      }
      scheduleTick();
    };

    const onResize = () => {
      measureSlots();
      scheduleTick();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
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
      window.removeEventListener("wheel", onWheel);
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
          {index > 0 && (
            <div
              ref={shadowRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-40 h-px bg-gradient-to-r from-transparent via-[#722F37]/30 to-transparent"
              style={{ opacity: 0 }}
            />
          )}

          {children}

          <div
            ref={scrimRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-[#1B0609]"
            style={{ opacity: 0 }}
          />
        </div>
      </div>
    </>
  );
}
