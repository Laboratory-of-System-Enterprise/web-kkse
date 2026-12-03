"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

export interface ChartBarPoint {
  label: string;
  value: number;
  hint?: string;
}

const TOOLTIP_SPRING = { stiffness: 360, damping: 30, mass: 0.45 };

function DashedGridLines() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: "16px 0 0 0",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        pointerEvents: "none",
      }}
    >
      {[0, 1, 2, 3].map((row) => (
        <div
          key={row}
          style={{
            width: "100%",
            borderTop: "1px dashed var(--color-border-subtle)",
            opacity: 0.95,
          }}
        />
      ))}
    </div>
  );
}

export function AdminProgressBar({ pct, color }: { pct: number; color: string }) {
  return (
    <div
      style={{
        height: 4,
        background: "var(--color-border-subtle)",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          height: "100%",
          background: color,
          borderRadius: 2,
        }}
      />
    </div>
  );
}

function useChartCursor(count: number) {
  const plotRef = useRef<HTMLDivElement>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [flipLeft, setFlipLeft] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, TOOLTIP_SPRING);
  const springY = useSpring(rawY, TOOLTIP_SPRING);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = plotRef.current?.getBoundingClientRect();
    if (!rect || count <= 0) return;

    const relX = Math.max(0, Math.min(rect.width - 1, e.clientX - rect.left));
    const relY = Math.max(12, Math.min(rect.height - 12, e.clientY - rect.top));
    const idx = Math.min(count - 1, Math.max(0, Math.floor((relX / rect.width) * count)));

    const nearRightEdge = relX > rect.width * 0.65;
    setFlipLeft(nearRightEdge);

    const targetX = nearRightEdge ? relX - 16 : relX + 16;
    const targetY = Math.max(8, Math.min(rect.height - 44, relY - 22));

    if (hoverIdx === null) {
      rawX.jump(targetX);
      rawY.jump(targetY);
    } else {
      rawX.set(targetX);
      rawY.set(targetY);
    }
    setHoverIdx(idx);
  };

  const handleMouseLeave = () => {
    setHoverIdx(null);
  };

  return {
    plotRef,
    hoverIdx,
    setHoverIdx,
    flipLeft,
    springX,
    springY,
    handleMouseMove,
    handleMouseLeave,
  };
}

