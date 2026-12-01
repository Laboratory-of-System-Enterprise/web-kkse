"use client";

import * as React from "react";
import { useBaseRoughness } from "@/components/ui/tabs-utils/use-sketch-defaults";
import {
  DRAW_IN_MARK_MS,
  useAnimate,
  useDrawIn,
} from "@/components/ui/tabs-utils/animations-index";
import { useIsomorphicLayoutEffect } from "@/components/ui/tabs-utils/use-isomorphic-layout-effect";
import { useResolvedSeed } from "@/components/ui/tabs-utils/use-resolved-seed";
import { useSketchTheme } from "@/components/ui/tabs-utils/use-sketch-theme";
import { RoughSvg } from "@/components/ui/tabs-utils/rough-svg";
import type { SketchProps } from "@/components/ui/tabs-utils/types";
import {
  assignRef,
  cn,
  deriveSeed,
  doodleUiFontFamily,
  doodleUiFontWeight,
} from "@/components/ui/tabs-utils/utils";

interface TabsSketchContextValue extends SketchProps {
  baseId: string;
  resolvedSeed: number;
  ink: string;
  accent: string;
  current: string | undefined;
  onSelect: (next: string) => void;
  shouldAnimate: boolean;
}

const TabsSketchContext = React.createContext<TabsSketchContextValue | null>(null);

function useTabsSketch(): TabsSketchContextValue {
  const ctx = React.useContext(TabsSketchContext);
  if (!ctx) {
    throw new Error("Tab parts must be used inside <Tabs>.");
  }
  return ctx;
}

export interface TabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">,
    SketchProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Play sketch draw-in animations (respects `prefers-reduced-motion`). */
  animate?: boolean;
}

/**
 * Accessible tabs with hand-drawn sketchy animated underline.
 */
export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  {
    className,
    style,
    children,
    value,
    defaultValue,
    onValueChange,
    roughness,
    seed,
    sketchColor,
    bowing,
    fillStyle,
    strokeWidth,
    animate,
    ...rest
  },
  ref,
) {
  const baseId = React.useId();
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const current = value ?? uncontrolled;
  const resolvedSeed = useResolvedSeed(seed);
  const theme = useSketchTheme(sketchColor);
  const ink = theme.ink;
  const accent = sketchColor ?? theme.accent;
  const shouldAnimate = useAnimate(animate);

  const onSelect = React.useCallback(
    (next: string) => {
      if (value === undefined) setUncontrolled(next);
      onValueChange?.(next);
    },
    [value, onValueChange],
  );

  return (
    <TabsSketchContext.Provider
      value={{
        baseId,
        roughness,
        seed: resolvedSeed,
        sketchColor,
        bowing,
        fillStyle,
        strokeWidth,
        resolvedSeed,
        ink,
        accent,
        current,
        onSelect,
        shouldAnimate,
      }}
    >
      <div ref={ref} className={cn(className)} style={style} {...rest}>
        {children}
      </div>
    </TabsSketchContext.Provider>
  );
});

export interface TabListProps extends React.HTMLAttributes<HTMLDivElement> {}

interface UnderlineBox {
  left: number;
  top: number;
  width: number;
}

function TabUnderline({
  box,
  seed,
  sketch,
}: {
  box: UnderlineBox;
  seed: number;
  sketch: TabsSketchContextValue;
}) {
  const baseRoughness = useBaseRoughness();
  const ref = React.useRef<HTMLSpanElement>(null);
  useDrawIn(ref, DRAW_IN_MARK_MS, sketch.shouldAnimate, seed);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      style={{
        position: "absolute",
        left: box.left,
        top: box.top,
        width: box.width,
        height: 10,
        pointerEvents: "none",
        transition: sketch.shouldAnimate
          ? "left 220ms ease, width 220ms ease, top 220ms ease"
          : undefined,
      }}
    >
      <RoughSvg
        shape="line"
        roughness={(sketch.roughness ?? baseRoughness) + 0.35}
        seed={seed}
        sketchColor={sketch.accent}
        bowing={sketch.bowing ?? 1.8}
        strokeWidth={(sketch.strokeWidth ?? 1.75) + 0.4}
        inset={2}
      />
    </span>
  );
}

