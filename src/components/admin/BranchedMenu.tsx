"use client";

import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import "./branched-menu.css";

export interface BranchedMenuChild {
  value: string;
  label: string;
  icon?: LucideIcon;
}

export interface BranchedMenuItem {
  value?: string;
  label: string;
  icon?: LucideIcon;
  children?: BranchedMenuChild[];
}

const PAD = 6;
const MARK = 16;

export default function BranchedMenu({
  items,
  defaultOpen = [1, 2],
  defaultActive = "",
  onSelect,
  width = 232,
  rowHeight = 36,
  indent = 32,
  trunk = 12,
  radius = 8,
  lineWidth = 1.5,
  fontSize = 14,
}: {
  items: BranchedMenuItem[];
  defaultOpen?: number[];
  defaultActive?: string;
  onSelect?: (value: string) => void;
  width?: number;
  rowHeight?: number;
  indent?: number;
  trunk?: number;
  radius?: number;
  lineWidth?: number;
  fontSize?: number;
}) {
  const [open, setOpen] = useState<Set<number>>(() => new Set(defaultOpen));
  const [active, setActive] = useState(defaultActive);
  const [hoveredValue, setHoveredValue] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const heads = useRef<(HTMLButtonElement | null)[]>([]);
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (defaultActive) setActive(defaultActive);
  }, [defaultActive]);

  const activeSection = items.findIndex(
    (it) =>
      it.children?.some((kid) => active.startsWith(kid.value)) ||
      (it.value && active.startsWith(it.value))
  );
  const markerShown =
    activeSection >= 0 && (items[activeSection]?.children ? open.has(activeSection) : true);

  useLayoutEffect(() => {
    const place = (glide: boolean) => {
      const m = markerRef.current;
      const el = heads.current[activeSection];
      if (!m) return;
      const on = Boolean(markerShown && el);
      if (!glide) m.style.transition = "none";
      if (on && el) m.style.top = `${el.offsetTop + (el.offsetHeight - MARK) / 2}px`;
      m.toggleAttribute("data-on", on);
      if (!glide) {
        void m.offsetHeight;
        m.style.transition = "";
      }
    };
    place(true);
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      place(false);
    });
    if (navRef.current) ro.observe(navRef.current);
    return () => ro.disconnect();
  }, [activeSection, markerShown, items.length]);

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const r = Math.min(radius, rowHeight / 2 - 2);
  const endX = indent - 8;
  const rowY = (k: number) => PAD + k * rowHeight + rowHeight / 2;
  const branch = (k: number) =>
    `M ${trunk} ${rowY(k) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(k)} H ${endX}`;
  const reach = (k: number) =>
    `M ${trunk} 0 V ${rowY(k) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(k)} H ${endX}`;
  const length = (k: number) => rowY(k) - r + (Math.PI * r) / 2 + (endX - trunk - r);

  return (
    <nav
      ref={navRef}
      className="branched-menu"
      style={
        {
          "--bm-w": `${width}px`,
          "--bm-ink": "var(--color-text-primary)",
          "--bm-accent": "var(--color-primary)",
          "--bm-line": "var(--color-border)",
          "--bm-font": `${fontSize}px`,
          "--bm-row": `${rowHeight}px`,
          "--bm-indent": `${indent}px`,
          "--bm-line-w": lineWidth,
        } as React.CSSProperties
      }
    >
      <span ref={markerRef} className="branched-menu__marker" aria-hidden="true" />
      {items.map((item, i) => {
        const kids = item.children;
        const isOpen = kids ? open.has(i) : false;
        const leafValue = item.value ?? item.label;
        const leafActive = !kids && active.startsWith(leafValue);
        const isSectionActive = kids
          ? kids.some((k) => active.startsWith(k.value))
          : leafActive;
        const bodyH = kids ? PAD * 2 + kids.length * rowHeight : 0;

        if (!kids) {
          const Icon = item.icon;
          const isHovered = hoveredValue === leafValue;
          return (
            <div key={leafValue} className="branched-menu__section" style={{ marginBottom: 8 }}>
              <button
                ref={(el) => {
                  heads.current[i] = el;
                }}
                type="button"
                className="branched-menu__item"
                style={{ position: "relative", paddingLeft: 0, height: rowHeight }}
                aria-current={leafActive ? "true" : undefined}
                data-active={leafActive ? "" : undefined}
                onClick={() => {
                  setActive(leafValue);
                  onSelect?.(leafValue);
                }}
                onMouseEnter={() => setHoveredValue(leafValue)}
                onMouseLeave={() => setHoveredValue(null)}
              >
                {isHovered && !leafActive && (
                  <motion.div
                    layoutId="lse-bm-hover-pill"
                    style={{
                      position: "absolute",
                      inset: "2px 6px 2px -8px",
                      background: "rgba(128, 128, 128, 0.1)",
                      borderRadius: "var(--radius-md)",
                      zIndex: 0,
                    }}
                    transition={{ type: "spring", bounce: 0, duration: 0.2 }}
                  />
                )}
                {leafActive && (
                  <motion.div
                    layoutId="lse-bm-active-pill"
                    style={{
                      position: "absolute",
                      inset: "2px 6px 2px -8px",
                      background: "var(--bm-accent)",
                      borderRadius: "var(--radius-md)",
                      zIndex: 0,
                    }}
                    transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                  />
                )}
                <div style={{ display: "flex", alignItems: "center", gap: 8, position: "relative", zIndex: 1 }}>
                  {Icon && (
                    <span className="branched-menu__icon" aria-hidden="true">
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                  )}
                  <span className="branched-menu__label" style={{ fontWeight: 500 }}>
                    {item.label}
                  </span>
                </div>
              </button>
            </div>
          );
        }

        return (
          <div key={item.label} className="branched-menu__section" data-open={isOpen ? "" : undefined}>
            <button
              ref={(el) => {
                heads.current[i] = el;
              }}
              type="button"
              className="branched-menu__head"
              aria-expanded={isOpen}
              data-active={isSectionActive ? "" : undefined}
              onClick={() => toggle(i)}
            >
              {item.label}
            </button>
            <div className="branched-menu__body">
              <div className="branched-menu__fold">
                <div className="branched-menu__tree" style={{ height: bodyH }}>
                  <svg className="branched-menu__lines" width={indent} height={bodyH} aria-hidden="true">
                    <path className="branched-menu__base" d={`M ${trunk} 0 V ${rowY(kids.length - 1) - r}`} />
                    {kids.map((kid, k) => (
                      <path key={kid.value} className="branched-menu__base" d={branch(k)} />
                    ))}
                    {kids.map((kid, k) => {
                      const kidActive = active.startsWith(kid.value);
                      return (
                        <path
                          key={kid.value}
                          className="branched-menu__reach"
                          d={reach(k)}
                          style={{
                            strokeDasharray: length(k),
                            strokeDashoffset: kidActive ? 0 : length(k),
                          }}
                        />
                      );
                    })}
                  </svg>
                  {kids.map((kid) => {
                    const isActive = active.startsWith(kid.value);
                    const isHovered = hoveredValue === kid.value;
                    const KidIcon = kid.icon;
                    return (
                      <button
                        key={kid.value}
                        type="button"
                        className="branched-menu__item"
                        style={{ position: "relative" }}
                        aria-current={isActive ? "true" : undefined}
                        data-active={isActive ? "" : undefined}
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => {
                          setActive(kid.value);
                          onSelect?.(kid.value);
                        }}
                        onMouseEnter={() => setHoveredValue(kid.value)}
                        onMouseLeave={() => setHoveredValue(null)}
                      >
                        {isHovered && !isActive && (
                          <motion.div
                            layoutId="lse-bm-hover-pill"
                            style={{
                              position: "absolute",
                              inset: "2px 6px 2px calc(var(--bm-indent) - 4px)",
                              background: "rgba(128, 128, 128, 0.1)",
                              borderRadius: "var(--radius-md)",
                              zIndex: 0,
                            }}
                            transition={{ type: "spring", bounce: 0, duration: 0.2 }}
                          />
                        )}
                        {isActive && (
                          <motion.div
                            layoutId="lse-bm-active-pill"
                            style={{
                              position: "absolute",
                              inset: "2px 6px 2px calc(var(--bm-indent) - 4px)",
                              background: "var(--bm-accent)",
                              borderRadius: "var(--radius-md)",
                              zIndex: 0,
                            }}
                            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                          />
                        )}
                        <div style={{ display: "flex", alignItems: "center", gap: 8, position: "relative", zIndex: 1 }}>
                          {KidIcon && (
                            <span className="branched-menu__icon" aria-hidden="true">
                              <KidIcon size={16} strokeWidth={1.8} />
                            </span>
                          )}
                          <span className="branched-menu__label">{kid.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
