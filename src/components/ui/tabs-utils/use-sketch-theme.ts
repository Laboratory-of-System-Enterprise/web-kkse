export interface SketchTheme {
  ink: string;
  accent: string;
}

/** Resolves theme ink and accent colors aligned with the LSE Deep Wine palette. */
export function useSketchTheme(overrideColor?: string): SketchTheme {
  if (overrideColor) {
    return {
      ink: "rgba(114, 47, 55, 0.62)",
      accent: overrideColor,
    };
  }
  return {
    ink: "rgba(114, 47, 55, 0.62)",
    accent: "#722F37",
  };
}
