export type SketchFillStyle =
  | "hachure"
  | "solid"
  | "zigzag"
  | "cross-hatch"
  | "dots"
  | "dashed"
  | "zigzag-line";

export interface SketchProps {
  /** Roughness level applied to SVG hand-drawn strokes. */
  roughness?: number;
  /** Deterministic seed for repeatable stroke jitter. */
  seed?: number;
  /** Primary stroke/accent hex or CSS color. */
  sketchColor?: string;
  /** Curve bowing amount for hand-drawn line curvature. */
  bowing?: number;
  /** Fill style for multi-stroke rough shapes. */
  fillStyle?: SketchFillStyle;
  /** Base stroke width in CSS pixels. */
  strokeWidth?: number;
}
