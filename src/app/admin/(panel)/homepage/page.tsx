"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminConfirmModal from "@/components/admin/AdminConfirmModal";
import { adminToast } from "@/components/admin/AdminToast";
import ImageField from "@/components/admin/ImageField";
import CleanCombobox from "@/components/admin/CleanCombobox";
import type {
  ActivityConfigItem,
  DivisionConfigItem,
  LandingConfig,
  PracticumCourseConfigItem,
} from "@/lib/landing-config";
import type { PictureFrameStyle } from "@/components/ui/picture-rail-gallery";
import {
  Layout,
  Info,
  Image as ImageIcon,
  BookOpen,
  Layers,
  Phone,
  AlignLeft,
  ArrowUp,
  ArrowDown,
  Trash2,
  Plus,
  Save,
} from "lucide-react";

const SECTIONS = [
  { id: "hero", label: "Hero Section", icon: Layout },
  { id: "about", label: "Tentang & Visi Misi", icon: Info },
  { id: "activities", label: "Kegiatan Lab", icon: ImageIcon },
  { id: "practicum", label: "Praktikum", icon: BookOpen },
  { id: "divisions", label: "Divisi & Peran", icon: Layers },
  { id: "contact", label: "Kontak & Combobox", icon: Phone },
  { id: "footer", label: "Footer & Sosmed", icon: AlignLeft },
] as const;

function FieldLabel({ label, hint }: { label: string; hint?: string }) {
  return (
    <div style={{ marginBottom: 6 }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-primary)" }}>
        {label}
      </span>
      {hint && (
        <p style={{ fontSize: 12, color: "var(--color-text-tertiary)", margin: "2px 0 0", lineHeight: 1.4 }}>
          {hint}
        </p>
      )}
    </div>
  );
}

function SectionCard({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div
      id={id}
      style={{
        background: "#fff",
        border: "1px solid var(--color-border)",
        borderRadius: 16,
        marginBottom: 20,
        scrollMarginTop: 24,
      }}
    >
      {children}
    </div>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div
      style={{
        padding: "20px 24px 16px",
        borderBottom: "1px solid var(--color-border)",
        background: "#fafafa",
        borderRadius: "16px 16px 0 0",
      }}
    >
      <h2 style={{ fontSize: 15, fontWeight: 700, color: "var(--color-text-primary)", margin: 0 }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "3px 0 0" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function SectionBody({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
      {children}
    </div>
  );
}

function TextInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      type="text"
      className="admin-form-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{ width: "100%" }}
    />
  );
}

function TextArea({
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <textarea
      className="admin-form-textarea"
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}

function MiniIconBtn({
  icon: Icon,
  onClick,
  title,
  disabled,
  variant = "default",
}: {
  icon: React.ElementType;
  onClick: () => void;
  title?: string;
  disabled?: boolean;
  variant?: "default" | "danger";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 30,
        height: 30,
        borderRadius: 7,
        border: "1px solid",
        borderColor: variant === "danger" ? "#FECACA" : "var(--color-border)",
        background: variant === "danger" ? "#FEF2F2" : "#fff",
        color: variant === "danger" ? "#EF4444" : "var(--color-text-secondary)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.35 : 1,
        flexShrink: 0,
      }}
    >
      <Icon size={14} />
    </button>
  );
}

function swapItems<T>(arr: T[], idx: number, dir: -1 | 1): T[] {
  const next = [...arr];
  const to = idx + dir;
  if (to < 0 || to >= next.length) return arr;
  [next[idx], next[to]] = [next[to], next[idx]];
  return next;
}

