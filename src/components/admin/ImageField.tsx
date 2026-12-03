"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";
import { adminToast } from "@/components/admin/AdminToast";

export default function ImageField({
  fieldKey,
  value,
  onChange,
  placeholder = "https://... atau upload file",
}: {
  fieldKey: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const upload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setUploadError("File harus berupa gambar (PNG/JPG/WEBP).");
      return;
    }
    setUploading(true);
    setUploadError(null);
    const form = new FormData();
    form.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload gagal.");
      onChange(data.url);
      adminToast.success("Gambar berhasil diupload!");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Upload gagal.";
      setUploadError(msg);
      adminToast.error(msg);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <label
        htmlFor={`img-${fieldKey}`}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          padding: "14px 12px",
          border: "1.5px dashed var(--color-border)",
          borderRadius: 10,
          background: "#fafafa",
          cursor: uploading ? "wait" : "pointer",
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={async (e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) await upload(f);
        }}
      >
        <input
          id={`img-${fieldKey}`}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (f) {
              await upload(f);
              e.target.value = "";
            }
          }}
        />
        {uploading ? (
          <div
            style={{
              width: 20,
              height: 20,
              border: "2.5px solid var(--color-primary)",
              borderTopColor: "transparent",
              borderRadius: "50%",
              animation: "adminSpin 0.8s linear infinite",
            }}
          />
        ) : (
          <Upload size={18} color="var(--color-text-tertiary)" />
        )}
        <span style={{ fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 500 }}>
          {uploading ? "Mengupload..." : "Klik atau drag & drop gambar"}
        </span>
        <span style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>
          PNG, JPG, WEBP — maks. 5MB
        </span>
      </label>

      <input
        type="text"
        className="admin-form-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ width: "100%", fontSize: 12.5 }}
      />

      {uploadError && (
        <span style={{ fontSize: 12, color: "var(--color-error)" }}>{uploadError}</span>
      )}

      {value && (
        <div
          style={{
            position: "relative",
            borderRadius: 10,
            overflow: "hidden",
            border: "1px solid var(--color-border)",
            background: "#18181B",
          }}
        >
          <img
            src={value}
            alt="Preview"
            style={{ width: "100%", maxHeight: 200, objectFit: "cover", display: "block" }}
          />
          <button
            type="button"
            onClick={() => onChange("")}
            title="Hapus gambar"
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              background: "rgba(0,0,0,0.65)",
              border: "none",
              borderRadius: "50%",
              width: 26,
              height: 26,
              cursor: "pointer",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
