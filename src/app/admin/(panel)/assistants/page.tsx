"use client";

import React, { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminStatusChip from "@/components/admin/AdminStatusChip";
import ImageField from "@/components/admin/ImageField";
import type { LandingConfig } from "@/lib/landing-config";
import type { LanyardMember } from "@/components/ui/team-lanyard-rail";
import { Plus, Search, Pencil, Trash2, X, CheckCircle2 } from "lucide-react";

const DEFAULT_PORTRAIT =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&h=960&q=85";

export default function AdminAssistantsPage() {
  const [config, setConfig] = useState<LandingConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<"active" | "alumni">("active");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<{ index: number | null; member: LanyardMember } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/landing")
      .then((r) => r.json())
      .then((res) => {
        if (res.data) setConfig(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const list: LanyardMember[] = config
    ? tab === "active"
      ? config.team.activeMembers
      : config.team.alumniMembers
    : [];

  const filtered = list.filter((m) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      (m.team ?? "").toLowerCase().includes(q)
    );
  });

  const persistTeam = async (nextActive: LanyardMember[], nextAlumni: LanyardMember[], message: string) => {
    if (!config) return;
    setSaving(true);
    try {
      const nextTeam = {
        ...config.team,
        activeMembers: nextActive,
        alumniMembers: nextAlumni,
      };
      const res = await fetch("/api/admin/landing", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ team: nextTeam }),
      });
      const data = await res.json();
      if (res.ok && data.data) {
        setConfig(data.data);
        setToast(message);
        setTimeout(() => setToast(null), 3500);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config || !editing) return;
    const { index, member } = editing;
    const targetList = tab === "active" ? [...config.team.activeMembers] : [...config.team.alumniMembers];
    if (index === null) {
      targetList.unshift(member);
    } else {
      targetList[index] = member;
    }

    await persistTeam(
      tab === "active" ? targetList : config.team.activeMembers,
      tab === "alumni" ? targetList : config.team.alumniMembers,
      index === null ? "Anggota baru ditambahkan ke landing page." : "Data anggota diperbarui."
    );
    setEditing(null);
  };

  const handleDelete = async (idx: number) => {
    if (!config) return;
    const targetList = tab === "active" ? [...config.team.activeMembers] : [...config.team.alumniMembers];
    targetList.splice(idx, 1);
    await persistTeam(
      tab === "active" ? targetList : config.team.activeMembers,
      tab === "alumni" ? targetList : config.team.alumniMembers,
      "Anggota dihapus dari daftar."
    );
  };

  return (
    <div className="admin-animate-fade">
      <AdminPageHeader
        title="Tim Asisten & Alumni"
        breadcrumbs={[{ label: "Dashboard", href: "/admin/dashboard" }, { label: "Tim Asisten & Alumni" }]}
        description="Tambah, ubah foto, jabatan, atau hapus anggota yang tampil di rel lanyard landing page."
        action={
          <button
            type="button"
            onClick={() =>
              setEditing({
                index: null,
                member: {
                  id: `member-${Date.now()}`,
                  name: "",
                  role: tab === "active" ? "Asisten Praktikum ERP" : "Alumni LSE",
                  team: tab === "active" ? `LSE-ASST-${String(list.length + 1).padStart(2, "0")} · 2025` : "Alumni 2024",
                  image: DEFAULT_PORTRAIT,
                  bio: "",
                  tags: [tab === "active" ? "Korps Asisten" : "Alumni LSE"],
                  tone: 1,
                  drop: 6,
                },
              })
            }
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "9px 18px",
              borderRadius: 10,
              background: "var(--color-primary)",
              color: "#fff",
              border: "none",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <Plus size={15} />
            <span>Tambah {tab === "active" ? "Asisten" : "Alumni"}</span>
          </button>
        }
      />

      {toast && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 16px",
            borderRadius: 10,
            background: "#ECFDF5",
            border: "1px solid #A7F3D0",
            color: "#065F46",
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 16,
          }}
        >
          <CheckCircle2 size={16} />
          <span>{toast}</span>
        </div>
      )}

      {/* Filter & Search Card */}
      <div
        className="admin-card"
        style={{
          padding: 16,
          marginBottom: 20,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          {(["active", "alumni"] as const).map((key) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  border: "1px solid",
                  borderColor: active ? "var(--color-primary)" : "var(--color-border)",
                  background: active ? "var(--color-primary-light)" : "#fff",
                  color: active ? "var(--color-primary)" : "var(--color-text-secondary)",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {key === "active"
                  ? `Asisten Aktif (${config?.team.activeMembers.length ?? 0})`
                  : `Alumni Hall of Fame (${config?.team.alumniMembers.length ?? 0})`}
              </button>
            );
          })}
        </div>

        <div style={{ position: "relative", minWidth: 250, flex: "0 1 320px" }}>
          <Search
            size={15}
            style={{
              position: "absolute",
              left: 12,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--color-text-tertiary)",
            }}
          />
          <input
            type="text"
            className="admin-form-input"
            placeholder="Cari nama, peran, atau kode..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: "100%", paddingLeft: 36 }}
          />
        </div>
      </div>

      {/* Table Card */}
      <div className="admin-card" style={{ overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: 24 }}>
            <div className="admin-skeleton" style={{ height: 260, borderRadius: 10 }} />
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
                  {["Anggota", "Jabatan / Peran", "Kode / Angkatan", "Status", "Aksi"].map((h) => (
                    <th
                      key={h}
                      style={{ padding: "12px 18px", textAlign: "left", fontSize: 12, fontWeight: 600 }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => {
                  const realIdx = list.findIndex((item) => item.id === m.id);
                  return (
                    <tr
                      key={m.id}
                      style={{ borderBottom: "1px solid var(--color-border-subtle)" }}
                    >
                      <td style={{ padding: "12px 18px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <img
                            src={m.image}
                            alt={m.name}
                            style={{
                              width: 38,
                              height: 38,
                              borderRadius: 10,
                              objectFit: "cover",
                              flexShrink: 0,
                              border: "1px solid var(--color-border)",
                            }}
                          />
                          <div>
                            <div style={{ fontWeight: 600, color: "var(--color-text-primary)" }}>
                              {m.name}
                            </div>
                            <div
                              style={{
                                fontSize: 11.5,
                                color: "var(--color-text-tertiary)",
                                maxWidth: 260,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {m.bio}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "12px 18px", fontWeight: 500 }}>{m.role}</td>
                      <td
                        style={{
                          padding: "12px 18px",
                          fontFamily: "monospace",
                          fontSize: 12,
                          color: "var(--color-text-secondary)",
                        }}
                      >
                        {m.team}
                      </td>
                      <td style={{ padding: "12px 18px" }}>
                        <AdminStatusChip status={tab === "active" ? "ACTIVE" : "ALUMNI"} />
                      </td>
                      <td style={{ padding: "12px 18px" }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button
                            type="button"
                            onClick={() => setEditing({ index: realIdx, member: { ...m } })}
                            title="Edit"
                            style={{
                              width: 30,
                              height: 30,
                              borderRadius: 7,
                              border: "1px solid var(--color-border)",
                              background: "#fff",
                              color: "var(--color-text-secondary)",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                            }}
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => handleDelete(realIdx)}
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
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {editing && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "rgba(13, 17, 23, 0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <div
            className="admin-card"
            style={{
              width: "100%",
              maxWidth: 520,
              maxHeight: "90vh",
              overflowY: "auto",
              padding: 24,
              borderRadius: 16,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>
                {editing.index === null ? "Tambah Anggota" : "Edit Anggota"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--color-text-tertiary)",
                }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveMember} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                  Foto Anggota
                </label>
                <ImageField
                  fieldKey="member-photo"
                  value={editing.member.image}
                  onChange={(v) =>
                    setEditing({ ...editing, member: { ...editing.member, image: v } })
                  }
                />
              </div>

              <div className="admin-grid-2" style={{ gap: 12 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    className="admin-form-input"
                    value={editing.member.name}
                    onChange={(e) =>
                      setEditing({ ...editing, member: { ...editing.member, name: e.target.value } })
                    }
                    style={{ width: "100%" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                    Jabatan / Role *
                  </label>
                  <input
                    type="text"
                    required
                    className="admin-form-input"
                    value={editing.member.role}
                    onChange={(e) =>
                      setEditing({ ...editing, member: { ...editing.member, role: e.target.value } })
                    }
                    style={{ width: "100%" }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                  Kode Kartu / Angkatan
                </label>
                <input
                  type="text"
                  required
                  className="admin-form-input"
                  value={editing.member.team}
                  onChange={(e) =>
                    setEditing({ ...editing, member: { ...editing.member, team: e.target.value } })
                  }
                  style={{ width: "100%" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
                  Bio Singkat
                </label>
                <textarea
                  rows={2}
                  className="admin-form-textarea"
                  value={editing.member.bio}
                  onChange={(e) =>
                    setEditing({ ...editing, member: { ...editing.member, bio: e.target.value } })
                  }
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 6 }}>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  style={{
                    padding: "9px 16px",
                    borderRadius: 8,
                    border: "1px solid var(--color-border)",
                    background: "#fff",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    padding: "9px 18px",
                    borderRadius: 8,
                    border: "none",
                    background: "var(--color-primary)",
                    color: "#fff",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: saving ? "wait" : "pointer",
                  }}
                >
                  {saving ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