export const TabList = React.forwardRef<HTMLDivElement, TabListProps>(
  function TabList({ className, style, children, onKeyDown, ...rest }, ref) {
    const sketch = useTabsSketch();
    const listRef = React.useRef<HTMLDivElement | null>(null);
    const [underline, setUnderline] = React.useState<UnderlineBox | null>(null);

    useIsomorphicLayoutEffect(() => {
      const list = listRef.current;
      if (!list) return;

      const measure = () => {
        const active = list.querySelector<HTMLElement>('[data-state="active"]');
        if (!active) {
          setUnderline(null);
          return;
        }
        setUnderline({
          left: active.offsetLeft + 8,
          top: active.offsetTop + active.offsetHeight - 10,
          width: Math.max(12, active.offsetWidth - 16),
        });
      };

      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(list);

      let cancelled = false;
      document.fonts?.ready.then(() => {
        if (!cancelled) measure();
      });

      return () => {
        cancelled = true;
        observer.disconnect();
      };
    }, [sketch.current, children]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) return;
      const list = listRef.current;
      if (!list) return;

      const tabs = Array.from(
        list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'),
      );
      if (tabs.length === 0) return;

      const idx = tabs.findIndex((t) => t === document.activeElement);
      if (idx === -1) return;

      let nextIdx: number | null = null;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        const target = tabs[nextIdx];
        target.focus();
        target.click();
      }
    };

    return (
      <div
        ref={(node) => {
          listRef.current = node;
          assignRef(ref, node);
        }}
        role="tablist"
        onKeyDown={handleKeyDown}
        className={cn(className)}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 4,
          position: "relative",
          ...style,
        }}
        {...rest}
      >
        {children}
        {underline && sketch.current ? (
          <TabUnderline
            box={underline}
            seed={deriveSeed(sketch.resolvedSeed, sketch.current)}
            sketch={sketch}
          />
        ) : null}
      </div>
    );
  },
);

export interface TabProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  children?: React.ReactNode;
}

export const Tab = React.forwardRef<HTMLButtonElement, TabProps>(function Tab(
  { className, style, children, value, onClick, ...rest },
  ref,
) {
  const sketch = useTabsSketch();
  const active = sketch.current === value;

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={`${sketch.baseId}-tab-${value}`}
      aria-selected={active}
      aria-controls={`${sketch.baseId}-panel-${value}`}
      data-state={active ? "active" : "inactive"}
      tabIndex={active ? 0 : -1}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) {
          sketch.onSelect(value);
        }
      }}
      className={cn(
        "rounded-md transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#722F37]/40",
        className,
      )}
      style={{
        position: "relative",
        border: "none",
        background: "transparent",
        cursor: "pointer",
        padding: "8px 14px 12px",
        fontFamily: doodleUiFontFamily,
        fontSize: 15,
        fontWeight: active ? doodleUiFontWeight(650) : doodleUiFontWeight(400),
        color: active ? sketch.accent : sketch.ink,
        outline: "none",
        ...style,
      }}
      {...rest}
    >
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </button>
  );
});

export interface TabPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabPanel = React.forwardRef<HTMLDivElement, TabPanelProps>(
  function TabPanel({ className, style, children, value, ...rest }, ref) {
    const sketch = useTabsSketch();
    const active = sketch.current === value;
    if (!active) return null;

    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${sketch.baseId}-panel-${value}`}
        aria-labelledby={`${sketch.baseId}-tab-${value}`}
        data-state="active"
        tabIndex={0}
        className={cn(className)}
        style={{
          paddingTop: 14,
          fontFamily: doodleUiFontFamily,
          color: sketch.ink,
          fontSize: 15,
          lineHeight: 1.5,
          outline: "none",
          ...style,
        }}
        {...rest}
      >
        {children}
      </div>
    );
  },
);

export default Tabs;
