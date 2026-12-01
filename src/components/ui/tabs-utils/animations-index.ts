import { useEffect, useState, type RefObject } from "react";
import { useIsomorphicLayoutEffect } from "./use-isomorphic-layout-effect";

export const DRAW_IN_MARK_MS = 240;

/** Resolves animation flag while respecting user `prefers-reduced-motion`. */
export function useAnimate(explicit?: boolean): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (reduced) return false;
  return explicit ?? true;
}

/**
 * Animates SVG paths inside `ref` using stroke-dashoffset whenever `seed` changes.
 */
export function useDrawIn(
  ref: RefObject<HTMLElement | null>,
  durationMs: number,
  shouldAnimate: boolean,
  seed: number,
): void {
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const paths = Array.from(el.querySelectorAll<SVGPathElement>("path"));
    if (paths.length === 0) return;

    if (!shouldAnimate || typeof paths[0].animate !== "function") {
      for (const path of paths) {
        path.style.strokeDasharray = "";
        path.style.strokeDashoffset = "";
      }
      return;
    }

    const animations: Animation[] = [];
    for (let i = 0; i < paths.length; i++) {
      const path = paths[i];
      const len = path.getTotalLength();
      if (!len) continue;
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
      const anim = path.animate(
        [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        {
          duration: durationMs,
          delay: i * 35,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        },
      );
      anim.onfinish = () => {
        path.style.strokeDasharray = "";
        path.style.strokeDashoffset = "";
      };
      animations.push(anim);
    }

    return () => {
      for (const anim of animations) anim.cancel();
    };
  }, [ref, durationMs, shouldAnimate, seed]);
}
