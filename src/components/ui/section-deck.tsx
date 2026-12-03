"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type SlotRecord = {
  index: number;
  anchorEl: HTMLElement | null;
  stickyEl: HTMLElement | null;
  frameEl: HTMLElement | null;
  scrimEl: HTMLElement | null;
  dwellEl: HTMLElement | null;
  isLast: boolean;
  height: number;
  dwell: number;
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
  jumpToAnchor: (anchorId: string) => void;
};

type JumpState = {
  fromIndex: number;
  toIndex: number;
  startTime: number;
  duration: number;
};

const DeckContext = React.createContext<DeckContextValue | null>(null);

export function useSectionDeck() {
  return React.useContext(DeckContext);
}

const clamp = (v: number, min: number, max: number) => (v <= min ? min : v >= max ? max : v);
const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

// Crisp critically-damped tracking across all scroll inputs (zero sluggish lag)
const SPRING_STIFFNESS = 1400;
const SPRING_DAMPING = 52;
const SPRING_MASS = 0.24;

// Snappy continuous wheel glide & non-sticky anti-overshoot section jeda gate
const WHEEL_EASE_RATE = 16.0;
const GATE_HOLD_CONT_MS = 280; // brief momentum drain when spinning continuously past a section
const GATE_HOLD_PAUSE_MS = 200; // minimum settle after landing before accepting fresh flick
const GATE_PAUSE_GAP_MS = 140; // idle gap indicating a deliberate new scroll gesture