export function AdminBarChartCard({
  title,
  data,
  unit = "Item",
}: {
  title: string;
  data: ChartBarPoint[];
  unit?: string;
}) {
  const maxVal = Math.max(1, ...data.map((d) => d.value));
  const {
    plotRef,
    hoverIdx,
    flipLeft,
    springX,
    springY,
    handleMouseMove,
    handleMouseLeave,
  } = useChartCursor(data.length);

  const hoveredItem = hoverIdx !== null ? data[hoverIdx] : null;

  return (
    <div className="admin-card" style={{ padding: "var(--space-5)", border: "none" }}>
      <h2
        style={{
          fontSize: "14px",
          fontWeight: 600,
          color: "var(--color-text-primary)",
          marginBottom: "var(--space-5)",
        }}
      >
        {title}
      </h2>

      <div
        ref={plotRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          height: 210,
          display: "flex",
          alignItems: "flex-end",
          paddingTop: 16,
          borderBottom: "1px solid var(--color-border-subtle)",
          position: "relative",
          cursor: "default",
        }}
      >
        <DashedGridLines />

        {data.map((d, i) => {
          const pct = Math.max(8, Math.round((d.value / maxVal) * 100));
          const isHover = hoverIdx === i;
          return (
            <div
              key={d.label}
              style={{
                flex: 1,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                alignItems: "center",
                position: "relative",
                padding: "0 6px",
              }}
            >
              {isHover && (
                <motion.div
                  layoutId="admin-bar-cursor-band"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(0, 0, 0, 0.035)",
                    pointerEvents: "none",
                  }}
                />
              )}

              <motion.div
                initial={{ scaleY: 0, opacity: 0.6 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.06 + i * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  position: "relative",
                  zIndex: 1,
                  width: "100%",
                  maxWidth: 48,
                  height: `${pct}%`,
                  transformOrigin: "bottom",
                  borderRadius: "6px 6px 0 0",
                  background: isHover ? "var(--color-primary-dark)" : "var(--color-primary)",
                  transition: "background-color 0.15s ease",
                }}
              />
            </div>
          );
        })}

        <AnimatePresence>
          {hoveredItem && (
            <motion.div
              key="bar-floating-tooltip"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                x: springX,
                y: springY,
                zIndex: 20,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  transform: flipLeft ? "translateX(-100%)" : "translateX(0)",
                  transition: "transform 0.16s ease-out",
                  background: "#fff",
                  borderRadius: 12,
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                  padding: "8px 16px",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ color: "var(--color-primary)" }}>
                  {hoveredItem.label} : {hoveredItem.value} {unit}
                </span>
                {hoveredItem.hint ? (
                  <span style={{ color: "var(--color-text-secondary)", fontWeight: 500 }}>
                    {" "}
                    · {hoveredItem.hint}
                  </span>
                ) : null}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div style={{ display: "flex", marginTop: 10 }}>
        {data.map((d, i) => (
          <div
            key={d.label}
            style={{
              flex: 1,
              textAlign: "center",
              fontSize: 12,
              fontWeight: 500,
              color: hoverIdx === i ? "var(--color-text-primary)" : "var(--color-text-tertiary)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              padding: "0 4px",
              transition: "color 0.15s ease",
            }}
          >
            {d.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminTrendTabCard({
  title,
  description,
  tabs,
}: {
  title: string;
  description: string;
  tabs: {
    key: string;
    label: string;
    total: number;
    series: ChartBarPoint[];
  }[];
}) {
  const [activeKey, setActiveKey] = useState(tabs[0]?.key ?? "");
  const activeTabIndex = Math.max(
    0,
    tabs.findIndex((t) => t.key === activeKey)
  );
  const current = tabs[activeTabIndex] ?? tabs[0];
  const series = current?.series ?? [];
  const maxVal = Math.max(1, ...series.map((s) => s.value));

  const {
    plotRef,
    hoverIdx,
    setHoverIdx,
    flipLeft,
    springX,
    springY,
    handleMouseMove,
    handleMouseLeave,
  } = useChartCursor(series.length);

  if (!current) return null;

  const barColor = activeTabIndex === 0 ? "var(--color-primary)" : "#0369A1";
  const barHoverColor = activeTabIndex === 0 ? "var(--color-primary-dark)" : "#075985";
  const hoveredPoint = hoverIdx !== null ? series[hoverIdx] : null;

  return (
    <div
      className="admin-card"
      style={{
        display: "flex",
        flexDirection: "column",
        padding: 0,
        border: "none",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        marginBottom: "var(--space-5)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          borderBottom: "1px solid var(--color-border-subtle)",
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "var(--space-5)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            minWidth: 200,
          }}
        >
          <h2 style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-primary)", margin: 0 }}>
            {title}
          </h2>
          <p style={{ fontSize: "12px", color: "var(--color-text-tertiary)", marginTop: 4, marginBottom: 0 }}>
            {description}
          </p>
        </div>

        <div style={{ display: "flex" }}>
          {tabs.map((tab) => {
            const isActive = tab.key === current.key;
            return (
              <button
                key={tab.key}
                type="button"
                className="no-anim"
                onClick={() => {
                  setActiveKey(tab.key);
                  setHoverIdx(null);
                }}
                style={{
                  minWidth: 140,
                  padding: "var(--space-4) var(--space-6)",
                  border: "none",
                  borderLeft: "1px solid var(--color-border-subtle)",
                  background: isActive ? "var(--color-bg)" : "transparent",
                  textAlign: "left",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  transition: "background 0.2s ease",
                }}
              >
                <span style={{ fontSize: "12px", color: "var(--color-text-tertiary)", marginBottom: 4 }}>
                  {tab.label}
                </span>
                <span
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "var(--color-text-primary)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {tab.total.toLocaleString()}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ padding: "var(--space-5)" }}>
        <div
          ref={plotRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            height: 220,
            display: "flex",
            alignItems: "flex-end",
            paddingTop: 16,
            borderBottom: "1px solid var(--color-border-subtle)",
            position: "relative",
            cursor: "default",
          }}
        >
          <DashedGridLines />

          {series.map((pt, i) => {
            const pct = Math.max(8, Math.round((pt.value / maxVal) * 100));
            const isHover = hoverIdx === i;
            return (
              <div
                key={`${current.key}-${pt.label}`}
                style={{
                  flex: 1,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  position: "relative",
                  padding: "0 5px",
                }}
              >
                {isHover && (
                  <motion.div
                    layoutId="admin-trend-cursor-band"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "var(--color-bg)",
                      pointerEvents: "none",
                    }}
                  />
                )}

                <motion.div
                  initial={{ scaleY: 0, opacity: 0.6 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{
                    duration: 0.78,
                    delay: i * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    maxWidth: 42,
                    height: `${pct}%`,
                    transformOrigin: "bottom",
                    borderRadius: "4px 4px 0 0",
                    background: isHover ? barHoverColor : barColor,
                    transition: "background-color 0.15s ease",
                  }}
                />
              </div>
            );
          })}

          <AnimatePresence>
            {hoveredPoint && (
              <motion.div
                key="trend-floating-tooltip"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.14, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  x: springX,
                  y: springY,
                  zIndex: 20,
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    transform: flipLeft ? "translateX(-100%)" : "translateX(0)",
                    transition: "transform 0.16s ease-out",
                    background: "#fff",
                    border: "1px solid var(--color-border-subtle)",
                    borderRadius: 8,
                    padding: "8px 12px",
                    fontSize: 12,
                    fontWeight: 600,
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    whiteSpace: "nowrap",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: barColor,
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontWeight: 500, color: "var(--color-text-secondary)" }}>
                    {hoveredPoint.label}:
                  </span>
                  <span style={{ fontWeight: 700, color: "var(--color-text-primary)" }}>
                    {hoveredPoint.value}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div style={{ display: "flex", marginTop: 10 }}>
          {series.map((pt, i) => (
            <div
              key={`${current.key}-lbl-${pt.label}`}
              style={{
                flex: 1,
                textAlign: "center",
                fontSize: 11,
                color: hoverIdx === i ? "var(--color-text-primary)" : "var(--color-text-tertiary)",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                padding: "0 4px",
                transition: "color 0.15s ease",
              }}
            >
              {pt.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
