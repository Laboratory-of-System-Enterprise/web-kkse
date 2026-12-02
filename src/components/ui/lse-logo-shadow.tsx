import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Renders the official LSE emblem silhouette as a monochrome shadow watermark
 * using a CSS alpha mask over `currentColor`.
 */
export function LseLogoShadow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none block select-none aspect-square", className)}
      style={{
        backgroundColor: "currentColor",
        WebkitMaskImage: 'url("/images/lse-logo.png")',
        maskImage: 'url("/images/lse-logo.png")',
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}
