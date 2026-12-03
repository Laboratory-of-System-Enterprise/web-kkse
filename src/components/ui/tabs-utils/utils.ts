import type { MutableRefObject, Ref } from "react";
import { cn as baseCn } from "@/lib/utils";

export const cn = baseCn;

export const doodleUiFontFamily = '"Coolvetica", "Nunito", "Plus Jakarta Sans", sans-serif';

export function doodleUiFontWeight(weight: number): number {
  return weight;
}

export function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (!ref) return;
  if (typeof ref === "function") {
    ref(value);
  } else {
    (ref as MutableRefObject<T | null>).current = value;
  }
}

/** Deterministic FNV-1a string hash combined with a numeric seed. */
export function deriveSeed(baseSeed: number, key?: string): number {
  let h = (baseSeed ^ 0x811c9dc5) >>> 0;
  if (key) {
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
  }
  return (h % 999983) + 1;
}
