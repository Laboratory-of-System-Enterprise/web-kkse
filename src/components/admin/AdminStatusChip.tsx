import React from "react";

const STATUS_MAP: Record<string, { color: string; label: string }> = {
  PENDING: { color: "#D97706", label: "Menunggu" },
  REVIEWED: { color: "#018556", label: "Ditindaklanjuti" },
  ACTIVE: { color: "#018556", label: "Aktif" },
  ALUMNI: { color: "#722F37", label: "Alumni" },
  PUBLISHED: { color: "#018556", label: "Tayang" },
};

export default function AdminStatusChip({
  status,
  label,
}: {
  status?: string | null;
  label?: string;
}) {
  const key = (status ?? "").toUpperCase();
  const mapped = STATUS_MAP[key] ?? { color: "#6B7280", label: status || "Aktif" };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 8px",
        borderRadius: "4px",
        border: "1px solid #e5e7eb",
        background: "#ffffff",
        color: mapped.color,
        fontSize: "12px",
        fontWeight: 600,
        whiteSpace: "nowrap",
        lineHeight: 1.4,
      }}
    >
      {label ?? mapped.label}
    </span>
  );
}