function isInsideScrollableArea(target: EventTarget | null): boolean {
  let el = target as Node | null;
  while (el && el !== document.body && el !== document.documentElement) {
    if (el instanceof HTMLElement) {
      const style = window.getComputedStyle(el);
      const overflowY = style.overflowY;
      if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight + 2) {
        return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Flicker-free scroll-dealt 3D section deck:
 * - Never mutates `border-radius` or `will-change` per frame (prevents Chromium clip-mask/layer flash).
 * - Never calls `getBoundingClientRect()` inside the rAF scroll loop (prevents layout thrashing).
 * - Keeps `backdrop-blur` elements in Hero (`index === 0`) free of 3D `rotateX` matrix distortion
 *   to prevent D3D11/ANGLE compositor blinking on Windows Chrome.
 * - Uses sub-pixel float scroll position (`sc.current`) during wheel glide so card motion stays
 *   butter-smooth without integer `scrollY` quantization jitter.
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
  const dwellSpringsRef = React.useRef<Map<number, SpringState>>(new Map());
  const stopsRef = React.useRef<number[]>([]);
  const rafRef = React.useRef<number>(0);
  const lastTimeRef = React.useRef<number>(0);
  const reducedRef = React.useRef<boolean>(false);
  const viewportHRef = React.useRef<number>(900);
  const viewportWRef = React.useRef<number>(0);
  const jumpRef = React.useRef<JumpState | null>(null);

  const scrollRef = React.useRef({
    current: 0,
    target: 0,
    lastWrittenY: 0,
    active: false,
    writing: false,
    gateStop: null as number | null,
    gateDir: 0 as -1 | 0 | 1,
    gateArrivedAt: 0,
    lastWheelAt: 0,
  });

  // Deterministic flow offset sum + canonical landing stops — zero `getBoundingClientRect()` during rAF!
  const measureSlots = React.useCallback(() => {
    if (typeof window === "undefined") return;
    const vw = window.innerWidth || 1200;
    const vh = window.innerHeight || 900;
    viewportWRef.current = vw;
    viewportHRef.current = vh;

    const ordered = Array.from(slotsRef.current.values()).sort((a, b) => a.index - b.index);
    let runningTop = 0;
    for (const slot of ordered) {
      if (!slot.stickyEl) continue;
      const h = slot.stickyEl.offsetHeight;
      const d = slot.dwellEl?.offsetHeight ?? 0;
      slot.height = h;
      slot.dwell = d;
      slot.flowTop = runningTop;
      runningTop += h + d;

      const stickyTop = Math.min(0, Math.round(vh - h));
      slot.stickyEl.style.top = `${stickyTop}px`;
      slot.stickyEl.style.zIndex = String((slot.index + 1) * 10);
    }

    const maxScroll = Math.max(0, runningTop - vh);
    const rawStops: number[] = [];
    for (const slot of ordered) {
      rawStops.push(Math.min(slot.flowTop, maxScroll));
      if (!slot.isLast && slot.height > vh + 24) {
        rawStops.push(Math.min(slot.flowTop + (slot.height - vh), maxScroll));
      }
    }
    rawStops.push(maxScroll);
    rawStops.sort((a, b) => a - b);

    const cleanStops: number[] = [];
    for (const s of rawStops) {
      if (cleanStops.length === 0 || s - cleanStops[cleanStops.length - 1] > 40) {
        cleanStops.push(s);
      }
    }
    stopsRef.current = cleanStops;
  }, []);

  const applyFrameStyles = React.useCallback((ordered: SlotRecord[], reduced: boolean) => {
    const vh = viewportHRef.current || 900;
    const isMobileDeck = (viewportWRef.current || 1200) < 768;

    for (let i = 0; i < ordered.length; i++) {
      const slot = ordered[i];
      const frame = slot.frameEl;
      if (!frame) continue;

      if (isMobileDeck) {
        // On mobile touch scroll, let native compositor sticky stacking run at 60fps
        // without async JS scale/borderRadius clip-mask mutations that cause layer flicker.
        let hiddenOnMobile = false;
        const scrollYNow = window.scrollY;
        for (let j = i + 1; j < ordered.length; j++) {
          const later = ordered[j];
          if ((later.height || 0) >= vh - 2 && scrollYNow >= later.flowTop + 24) {
            hiddenOnMobile = true;
            break;
          }
        }
        if (slot.stickyEl) {
          slot.stickyEl.style.visibility = hiddenOnMobile ? "hidden" : "";
          slot.stickyEl.style.pointerEvents = hiddenOnMobile ? "none" : "";
        }
        if (hiddenOnMobile) continue;

        const nextSlot = ordered[i + 1];
        const leave = nextSlot ? clamp01(springsRef.current.get(nextSlot.index)?.value ?? 0) : 0;
        frame.style.transform = "";
        frame.style.transformOrigin = "";
        if (slot.index === 0) frame.style.borderRadius = "";
        if (slot.scrimEl) {
          slot.scrimEl.style.opacity = leave > 0.01 ? (leave * 0.24).toFixed(3) : "0";
        }
        continue;
      }

      // Hide slots 100% occluded by a full-viewport card stacked above them so
      // background `preserve-3d` widgets (TeamLanyardRail / PictureRailGallery)
      // never bleed through upper cards in Windows Chrome's D3D11 compositor.
      let occluded = false;
      for (let j = i + 1; j < ordered.length; j++) {
        const later = ordered[j];
        const laterEnter = clamp01(springsRef.current.get(later.index)?.value ?? 0);
        if (laterEnter >= 0.999 && (later.height || 0) >= vh - 2) {
          occluded = true;
          break;
        }
      }
      if (slot.stickyEl) {
        slot.stickyEl.style.visibility = occluded ? "hidden" : "";
        slot.stickyEl.style.pointerEvents = occluded ? "none" : "";
      }
      if (occluded) continue;

      const nextSlot = ordered[i + 1];
      const enter = slot.index === 0 ? 1 : clamp01(springsRef.current.get(slot.index)?.value ?? 1);
      const dwell = nextSlot ? clamp01(dwellSpringsRef.current.get(slot.index)?.value ?? 0) : 0;
      const leave = nextSlot ? clamp01(springsRef.current.get(nextSlot.index)?.value ?? 0) : 0;

      if (reduced) {
        frame.style.transform = "translate3d(0, 0, 0)";
        if (slot.index === 0) frame.style.borderRadius = "";
        if (slot.scrimEl) {
          slot.scrimEl.style.opacity = leave > 0.01 ? (leave * 0.22).toFixed(3) : "0";
        }
        continue;
      }

      const eEase = 1 - Math.pow(1 - enter, 2.1);
      const eRem = 1 - eEase;
      const preLeave = smoothstep(0, 1, dwell);
      const lEase = smoothstep(0, 1, leave);
      const lCushion = 1 - (1 - leave) * (1 - leave);

      if (slot.scrimEl) {
        const scrimOpacity = preLeave * 0.06 + lEase * 0.38;
        slot.scrimEl.style.opacity = scrimOpacity > 0.002 ? scrimOpacity.toFixed(3) : "0";
      }

      // Smooth C0 continuous detachment across dwell zone (`preLeave`) -> next card rise (`lEase`)
      const scale = 1 - 0.05 * eRem - 0.016 * preLeave - 0.056 * lEase;
      const translateY = 18 * eRem - 8 * preLeave - 26 * lCushion;

      const isActive = eRem > 0.0004 || preLeave > 0.0004 || lEase > 0.0004;
      if (!isActive) {
        frame.style.transform = "translate3d(0, 0, 0) scale(1)";
        frame.style.transformOrigin = "";
        if (slot.index === 0) frame.style.borderRadius = "";
      } else {
        const h = slot.height || vh;
        const originY =
          preLeave + leave >= eRem
            ? Math.max(vh * 0.45, h - vh * 0.48)
            : Math.min(h * 0.45, vh * 0.42);
        frame.style.transformOrigin = `50% ${Math.round(originY)}px`;
        // Pure GPU-affine 2D matrix (translate3d + scale) keeps heavy child galleries (PictureRailGallery /
        // TeamLanyardRail) cached in VRAM without Chromium 3D perspective re-rasterization stutter.
        frame.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;

        // Round Hero (`index === 0`) once it starts detaching so its corners match `index > 0` cards
        // while keeping `0px` full-screen edge-to-edge at rest (`scrollY = 0`) for TigerTearReveal onboarding.
        if (slot.index === 0) {
          const heroCap = window.innerWidth < 640 ? 26 : 34;
          const heroR = Math.min(heroCap, smoothstep(0, 0.72, preLeave + lEase) * heroCap);
          frame.style.borderRadius = heroR > 0.25 ? `${heroR.toFixed(1)}px` : "";
        }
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
      const sc = scrollRef.current;

      let scrollMoving = false;
      if (sc.active && !reduced) {
        const diff = sc.target - sc.current;
        if (Math.abs(diff) < 0.25) {
          sc.current = sc.target;
          sc.active = false;
        } else {
          const alpha = 1 - Math.exp(-WHEEL_EASE_RATE * dt);
          sc.current += diff * alpha;
          scrollMoving = true;
        }
        sc.writing = true;
        sc.lastWrittenY = sc.current;
        window.scrollTo({ top: sc.current, behavior: "instant" });
        sc.writing = false;
      } else {
        sc.current = window.scrollY;
        sc.target = sc.current;
        sc.lastWrittenY = sc.current;
      }

      if (sc.gateStop !== null && sc.gateArrivedAt === 0 && Math.abs(sc.current - sc.gateStop) <= 8) {
        sc.gateArrivedAt = now;
      }

      // Use true sub-pixel `sc.current` while gliding so card transforms never step at 1px
      const scrollPos = sc.active ? sc.current : window.scrollY;
      const ordered = Array.from(slotsRef.current.values()).sort((a, b) => a.index - b.index);

      let springMoving = false;
      const subSteps = Math.max(1, Math.ceil(dt / 0.008));
      const hStep = dt / subSteps;

      const stepSpring = (
        map: Map<number, SpringState>,
        key: number,
        target: number,
      ) => {
        let st = map.get(key);
        if (!st) {
          st = { value: target, velocity: 0 };
          map.set(key, st);
        }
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

      for (let i = 0; i < ordered.length; i++) {
        const slot = ordered[i];
        const nextSlot = ordered[i + 1];

        let target = 1;
        if (slot.index > 0) {
          const span = Math.max(240, Math.min(slot.height || vh, vh) * (slot.isLast ? 0.92 : 1.0));
          const enteredPx = vh - (slot.flowTop - scrollPos);
          target = clamp01(enteredPx / span);
        }
        stepSpring(springsRef.current, slot.index, target);

        let dwellTarget = 0;
        if (nextSlot && slot.dwell > 0) {
          const nextEntryY = nextSlot.flowTop - vh;
          const dwellStartY = nextEntryY - slot.dwell;
          dwellTarget = clamp01((scrollPos - dwellStartY) / slot.dwell);
        }
        stepSpring(dwellSpringsRef.current, slot.index, dwellTarget);
      }

      const jump = jumpRef.current;
      if (jump && !reduced) {
        const rawT = clamp01((now - jump.startTime) / jump.duration);
        if (rawT < 1) {
          const t = 1 - Math.pow(1 - rawT, 3.2);
          const rem = 1 - t;
          const forward = jump.toIndex > jump.fromIndex;

          for (const slot of ordered) {
            const sticky = slot.stickyEl;
            const frame = slot.frameEl;
            if (!sticky || !frame) continue;

            if (forward) {
              if (slot.index > jump.fromIndex && slot.index < jump.toIndex) {
                sticky.style.visibility = "hidden";
                continue;
              }
              if (slot.index === jump.fromIndex) {
                sticky.style.visibility = "visible";
                const scale = 1 - 0.056 * t;
                const ty = -26 * t;
                frame.style.transformOrigin = "50% 45%";
                frame.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
                if (slot.scrimEl) slot.scrimEl.style.opacity = (0.38 * t).toFixed(3);
                if (slot.index === 0) {
                  const heroCap = window.innerWidth < 640 ? 26 : 34;
                  const heroR = Math.min(heroCap, t * 1.35 * heroCap);
                  frame.style.borderRadius = heroR > 0.25 ? `${heroR.toFixed(1)}px` : "";
                }
                continue;
              }
              if (slot.index === jump.toIndex) {
                sticky.style.visibility = "visible";
                const scale = 1 - 0.035 * rem;
                const ty = vh * rem;
                frame.style.transformOrigin = "50% 42%";
                frame.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
                if (slot.scrimEl) slot.scrimEl.style.opacity = "0";
                continue;
              }
              sticky.style.visibility = "";
            } else {
              if (slot.index > jump.toIndex) {
                sticky.style.visibility = "hidden";
                continue;
              }
              if (slot.index === jump.toIndex) {
                sticky.style.visibility = "visible";
                const scale = 1 - 0.055 * rem;
                const ty = -22 * rem;
                frame.style.transformOrigin = "50% 45%";
                frame.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
                if (slot.scrimEl) slot.scrimEl.style.opacity = (0.34 * rem).toFixed(3);
                if (slot.index === 0) {
                  const heroCap = window.innerWidth < 640 ? 26 : 34;
                  const heroR = Math.min(heroCap, rem * heroCap);
                  frame.style.borderRadius = heroR > 0.25 ? `${heroR.toFixed(1)}px` : "";
                }
                continue;
              }
              sticky.style.visibility = "";
            }
          }

          rafRef.current = requestAnimationFrame(stepLoop);
          return;
        }

        jumpRef.current = null;
        for (const slot of ordered) {
          if (slot.stickyEl) slot.stickyEl.style.visibility = "";
        }
      } else if (jump && reduced) {
        jumpRef.current = null;
        for (const slot of ordered) {
          if (slot.stickyEl) slot.stickyEl.style.visibility = "";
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
        dwellEl: null,
        isLast: false,
        height: 900,
        dwell: 0,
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
    dwellSpringsRef.current.delete(index);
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
    scrollRef.current.lastWrittenY = window.scrollY;

    const onWheel = (e: WheelEvent) => {
      const sc = scrollRef.current;
      // Clear any direct nav jump if the user starts manually wheeling
      if (jumpRef.current) {
        jumpRef.current = null;
        slotsRef.current.forEach((slot) => {
          if (slot.stickyEl) slot.stickyEl.style.visibility = "";
        });
      }
      // Yield cleanly whenever TigerTearReveal or horizontal galleries prevented default
      if (e.defaultPrevented || e.ctrlKey || reducedRef.current) {
        sc.active = false;
        sc.gateStop = null;
        sc.gateDir = 0;
        sc.gateArrivedAt = 0;
        return;
      }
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

      if (isInsideScrollableArea(e.target)) return;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      if (maxScroll <= 0) return;

      if (!sc.active) {
        sc.current = window.scrollY;
        sc.target = window.scrollY;
        sc.lastWrittenY = sc.current;
      }

      if (sc.target <= 0.5 && dy < 0 && window.scrollY <= 1) {
        sc.gateStop = null;
        sc.gateDir = 0;
        sc.gateArrivedAt = 0;
        return;
      }

      e.preventDefault();
      const now = performance.now();
      const dir: -1 | 1 = dy > 0 ? 1 : -1;

      if (sc.gateStop !== null) {
        if (dir !== sc.gateDir) {
          sc.gateStop = null;
          sc.gateDir = 0;
          sc.gateArrivedAt = 0;
        } else {
          const quietGap = now - sc.lastWheelAt;
          const arrivedAge = sc.gateArrivedAt > 0 ? now - sc.gateArrivedAt : -1;
          const settledEnough =
            sc.gateArrivedAt > 0 &&
            (arrivedAge >= GATE_HOLD_CONT_MS ||
              (arrivedAge >= GATE_HOLD_PAUSE_MS && quietGap >= GATE_PAUSE_GAP_MS));

          if (!settledEnough) {
            sc.lastWheelAt = now;
            sc.target = sc.gateStop;
            sc.active = true;
            scheduleTick();
            return;
          }
          sc.gateStop = null;
          sc.gateDir = 0;
          sc.gateArrivedAt = 0;
        }
      }

      let nextTarget = clamp(sc.target + dy, 0, maxScroll);
      const stops = stopsRef.current;

      if (dir > 0) {
        const nextStop = stops.find((s) => s > sc.current + 12);
        if (nextStop !== undefined && nextTarget > nextStop) {
          nextTarget = nextStop;
          sc.gateStop = nextStop;
          sc.gateDir = 1;
          sc.gateArrivedAt = Math.abs(sc.current - nextStop) <= 8 ? now : 0;
        }
      } else {
        let prevStop: number | undefined;
        for (let i = stops.length - 1; i >= 0; i--) {
          if (stops[i] < sc.current - 12) {
            prevStop = stops[i];
            break;
          }
        }
        if (prevStop !== undefined && nextTarget < prevStop) {
          nextTarget = prevStop;
          sc.gateStop = prevStop;
          sc.gateDir = -1;
          sc.gateArrivedAt = Math.abs(sc.current - prevStop) <= 8 ? now : 0;
        }
      }

      sc.lastWheelAt = now;
      sc.target = nextTarget;
      sc.active = true;
      scheduleTick();
    };

    const onExternalInteraction = () => {
      const sc = scrollRef.current;
      if (jumpRef.current) {
        jumpRef.current = null;
        slotsRef.current.forEach((slot) => {
          if (slot.stickyEl) slot.stickyEl.style.visibility = "";
        });
      }
      sc.gateStop = null;
      sc.gateDir = 0;
      sc.gateArrivedAt = 0;
      if (sc.active) {
        sc.active = false;
        sc.current = window.scrollY;
        sc.target = window.scrollY;
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as Element | null)?.closest?.('a[href^="#"], button');
      if (anchor) onExternalInteraction();
    };

    const onScroll = () => {
      const sc = scrollRef.current;
      // Ignore synthetic scroll events triggered by our own rAF `window.scrollTo`
      if (sc.writing) return;
      if (!sc.active) {
        sc.current = window.scrollY;
        sc.target = window.scrollY;
        sc.lastWrittenY = window.scrollY;
      } else if (Math.abs(window.scrollY - sc.lastWrittenY) > 120) {
        // Real external jump (e.g., scrollIntoView / Home / scrollbar drag)
        sc.active = false;
        sc.gateStop = null;
        sc.gateDir = 0;
        sc.gateArrivedAt = 0;
        sc.current = window.scrollY;
        sc.target = window.scrollY;
        sc.lastWrittenY = window.scrollY;
      }
      scheduleTick();
    };

    const onResize = () => {
      const vw = window.innerWidth || 1200;
      const vh = window.innerHeight || 900;
      const widthSame = Math.abs(vw - viewportWRef.current) < 2;
      const heightDiff = Math.abs(vh - viewportHRef.current);
      const activeTag = document.activeElement?.tagName;
      const editingInput = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";
      // Prevent mobile soft keyboard or small mobile URL-bar collapse from reflowing sticky slots mid-scroll/typing
      if (widthSame && ((editingInput && heightDiff > 0) || heightDiff < 95)) {
        return;
      }
      measureSlots();
      scheduleTick();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onExternalInteraction, { passive: true });
    window.addEventListener("touchstart", onExternalInteraction, { passive: true });
    window.addEventListener("mousedown", onAnchorClick, { passive: true });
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
      window.removeEventListener("keydown", onExternalInteraction);
      window.removeEventListener("touchstart", onExternalInteraction);
      window.removeEventListener("mousedown", onAnchorClick);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [measureSlots, scheduleTick]);

  const jumpToAnchor = React.useCallback(
    (anchorId: string) => {
      if (typeof window === "undefined") return;
      measureSlots();
      const ordered = Array.from(slotsRef.current.values()).sort((a, b) => a.index - b.index);
      const targetSlot = ordered.find((s) => s.anchorEl?.id === anchorId);
      if (!targetSlot) {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const vh = viewportHRef.current || window.innerHeight || 900;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const targetY = targetSlot.index === 0 ? 0 : Math.min(targetSlot.flowTop, maxScroll);
      const curY = window.scrollY;

      let fromIndex = jumpRef.current ? jumpRef.current.toIndex : 0;
      if (!jumpRef.current) {
        for (const s of ordered) {
          if (s.flowTop <= curY + vh * 0.42) fromIndex = s.index;
        }
      }

      const sc = scrollRef.current;
      sc.active = false;
      sc.gateStop = null;
      sc.gateDir = 0;
      sc.gateArrivedAt = 0;
      sc.writing = true;
      window.scrollTo({ top: targetY, behavior: "instant" });
      sc.current = targetY;
      sc.target = targetY;
      sc.lastWrittenY = targetY;
      sc.writing = false;

      // Snap underlying spring targets to settled landing state so handoff at jump end is seamless
      for (let i = 0; i < ordered.length; i++) {
        const slot = ordered[i];
        const nextSlot = ordered[i + 1];
        let target = 1;
        if (slot.index > 0) {
          const span = Math.max(240, Math.min(slot.height || vh, vh) * (slot.isLast ? 0.92 : 1.0));
          const enteredPx = vh - (slot.flowTop - targetY);
          target = clamp01(enteredPx / span);
        }
        springsRef.current.set(slot.index, { value: target, velocity: 0 });

        let dwellTarget = 0;
        if (nextSlot && slot.dwell > 0) {
          const nextEntryY = nextSlot.flowTop - vh;
          const dwellStartY = nextEntryY - slot.dwell;
          dwellTarget = clamp01((targetY - dwellStartY) / slot.dwell);
        }
        dwellSpringsRef.current.set(slot.index, { value: dwellTarget, velocity: 0 });
      }

      if (reducedRef.current || fromIndex === targetSlot.index) {
        jumpRef.current = null;
        for (const s of ordered) {
          if (s.stickyEl) s.stickyEl.style.visibility = "";
        }
        applyFrameStyles(ordered, reducedRef.current);
        return;
      }

      jumpRef.current = {
        fromIndex,
        toIndex: targetSlot.index,
        startTime: performance.now(),
        duration: 480,
      };
      scheduleTick();
    },
    [applyFrameStyles, measureSlots, scheduleTick],
  );

  const contextValue = React.useMemo<DeckContextValue>(
    () => ({
      registerSlot,
      unregisterSlot,
      requestMeasure: () => {
        measureSlots();
        scheduleTick();
      },
      jumpToAnchor,
    }),
    [measureSlots, scheduleTick, registerSlot, unregisterSlot, jumpToAnchor],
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
 * Uses static rounded shoulders (`index > 0`) + permanent GPU layer (`will-change-transform`)
 * so card stacks slide with zero mask reallocation or flicker.
 */
export function DeckSection({
  index,
  anchorId,
  isLast = false,
  dwellHeight,
  className,
  children,
}: {
  index: number;
  anchorId?: string;
  isLast?: boolean;
  dwellHeight?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const deck = React.useContext(DeckContext);
  const anchorRef = React.useRef<HTMLDivElement | null>(null);
  const stickyRef = React.useRef<HTMLDivElement | null>(null);
  const frameRef = React.useRef<HTMLDivElement | null>(null);
  const scrimRef = React.useRef<HTMLDivElement | null>(null);
  const dwellRef = React.useRef<HTMLDivElement | null>(null);

  const effectiveDwell = isLast
    ? undefined
    : dwellHeight ?? (index === 0 ? "clamp(160px, 22vh, 220px)" : "clamp(115px, 16vh, 170px)");

  React.useLayoutEffect(() => {
    if (!deck) return;
    deck.registerSlot(index, {
      anchorEl: anchorRef.current,
      stickyEl: stickyRef.current,
      frameEl: frameRef.current,
      scrimEl: scrimRef.current,
      dwellEl: dwellRef.current,
      isLast,
    });

    const node = stickyRef.current;
    const dwellNode = dwellRef.current;
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => deck.requestMeasure());
      if (node) observer.observe(node);
      if (dwellNode) observer.observe(dwellNode);
    }

    return () => {
      observer?.disconnect();
      deck.unregisterSlot(index);
    };
  }, [deck, index, isLast, effectiveDwell]);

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
        className={cn("sticky isolate w-full", className)}
        style={{ zIndex: (index + 1) * 10 }}
      >
        <div
          ref={frameRef}
          className={cn(
            "relative w-full overflow-clip [backface-visibility:hidden] md:will-change-transform md:[contain:layout_style_paint]",
            index > 0 &&
              "rounded-t-[26px] sm:rounded-t-[34px] shadow-[0_-10px_24px_rgba(20,6,8,0.26)] border-t border-[#722F37]/20",
          )}
        >
          {children}

          <div
            ref={scrimRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-[#1B0609]"
            style={{ opacity: 0 }}
          />
        </div>
      </div>
      {effectiveDwell && (
        <div
          ref={dwellRef}
          className="pointer-events-none w-full"
          style={{ height: effectiveDwell }}
          aria-hidden="true"
        />
      )}
    </>
  );
}
