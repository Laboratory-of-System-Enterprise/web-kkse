import { useId, useMemo } from "react";
import { deriveSeed } from "./utils";

/** Resolves a deterministic numeric seed stable across SSR and hydration. */
export function useResolvedSeed(seed?: number): number {
  const reactId = useId();
  return useMemo(() => {
    if (typeof seed === "number" && Number.isFinite(seed)) return seed;
    return deriveSeed(1337, reactId);
  }, [seed, reactId]);
}
