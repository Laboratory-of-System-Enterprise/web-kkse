"use client";

import React, { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminConfirmModal from "@/components/admin/AdminConfirmModal";
import AdminStatusChip from "@/components/admin/AdminStatusChip";
import { adminToast } from "@/components/admin/AdminToast";
import type { PersistedInquiry } from "@/lib/landing-store";
import { Check, Trash2, Mail } from "lucide-react";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<PersistedInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<PersistedInquiry | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PersistedInquiry | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch("/api/admin/inquiries")
      .then((r) => r.json())
      .then((res) => {
        if (Array.isArray(res.data)) setInquiries(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleStatus = async (item: PersistedInquiry) => {
    const nextStatus = item.status === "REVIEWED" ? "PENDING" : "REVIEWED";
    const res = await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, status: nextStatus }),
    });
    const data = await res.json();
    if (res.ok && Array.isArray(data.data)) {
      setInquiries(data.data);
      if (selected?.id === item.id) setSelected({ ...item, status: nextStatus });
      adminToast.success(
        nextStatus === "REVIEWED" ? "Pesan ditandai sudah ditindaklanjuti." : "Status pesan dikembalikan ke Menunggu."
      );
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const [res] = await Promise.all([
        fetch(`/api/admin/inquiries?id=${encodeURIComponent(deleteTarget.id)}`, {
          method: "DELETE",
        }),
        new Promise((r) => setTimeout(r, 420)),
      ]);
      const data = await res.json();
      if (res.ok && Array.isArray(data.data)) {
        setInquiries(data.data);
        if (selected?.id === deleteTarget.id) setSelected(null);
        adminToast.success(`Pesan dari "${deleteTarget.name}" berhasil dihapus.`);
      } else {
        adminToast.error(data.error || "Gagal menghapus pesan.");
      }
    } catch {
      adminToast.error("Gagal menghubungi server.");
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="admin-animate-fade">
      <AdminPageHeader
        title="Pesan Kemitraan"
        breadcrumbs={[{ label: "Dashboard", href: "/admin/dashboard" }, { label: "Pesan Kemitraan" }]}
        description="Daftar pengajuan kerja sama dan pesan yang dikirim melalui formulir landing page."
      />

      <div className="admin-card" style={{ overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: 24 }}>
            <div className="admin-skeleton" style={{ height: 220, borderRadius: 10 }} />
          </div>
        ) : inquiries.length === 0 ? (
          <div style={{ padding: "56px 24px", textAlign: "center", color: "var(--color-text-tertiary)" }}>
            <Mail size={28} style={{ margin: "0 auto 10px", opacity: 0.45 }} />
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text-secondary)" }}>
              Belum ada pesan kemitraan masuk
            </div>
            <p style={{ fontSize: 12.5, marginTop: 4 }}>
              Setiap pesan dari formulir kontak di landing page akan langsung muncul di sini.
            </p>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
              <thead>
                <tr
                  style={{
                    background: "#fafafa",
                    borderBottom: "1px solid var(--color-border)",
                    color: "var(--color-text-tertiary)",
                  }}
                >
                  {["Pengirim", "Subjek", "Pesan", "Status", "Tanggal", "Aksi"].map((h) => (
                    <th key={h} style={{ padding: "12px 18px", textAlign: "left", fontSize: 12, fontWeight: 600 }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {inquiries.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelected(item)}
                    style={{
                      borderBottom: "1px solid var(--color-border-subtle)",
                      cursor: "pointer",
                      background: selected?.id === item.id ? "var(--color-primary-xlight)" : "transparent",
                    }}
                  >
                    <td style={{ padding: "12px 18px" }}>
                      <div style={{ fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: 11.5, color: "var(--color-text-tertiary)" }}>{item.email}</div>
                    </td>
                    <td style={{ padding: "12px 18px", fontWeight: 500 }}>{item.subject}</td>
                    <td style={{ padding: "12px 18px", maxWidth: 260 }}>
                      <div
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          color: "var(--color-text-secondary)",
                        }}
                      >
                        {item.message}
                      </div>
                    </td>
                    <td style={{ padding: "12px 18px" }}>
                      <AdminStatusChip status={item.status ?? "PENDING"} />
                    </td>
                    <td style={{ padding: "12px 18px", fontSize: 12, color: "var(--color-text-secondary)" }}>
                      {new Date(item.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td
                      style={{ padding: "12px 18px" }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          type="button"
                          onClick={() => toggleStatus(item)}
                          title={item.status === "REVIEWED" ? "Tandai Menunggu" : "Tandai Ditindaklanjuti"}
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: 7,
                            border: "1px solid var(--color-border)",
                            background: "#fff",
                            color: item.status === "REVIEWED" ? "#018556" : "var(--color-text-secondary)",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          <Check size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          title="Hapus"
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: 7,
                            border: "1px solid #FECACA",
                            background: "#FEF2F2",
                            color: "#EF4444",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div
          className="admin-card"
          style={{ marginTop: 20, padding: 20, display: "flex", flexDirection: "column", gap: 10 }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{selected.subject}</h3>
              <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "2px 0 0" }}>
                Dari {selected.name} ({selected.email})
              </p>
            </div>
            <AdminStatusChip status={selected.status ?? "PENDING"} />
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: "6px 0 0", color: "var(--color-text-primary)" }}>
            {selected.message}
          </p>
        </div>
      )}
      {/* Confirm Delete Modal */}
      <AdminConfirmModal
        isOpen={!!deleteTarget}
        title="Hapus Pesan Kemitraan"
        description={`Apakah Anda yakin ingin menghapus pesan dari "${deleteTarget?.name ?? ""}" mengenai "${deleteTarget?.subject ?? ""}" secara permanen?`}
        confirmLabel="Hapus Pesan"
        isDangerous={true}
        isLoading={deleting}
        onConfirm={confirmDelete}
        onClose={() => {
          if (!deleting) setDeleteTarget(null);
        }}
      />
    </div>
  );
}