export default function AdminHomepageManagerPage() {
  const [config, setConfig] = useState<LandingConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [deletingItem, setDeletingItem] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{
    title: string;
    description: string;
    confirmLabel: string;
    toastText: string;
    onExecute: () => void;
  } | null>(null);

  const confirmDeleteItem = async () => {
    if (!deleteTarget) return;
    setDeletingItem(true);
    await new Promise((r) => setTimeout(r, 420));
    deleteTarget.onExecute();
    adminToast.success(deleteTarget.toastText);
    setDeletingItem(false);
    setDeleteTarget(null);
  };

  useEffect(() => {
    fetch("/api/admin/landing")
      .then((r) => r.json())
      .then((res) => {
        if (res.data) setConfig(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const updateSection = <K extends keyof LandingConfig>(key: K, patch: LandingConfig[K]) => {
    setConfig((prev) => (prev ? { ...prev, [key]: patch } : prev));
    setIsDirty(true);
  };

  const handleSaveAll = async () => {
    if (!config) return;
    setSaving(true);
    const cleanedConfig: LandingConfig = {
      ...config,
      practicum: {
        ...config.practicum,
        courses: config.practicum.courses.map((c) => ({
          ...c,
          topics: c.topics.map((t) => t.trim()).filter(Boolean),
        })),
      },
      contact: {
        ...config.contact,
        subjectOptions: config.contact.subjectOptions.map((s) => s.trim()).filter(Boolean),
      },
    };
    try {
      const res = await fetch("/api/admin/landing", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanedConfig),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan perubahan.");
      setConfig(data.data);
      setIsDirty(false);
      adminToast.success("Konten homepage berhasil disimpan.");
    } catch (err) {
      adminToast.error(err instanceof Error ? err.message : "Gagal menyimpan.");
    } finally {
      setSaving(false);
    }
  };

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (loading || !config) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const top = visible[0]?.target.id.replace("sec-", "");
        if (top) setActiveSection(top);
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0.01 }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(`sec-${s.id}`);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [loading, config]);

  if (loading || !config) {
    return (
      <div>
        <AdminPageHeader
          title="Homepage Manager"
          breadcrumbs={[{ label: "Dashboard", href: "/admin/dashboard" }, { label: "Homepage Manager" }]}
          description="Kelola konten, teks, dan gambar yang tampil di landing page LSE."
        />
        <div className="admin-grid-sidebar-left" style={{ gap: 24 }}>
          <div className="admin-skeleton" style={{ height: 320, borderRadius: 14 }} />
          <div className="admin-skeleton" style={{ height: 520, borderRadius: 16 }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: 72 }}>
      <AdminPageHeader
        title="Homepage Manager"
        breadcrumbs={[{ label: "Dashboard", href: "/admin/dashboard" }, { label: "Homepage Manager" }]}
        description="Kelola seluruh teks, gambar, agenda, praktikum, divisi, dan kontak pada landing page LSE."
      />

      <div className="admin-grid-sidebar-left" style={{ gap: 24, alignItems: "start" }}>
        {/* Left Sticky Section Navigation + Permanent Save Card */}
        <div className="admin-homepage-sidebar" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              background: "#fff",
              border: "1px solid var(--color-border)",
              borderRadius: 14,
              padding: 8,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {SECTIONS.map((s) => {
              const Icon = s.icon;
              const isActive = activeSection === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollTo(s.id)}
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: 8,
                    border: "none",
                    background: "transparent",
                    color: isActive ? "var(--color-primary)" : "var(--color-text-secondary)",
                    cursor: "pointer",
                    fontSize: 12.5,
                    fontWeight: isActive ? 700 : 500,
                    textAlign: "left",
                    transition: "color 0.12s",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hm-active-nav-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 36 }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 8,
                        background: "var(--color-primary-light)",
                        zIndex: 0,
                      }}
                    />
                  )}
                  <Icon size={14} style={{ flexShrink: 0, position: "relative", zIndex: 1 }} />
                  <span style={{ position: "relative", zIndex: 1 }}>{s.label}</span>
                </button>
              );
            })}
          </div>

          <div
            style={{
              background: "#fff",
              border: "1px solid var(--color-border)",
              borderRadius: 14,
              padding: 12,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <p
              style={{
                fontSize: 11.5,
                color: isDirty ? "var(--color-primary)" : "var(--color-text-tertiary)",
                fontWeight: isDirty ? 600 : 400,
                textAlign: "center",
                margin: 0,
              }}
            >
              {isDirty ? "Perubahan belum disimpan" : "Semua perubahan tersimpan"}
            </p>
            <button
              type="button"
              onClick={handleSaveAll}
              disabled={!isDirty || saving}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                width: "100%",
                padding: "9px 12px",
                borderRadius: 9,
                border: "none",
                background: isDirty ? "var(--color-primary)" : "var(--color-bg-secondary)",
                color: isDirty ? "#fff" : "var(--color-text-tertiary)",
                fontSize: 12.5,
                fontWeight: 600,
                cursor: saving ? "wait" : isDirty ? "pointer" : "not-allowed",
                opacity: saving ? 0.7 : 1,
                transition: "all 0.15s",
              }}
            >
              <Save size={14} />
              <span>{saving ? "Menyimpan..." : "Simpan Perubahan"}</span>
            </button>
          </div>
        </div>

        {/* Right Section Forms */}
        <div>
          {/* 1. HERO SECTION */}
          <SectionCard id="sec-hero">
            <SectionHeader
              title="Hero Section & Lanyard Utama"
              subtitle="Konten layar pertama serta identitas koordinator pada kartu lanyard 3D."
            />
            <SectionBody>
              <div className="admin-grid-2" style={{ gap: 14 }}>
                <div>
                  <FieldLabel label="Tagline Atas" />
                  <TextInput
                    value={config.hero.tagline}
                    onChange={(v) => updateSection("hero", { ...config.hero, tagline: v })}
                  />
                </div>
                <div>
                  <FieldLabel label="Judul Besar (Wordmark)" />
                  <TextInput
                    value={config.hero.word}
                    onChange={(v) => updateSection("hero", { ...config.hero, word: v })}
                  />
                </div>
              </div>

              <div className="admin-grid-2" style={{ gap: 14 }}>
                <div>
                  <FieldLabel label="Nama Koordinator Lanyard" />
                  <TextInput
                    value={config.hero.koorName}
                    onChange={(v) => updateSection("hero", { ...config.hero, koorName: v })}
                  />
                </div>
                <div>
                  <FieldLabel label="Jabatan Koordinator" />
                  <TextInput
                    value={config.hero.koorRole}
                    onChange={(v) => updateSection("hero", { ...config.hero, koorRole: v })}
                  />
                </div>
              </div>

              <div>
                <FieldLabel label="Kode Anggota Koordinator" />
                <TextInput
                  value={config.hero.koorCode}
                  onChange={(v) => updateSection("hero", { ...config.hero, koorCode: v })}
                />
              </div>

              <div>
                <FieldLabel label="Foto Latar Belakang Hero" hint="Upload atau masukkan URL foto ruangan laboratorium." />
                <ImageField
                  fieldKey="hero-bg"
                  value={config.hero.heroImage}
                  onChange={(v) => updateSection("hero", { ...config.hero, heroImage: v })}
                />
              </div>
            </SectionBody>
          </SectionCard>

          {/* 2. ABOUT & VISION / MISSION */}
          <SectionCard id="sec-about">
            <SectionHeader
              title="Tentang, Visi & Misi"
              subtitle="Profil singkat laboratorium beserta daftar misi strategis LSE."
            />
            <SectionBody>
              <div className="admin-grid-2" style={{ gap: 14 }}>
                <div>
                  <FieldLabel label="Eyebrow" />
                  <TextInput
                    value={config.about.eyebrow}
                    onChange={(v) => updateSection("about", { ...config.about, eyebrow: v })}
                  />
                </div>
                <div>
                  <FieldLabel label="Judul Section" />
                  <TextInput
                    value={config.about.title}
                    onChange={(v) => updateSection("about", { ...config.about, title: v })}
                  />
                </div>
              </div>

              <div>
                <FieldLabel label="Deskripsi Singkat" />
                <TextArea
                  rows={2}
                  value={config.about.subtitle}
                  onChange={(v) => updateSection("about", { ...config.about, subtitle: v })}
                />
              </div>

              <div>
                <FieldLabel label="Kutipan Visi Laboratorium" />
                <TextArea
                  rows={2}
                  value={config.about.visionQuote}
                  onChange={(v) => updateSection("about", { ...config.about, visionQuote: v })}
                />
              </div>

              <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: 10 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text-tertiary)", letterSpacing: "0.06em" }}>
                  DAFTAR MISI ({config.about.missions.length} item)
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {config.about.missions.map((m, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      border: "1px solid var(--color-border)",
                      borderRadius: 10,
                      padding: 12,
                      background: "#fafafa",
                    }}
                  >
                    <input
                      type="text"
                      className="admin-form-input"
                      value={m.code}
                      onChange={(e) => {
                        const missions = [...config.about.missions];
                        missions[idx] = { ...m, code: e.target.value };
                        updateSection("about", { ...config.about, missions });
                      }}
                      style={{ width: 62, textAlign: "center", fontWeight: 700 }}
                    />
                    <div style={{ flex: 1 }}>
                      <TextArea
                        rows={2}
                        value={m.text}
                        onChange={(v) => {
                          const missions = [...config.about.missions];
                          missions[idx] = { ...m, text: v };
                          updateSection("about", { ...config.about, missions });
                        }}
                      />
                    </div>
                    <MiniIconBtn
                      icon={Trash2}
                      variant="danger"
                      onClick={() =>
                        setDeleteTarget({
                          title: "Hapus Misi",
                          description: `Apakah Anda yakin ingin menghapus item misi "${m.code || `#${idx + 1}`}" dari daftar?`,
                          confirmLabel: "Hapus Misi",
                          toastText: "Item misi dihapus dari draft. Klik Simpan Perubahan untuk menayangkan.",
                          onExecute: () => {
                            const missions = config.about.missions.filter((_, i) => i !== idx);
                            updateSection("about", { ...config.about, missions });
                          },
                        })
                      }
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  const nextNum = String(config.about.missions.length + 1).padStart(2, "0");
                  updateSection("about", {
                    ...config.about,
                    missions: [...config.about.missions, { code: nextNum, text: "" }],
                  });
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  width: "100%",
                  padding: 10,
                  border: "1.5px dashed var(--color-border)",
                  borderRadius: 10,
                  background: "#fafafa",
                  color: "var(--color-text-secondary)",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                <Plus size={15} /> Tambah Misi
              </button>
            </SectionBody>
          </SectionCard>

          {/* 3. ACTIVITIES GALLERY */}
          <SectionCard id="sec-activities">
            <SectionHeader
              title="Kegiatan Laboratorium"
              subtitle="Bingkai galeri foto agenda kegiatan yang ditampilkan di rail gantung."
            />
            <SectionBody>
              <div className="admin-grid-2" style={{ gap: 14 }}>
                <div>
                  <FieldLabel label="Eyebrow" />
                  <TextInput
                    value={config.activities.eyebrow}
                    onChange={(v) => updateSection("activities", { ...config.activities, eyebrow: v })}
                  />
                </div>
                <div>
                  <FieldLabel label="Judul Section" />
                  <TextInput
                    value={config.activities.heading}
                    onChange={(v) => updateSection("activities", { ...config.activities, heading: v })}
                  />
                </div>
              </div>

              <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: 10 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text-tertiary)", letterSpacing: "0.06em" }}>
                  DAFTAR KEGIATAN ({config.activities.items.length} item)
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {config.activities.items.map((item, idx) => {
                  const updateItem = (patch: Partial<ActivityConfigItem>) => {
                    const items = [...config.activities.items];
                    items[idx] = { ...item, ...patch };
                    updateSection("activities", { ...config.activities, items });
                  };
                  return (
                    <div
                      key={`${item.id}-${idx}`}
                      style={{
                        border: "1px solid var(--color-border)",
                        borderRadius: 12,
                        background: "#fafafa",
                        position: "relative",
                        zIndex: 100 - idx,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "10px 14px",
                          borderBottom: "1px solid var(--color-border)",
                          background: "#fff",
                          borderTopLeftRadius: 11,
                          borderTopRightRadius: 11,
                        }}
                      >
                        <span style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text-tertiary)" }}>
                          KEGIATAN #{idx + 1}
                        </span>
                        <div style={{ display: "flex", gap: 6 }}>
                          <MiniIconBtn
                            icon={ArrowUp}
                            disabled={idx === 0}
                            onClick={() =>
                              updateSection("activities", {
                                ...config.activities,
                                items: swapItems(config.activities.items, idx, -1),
                              })
                            }
                          />
                          <MiniIconBtn
                            icon={ArrowDown}
                            disabled={idx === config.activities.items.length - 1}
                            onClick={() =>
                              updateSection("activities", {
                                ...config.activities,
                                items: swapItems(config.activities.items, idx, 1),
                              })
                            }
                          />
                          <MiniIconBtn
                            icon={Trash2}
                            variant="danger"
                            onClick={() =>
                              setDeleteTarget({
                                title: "Hapus Kegiatan",
                                description: `Apakah Anda yakin ingin menghapus kegiatan "${item.title || `#${idx + 1}`}" dari galeri?`,
                                confirmLabel: "Hapus Kegiatan",
                                toastText: "Kegiatan dihapus dari draft. Klik Simpan Perubahan untuk menayangkan.",
                                onExecute: () =>
                                  updateSection("activities", {
                                    ...config.activities,
                                    items: config.activities.items.filter((_, i) => i !== idx),
                                  }),
                              })
                            }
                          />
                        </div>
                      </div>

                      <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 12 }}>
                        <div>
                          <FieldLabel label="Foto Dokumentasi" />
                          <ImageField
                            fieldKey={`act-img-${idx}`}
                            value={item.image}
                            onChange={(v) => updateItem({ image: v })}
                          />
                        </div>
                        <div className="admin-grid-2" style={{ gap: 12 }}>
                          <div>
                            <FieldLabel label="Judul Kegiatan" />
                            <TextInput value={item.title} onChange={(v) => updateItem({ title: v })} />
                          </div>
                          <div>
                            <FieldLabel label="Penyelenggara / Divisi" />
                            <TextInput value={item.artist} onChange={(v) => updateItem({ artist: v })} />
                          </div>
                        </div>
                        <div>
                          <FieldLabel label="Warna Bingkai" />
                          <CleanCombobox
                            allowClear={false}
                            value={item.frame}
                            onChange={(v) => updateItem({ frame: v as PictureFrameStyle })}
                            options={[
                              { value: "walnut", label: "Walnut (Cokelat Tua)" },
                              { value: "wine", label: "Wine (Maroon LSE)" },
                              { value: "cream", label: "Cream (Dutch White)" },
                            ]}
                          />
                        </div>
                        <div>
                          <FieldLabel label="Catatan / Deskripsi" />
                          <TextArea
                            rows={2}
                            value={item.description}
                            onChange={(v) => updateItem({ description: v })}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  const nextIdx = config.activities.items.length + 1;
                  updateSection("activities", {
                    ...config.activities,
                    items: [
                      ...config.activities.items,
                      {
                        id: `kegiatan-${Date.now()}`,
                        title: `Kegiatan Baru #${nextIdx}`,
                        artist: "Divisi LSE · Sistem Informasi Unand",
                        image:
                          "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
                        aspect: 1.45,
                        frame: "wine",
                        mat: true,
                        drop: 0,
                        description: "Deskripsi kegiatan laboratorium.",
                      },
                    ],
                  });
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  width: "100%",
                  padding: 10,
                  border: "1.5px dashed var(--color-border)",
                  borderRadius: 10,
                  background: "#fafafa",
                  color: "var(--color-text-secondary)",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                <Plus size={15} /> Tambah Kegiatan
              </button>
            </SectionBody>
          </SectionCard>

          {/* 4. PRACTICUM MODULES */}
          <SectionCard id="sec-practicum">
            <SectionHeader
              title="Praktikum yang Diampu"
              subtitle="Daftar mata praktikum ERP dan Manajemen Proses Bisnis beserta pokok bahasannya."
            />
            <SectionBody>
              <div className="admin-grid-2" style={{ gap: 14 }}>
                <div>
                  <FieldLabel label="Eyebrow" />
                  <TextInput
                    value={config.practicum.eyebrow}
                    onChange={(v) => updateSection("practicum", { ...config.practicum, eyebrow: v })}
                  />
                </div>
                <div>
                  <FieldLabel label="Judul Section" />
                  <TextInput
                    value={config.practicum.heading}
                    onChange={(v) => updateSection("practicum", { ...config.practicum, heading: v })}
                  />
                </div>
              </div>
              <div>
                <FieldLabel label="Subtitel Singkat" />
                <TextInput
                  value={config.practicum.subtitle}
                  onChange={(v) => updateSection("practicum", { ...config.practicum, subtitle: v })}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {config.practicum.courses.map((course, idx) => {
                  const updateCourse = (patch: Partial<PracticumCourseConfigItem>) => {
                    const courses = [...config.practicum.courses];
                    courses[idx] = { ...course, ...patch };
                    updateSection("practicum", { ...config.practicum, courses });
                  };
                  return (
                    <div
                      key={`${course.id}-${idx}`}
                      style={{
                        border: "1px solid var(--color-border)",
                        borderRadius: 12,
                        background: "#fafafa",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "10px 14px",
                          borderBottom: "1px solid var(--color-border)",
                          background: "#fff",
                        }}
                      >
                        <span style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text-tertiary)" }}>
                          MODUL #{idx + 1} · {course.code}
                        </span>
                        <MiniIconBtn
                          icon={Trash2}
                          variant="danger"
                          disabled={config.practicum.courses.length <= 1}
                          onClick={() =>
                            setDeleteTarget({
                              title: "Hapus Modul Praktikum",
                              description: `Apakah Anda yakin ingin menghapus modul "${course.name || course.code}" dari daftar praktikum?`,
                              confirmLabel: "Hapus Modul",
                              toastText: "Modul praktikum dihapus dari draft. Klik Simpan Perubahan untuk menayangkan.",
                              onExecute: () =>
                                updateSection("practicum", {
                                  ...config.practicum,
                                  courses: config.practicum.courses.filter((_, i) => i !== idx),
                                }),
                            })
                          }
                        />
                      </div>

                      <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 12 }}>
                        <div className="admin-grid-2" style={{ gap: 12 }}>
                          <div>
                            <FieldLabel label="Label Kode" />
                            <TextInput value={course.code} onChange={(v) => updateCourse({ code: v })} />
                          </div>
                          <div>
                            <FieldLabel label="Label Tab Switcher" />
                            <TextInput
                              value={course.shortLabel}
                              onChange={(v) => updateCourse({ shortLabel: v })}
                            />
                          </div>
                        </div>
                        <div>
                          <FieldLabel label="Nama Praktikum" />
                          <TextInput value={course.name} onChange={(v) => updateCourse({ name: v })} />
                        </div>
                        <div>
                          <FieldLabel label="Ringkasan Singkat" />
                          <TextArea rows={2} value={course.tagline} onChange={(v) => updateCourse({ tagline: v })} />
                        </div>
                        <div>
                          <FieldLabel
                            label="Pokok Bahasan (1 topik per baris)"
                            hint="Tekan Enter untuk menambah baris baru sebanyak yang dibutuhkan (jika > 5 akan otomatis bisa di-scroll di landing page)."
                          />
                          <TextArea
                            rows={6}
                            value={course.topics.join("\n")}
                            onChange={(v) =>
                              updateCourse({
                                topics: v.split("\n"),
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionBody>
          </SectionCard>

          {/* 5. DIVISIONS SECTION */}
          <SectionCard id="sec-divisions">
            <SectionHeader
              title="Divisi & Peran LSE"
              subtitle="Kartu interaktif struktur kepengurusan: RTK, Litbang, Pengpel, Koordinator, Sekretaris, Bendahara."
            />
            <SectionBody>
              <div className="admin-grid-2" style={{ gap: 14 }}>
                <div>
                  <FieldLabel label="Eyebrow" />
                  <TextInput
                    value={config.divisions.eyebrow}
                    onChange={(v) => updateSection("divisions", { ...config.divisions, eyebrow: v })}
                  />
                </div>
                <div>
                  <FieldLabel label="Judul Section" />
                  <TextInput
                    value={config.divisions.heading}
                    onChange={(v) => updateSection("divisions", { ...config.divisions, heading: v })}
                  />
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {config.divisions.items.map((divItem, idx) => {
                  const updateDiv = (patch: Partial<DivisionConfigItem>) => {
                    const items = [...config.divisions.items];
                    items[idx] = { ...divItem, ...patch };
                    updateSection("divisions", { ...config.divisions, items });
                  };
                  return (
                    <div
                      key={`${divItem.title}-${idx}`}
                      style={{
                        border: "1px solid var(--color-border)",
                        borderRadius: 12,
                        background: "#fafafa",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "10px 14px",
                          borderBottom: "1px solid var(--color-border)",
                          background: "#fff",
                        }}
                      >
                        <span style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text-tertiary)" }}>
                          DIVISI / PERAN #{idx + 1}
                        </span>
                        <div style={{ display: "flex", gap: 6 }}>
                          <MiniIconBtn
                            icon={ArrowUp}
                            disabled={idx === 0}
                            onClick={() =>
                              updateSection("divisions", {
                                ...config.divisions,
                                items: swapItems(config.divisions.items, idx, -1),
                              })
                            }
                          />
                          <MiniIconBtn
                            icon={ArrowDown}
                            disabled={idx === config.divisions.items.length - 1}
                            onClick={() =>
                              updateSection("divisions", {
                                ...config.divisions,
                                items: swapItems(config.divisions.items, idx, 1),
                              })
                            }
                          />
                          <MiniIconBtn
                            icon={Trash2}
                            variant="danger"
                            onClick={() =>
                              setDeleteTarget({
                                title: "Hapus Divisi / Peran",
                                description: `Apakah Anda yakin ingin menghapus divisi "${divItem.title || `#${idx + 1}`}"?`,
                                confirmLabel: "Hapus Divisi",
                                toastText: "Divisi dihapus dari draft. Klik Simpan Perubahan untuk menayangkan.",
                                onExecute: () =>
                                  updateSection("divisions", {
                                    ...config.divisions,
                                    items: config.divisions.items.filter((_, i) => i !== idx),
                                  }),
                              })
                            }
                          />
                        </div>
                      </div>

                      <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 12 }}>
                        <div>
                          <FieldLabel label="Foto Kartu" />
                          <ImageField
                            fieldKey={`div-img-${idx}`}
                            value={divItem.src}
                            onChange={(v) => updateDiv({ src: v })}
                          />
                        </div>
                        <div className="admin-grid-2" style={{ gap: 12 }}>
                          <div>
                            <FieldLabel label="Nama Singkat (RTK / Litbang / dll)" />
                            <TextInput value={divItem.title} onChange={(v) => updateDiv({ title: v })} />
                          </div>
                          <div>
                            <FieldLabel label="Kepanjangan / Subjudul" />
                            <TextInput value={divItem.place} onChange={(v) => updateDiv({ place: v })} />
                          </div>
                        </div>
                        <div>
                          <FieldLabel label="Deskripsi Peran" />
                          <TextArea rows={2} value={divItem.note} onChange={(v) => updateDiv({ note: v })} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  updateSection("divisions", {
                    ...config.divisions,
                    items: [
                      ...config.divisions.items,
                      {
                        src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
                        title: "Divisi Baru",
                        place: "Keterangan Divisi",
                        note: "Tugas dan fungsi divisi laboratorium.",
                      },
                    ],
                  })
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  width: "100%",
                  padding: 10,
                  border: "1.5px dashed var(--color-border)",
                  borderRadius: 10,
                  background: "#fafafa",
                  color: "var(--color-text-secondary)",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                <Plus size={15} /> Tambah Divisi / Peran
              </button>
            </SectionBody>
          </SectionCard>

          {/* 6. CONTACT & COMBOBOX */}
          <SectionCard id="sec-contact">
            <SectionHeader
              title="Kontak & Pilihan Subjek Combobox"
              subtitle="Informasi sekretariat dan daftar opsi combobox pada form kemitraan."
            />
            <SectionBody>
              <div className="admin-grid-2" style={{ gap: 14 }}>
                <div>
                  <FieldLabel label="Judul Section" />
                  <TextInput
                    value={config.contact.heading}
                    onChange={(v) => updateSection("contact", { ...config.contact, heading: v })}
                  />
                </div>
                <div>
                  <FieldLabel label="Judul Panel Kiri" />
                  <TextInput
                    value={config.contact.panelTitle}
                    onChange={(v) => updateSection("contact", { ...config.contact, panelTitle: v })}
                  />
                </div>
              </div>

              <div className="admin-grid-2" style={{ gap: 14 }}>
                <div>
                  <FieldLabel label="Alamat Sekretariat" />
                  <TextInput
                    value={config.contact.address}
                    onChange={(v) => updateSection("contact", { ...config.contact, address: v })}
                  />
                </div>
                <div>
                  <FieldLabel label="Email Laboratorium" />
                  <TextInput
                    value={config.contact.email}
                    onChange={(v) => updateSection("contact", { ...config.contact, email: v })}
                  />
                </div>
              </div>

              <div>
                <FieldLabel label="Jam Operasional" />
                <TextInput
                  value={config.contact.hours}
                  onChange={(v) => updateSection("contact", { ...config.contact, hours: v })}
                />
              </div>

              <div>
                <FieldLabel
                  label="Daftar Opsi Combobox Subjek (1 opsi per baris)"
                  hint="Ditampilkan sebagai pilihan dropdown di field Subjek formulir."
                />
                <TextArea
                  rows={4}
                  value={config.contact.subjectOptions.join("\n")}
                  onChange={(v) =>
                    updateSection("contact", {
                      ...config.contact,
                      subjectOptions: v.split("\n"),
                    })
                  }
                />
              </div>
            </SectionBody>
          </SectionCard>

          {/* 7. FOOTER & SOSIAL */}
          <SectionCard id="sec-footer">
            <SectionHeader
              title="Footer & Tautan Sosial"
              subtitle="Deskripsi singkat footer dan URL media sosial resmi laboratorium."
            />
            <SectionBody>
              <div>
                <FieldLabel label="Nama Brand" />
                <TextInput
                  value={config.footer.brandName}
                  onChange={(v) => updateSection("footer", { ...config.footer, brandName: v })}
                />
              </div>
              <div>
                <FieldLabel label="Deskripsi Footer" />
                <TextArea
                  rows={2}
                  value={config.footer.brandDesc}
                  onChange={(v) => updateSection("footer", { ...config.footer, brandDesc: v })}
                />
              </div>
              <div className="admin-grid-2" style={{ gap: 14 }}>
                <div>
                  <FieldLabel label="URL Instagram" />
                  <TextInput
                    value={config.footer.instagramUrl}
                    onChange={(v) => updateSection("footer", { ...config.footer, instagramUrl: v })}
                  />
                </div>
                <div>
                  <FieldLabel label="URL GitHub" />
                  <TextInput
                    value={config.footer.githubUrl}
                    onChange={(v) => updateSection("footer", { ...config.footer, githubUrl: v })}
                  />
                </div>
              </div>
              <div>
                <FieldLabel label="URL LinkedIn" />
                <TextInput
                  value={config.footer.linkedinUrl}
                  onChange={(v) => updateSection("footer", { ...config.footer, linkedinUrl: v })}
                />
              </div>
            </SectionBody>
          </SectionCard>
        </div>
      </div>
      {/* Confirm Delete Modal */}
      <AdminConfirmModal
        isOpen={!!deleteTarget}
        title={deleteTarget?.title ?? "Hapus Item"}
        description={deleteTarget?.description ?? ""}
        confirmLabel={deleteTarget?.confirmLabel ?? "Hapus"}
        isDangerous={true}
        isLoading={deletingItem}
        onConfirm={confirmDeleteItem}
        onClose={() => {
          if (!deletingItem) setDeleteTarget(null);
        }}
      />
    </div>
  );
}
