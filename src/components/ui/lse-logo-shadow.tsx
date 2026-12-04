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

const TONE_CLASSES = {
  /** For #FAF5EA (Cream Light) sections */
  light: {
    primary: "text-[#D8C398]/30",
    secondary: "text-[#D8C398]/[0.22]",
  },
  /** For #EFDFBB (Dutch White) sections — wine tint stays clearly visible over warm cream */
  warm: {
    primary: "text-[#722F37]/[0.075]",
    secondary: "text-[#722F37]/[0.055]",
  },
  /** For #722F37 (Deep Wine) footer / surfaces */
  wine: {
    primary: "text-[#EFDFBB]/[0.08]",
    secondary: "text-[#EFDFBB]/[0.055]",
  },
} as const;

/**
 * Ambient monochrome corner watermarks of the official LSE emblem matching the lanyard cards.
 * Alternating `variant` diagonals gives each consecutive section a cohesive non-empty backdrop.
 */
export function LseSectionWatermark({
  tone = "light",
  variant = "tr-bl",
  className,
}: {
  tone?: keyof typeof TONE_CLASSES;
  variant?: "tr-bl" | "tl-br";
  className?: string;
}) {
  const palette = TONE_CLASSES[tone];
  const isTrBl = variant === "tr-bl";

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden select-none", className)}
      style={{
        maskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
      }}
    >
      <LseLogoShadow
        className={cn(
          "absolute w-[300px] sm:w-[420px]",
          isTrBl ? "-right-20 -top-16 -rotate-[12deg]" : "-left-20 -top-16 rotate-[12deg]",
          palette.primary
        )}
      />
      <LseLogoShadow
        className={cn(
          "absolute w-[240px] sm:w-[340px]",
          isTrBl ? "-left-24 -bottom-20 rotate-[16deg]" : "-right-24 -bottom-20 -rotate-[16deg]",
          palette.secondary
        )}
      />
    </div>
  );
}
