"use client";

import React, { useState } from "react";

export interface ChartBarPoint {
  label: string;
  value: number;
  hint?: string;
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
              {isHover && (
                <div
                  style={{
                    position: "absolute",
                    bottom: `calc(${pct}% + 8px)`,
                    background: "#fff",
                    border: "1px solid var(--color-border)",
                    borderRadius: 10,
                    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                    padding: "6px 10px",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--color-text-primary)",
                    whiteSpace: "nowrap",
                    zIndex: 10,
                  }}
                >
                  <span style={{ color: "var(--color-primary)" }}>
                    {d.value} {unit}
                  </span>
                  {d.hint ? ` · ${d.hint}` : ""}
                </div>
              )}
              <div
                style={{
                  width: "100%",
                  maxWidth: 44,
                  height: `${pct}%`,
                  borderRadius: "6px 6px 0 0",
                  background: isHover ? "var(--color-primary-dark)" : "var(--color-primary)",
                  transition: "height 0.35s ease, background 0.15s ease",
                }}
              />
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
        {data.map((d) => (
          <div
            key={d.label}
            style={{
              flex: 1,
              textAlign: "center",
              fontSize: 11.5,
              fontWeight: 500,
              color: "var(--color-text-tertiary)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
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
  const current = tabs.find((t) => t.key === activeKey) ?? tabs[0];
  const maxVal = Math.max(1, ...(current?.series.map((s) => s.value) ?? [1]));

  if (!current) return null;

  return (
    <div
      className="admin-card"
      style={{
        display: "flex",
        flexDirection: "column",
        padding: 0,
        border: "none",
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
            minWidth: 220,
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
                onClick={() => setActiveKey(tab.key)}
                style={{
                  minWidth: 145,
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
                    color: isActive ? "var(--color-primary)" : "var(--color-text-primary)",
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
          style={{
            height: 200,
            display: "flex",
            alignItems: "flex-end",
            gap: 10,
            paddingTop: 20,
            borderBottom: "1px solid var(--color-border-subtle)",
          }}
        >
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
                {isHover && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: `calc(${pct}% + 8px)`,
                      background: "#fff",
                      border: "1px solid var(--color-border)",
                      borderRadius: 8,
                      padding: "6px 10px",
                      fontSize: 12,
                      fontWeight: 600,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                      whiteSpace: "nowrap",
                      zIndex: 10,
                    }}
                  >
                    {pt.label}: <span style={{ color: "var(--color-primary)" }}>{pt.value}</span>
                  </div>
                )}
                <div
                  style={{
                    width: "100%",
                    maxWidth: 38,
                    height: `${pct}%`,
                    borderRadius: "6px 6px 0 0",
                    background: isHover ? "var(--color-primary-dark)" : "var(--color-primary)",
                    transition: "height 0.3s ease",
                  }}
                />
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          {current.series.map((pt) => (
            <div
              key={pt.label}
              style={{
                flex: 1,
                textAlign: "center",
                fontSize: 11,
                color: "var(--color-text-tertiary)",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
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
