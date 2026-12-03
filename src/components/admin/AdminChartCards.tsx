"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export interface ChartBarPoint {
  label: string;
  value: number;
  hint?: string;
}

function DashedGridLines({ dasharray = "4 4" }: { dasharray?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: "24px 0 8px 0",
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
            borderTop:
              dasharray === "3 3"
                ? "1px dashed var(--color-border-subtle)"
                : "1px dashed var(--color-border-subtle)",
            opacity: 0.9,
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
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{
          height: "100%",
          background: color,
          borderRadius: 2,
        }}
      />
    </div>
  );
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
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const maxVal = Math.max(1, ...data.map((d) => d.value));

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
        style={{
          height: 210,
          display: "flex",
          alignItems: "flex-end",
          gap: 12,
          paddingTop: 24,
          paddingBottom: 8,
          borderBottom: "1px solid var(--color-border-subtle)",
          position: "relative",
        }}
      >
        <DashedGridLines dasharray="4 4" />

        {data.map((d, i) => {
          const pct = Math.max(8, Math.round((d.value / maxVal) * 100));
          const isHover = hoverIdx === i;
          return (
            <div
              key={d.label}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              style={{
                flex: 1,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                alignItems: "center",
                position: "relative",
                cursor: "default",
              }}
            >
              {/* Subtle column hover cursor matching Recharts BarChart */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: "0 4px",
                  borderRadius: 8,
                  background: isHover ? "rgba(0, 0, 0, 0.03)" : "transparent",
                  transition: "background-color 0.18s ease",
                  pointerEvents: "none",
                }}
              />

              <AnimatePresence>
                {isHover && (
                  <motion.div
                    initial={{ opacity: 0, y: 4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.14, ease: "easeOut" }}
                    style={{
                      position: "absolute",
                      bottom: `calc(${pct}% + 10px)`,
                      background: "#fff",
                      border: "none",
                      borderRadius: 12,
                      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                      padding: "8px 14px",
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--color-text-primary)",
                      whiteSpace: "nowrap",
                      zIndex: 10,
                      pointerEvents: "none",
                    }}
                  >
                    <span style={{ color: "var(--color-primary)" }}>
                      {d.value} {unit}
                    </span>
                    {d.hint ? ` · ${d.hint}` : ""}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  position: "relative",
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
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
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
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const activeTabIndex = Math.max(
    0,
    tabs.findIndex((t) => t.key === activeKey)
  );
  const current = tabs[activeTabIndex] ?? tabs[0];
  const maxVal = Math.max(1, ...(current?.series.map((s) => s.value) ?? [1]));

  if (!current) return null;

  // Match Metro Institute TrendInteractiveChart: primary maroon for tab 0, teal/blue #0369A1 for tab 1
  const barColor = activeTabIndex === 0 ? "var(--color-primary)" : "#0369A1";
  const barHoverColor = activeTabIndex === 0 ? "var(--color-primary-dark)" : "#075985";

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
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            <div
              style={{
                height: 220,
                display: "flex",
                alignItems: "flex-end",
                gap: 10,
                paddingTop: 24,
                paddingBottom: 8,
                borderBottom: "1px solid var(--color-border-subtle)",
                position: "relative",
              }}
            >
              <DashedGridLines dasharray="3 3" />

              {current.series.map((pt, i) => {
                const pct = Math.max(8, Math.round((pt.value / maxVal) * 100));
                const isHover = hoverIdx === i;
                return (
                  <div
                    key={pt.label}
                    onMouseEnter={() => setHoverIdx(i)}
                    onMouseLeave={() => setHoverIdx(null)}
                    style={{
                      flex: 1,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      position: "relative",
                    }}
                  >
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        inset: "0 4px",
                        borderRadius: 6,
                        background: isHover ? "var(--color-bg)" : "transparent",
                        transition: "background-color 0.18s ease",
                        pointerEvents: "none",
                      }}
                    />

                    <AnimatePresence>
                      {isHover && (
                        <motion.div
                          initial={{ opacity: 0, y: 4, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.96 }}
                          transition={{ duration: 0.14, ease: "easeOut" }}
                          style={{
                            position: "absolute",
                            bottom: `calc(${pct}% + 10px)`,
                            background: "#fff",
                            border: "1px solid var(--color-border-subtle)",
                            borderRadius: 8,
                            padding: "8px 12px",
                            fontSize: 12,
                            fontWeight: 600,
                            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                            whiteSpace: "nowrap",
                            zIndex: 10,
                            pointerEvents: "none",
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
                            {pt.label}:
                          </span>
                          <span style={{ fontWeight: 700, color: "var(--color-text-primary)" }}>
                            {pt.value}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{
                        duration: 0.52,
                        delay: i * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        position: "relative",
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
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              {current.series.map((pt, i) => (
                <div
                  key={pt.label}
                  style={{
                    flex: 1,
                    textAlign: "center",
                    fontSize: 11,
                    color: hoverIdx === i ? "var(--color-text-primary)" : "var(--color-text-tertiary)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    transition: "color 0.15s ease",
                  }}
                >
                  {pt.label}
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
