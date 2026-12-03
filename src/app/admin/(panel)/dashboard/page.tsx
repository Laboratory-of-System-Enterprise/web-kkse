import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminStatusChip from "@/components/admin/AdminStatusChip";
import { AdminBarChartCard, AdminTrendTabCard } from "@/components/admin/AdminChartCards";
import { readLandingConfig, readInquiries } from "@/lib/landing-store";

export const dynamic = "force-dynamic";

function KpiCard({
  label,
  value,
  sub,
  subColor = "var(--color-primary)",
}: {
  label: string;
  value: string | number;
  sub?: string;
  subColor?: string;
}) {
  return (
    <div
      className="admin-card"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-2)",
        padding: "var(--space-5)",
        border: "none",
      }}
    >
      <div style={{ color: "var(--color-text-secondary)", fontSize: "13px", fontWeight: 500 }}>
        {label}
      </div>
      <div
        style={{
          fontSize: "28px",
          fontWeight: 700,
          color: "var(--color-text-primary)",
          letterSpacing: "-0.02em",
          marginTop: 4,
        }}
      >
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: "12px", color: subColor, fontWeight: 500 }}>
          {sub}
        </div>
      )}
    </div>
  );
}

export default async function AdminDashboardPage() {
  const [config, inquiries] = await Promise.all([readLandingConfig(), readInquiries()]);

  const totalAsisten = config.team.activeMembers.length;
  const totalAlumni = config.team.alumniMembers.length;
  const totalActivities = config.activities.items.length;
  const totalDivisions = config.divisions.items.length;
  const totalPracticum = config.practicum.courses.length;
  const pendingInquiries = inquiries.filter((i) => i.status !== "REVIEWED").length;
  const reviewedInquiries = inquiries.filter((i) => i.status === "REVIEWED").length;

  const contentDistribution = [
    { label: "Asisten", value: totalAsisten, hint: "Aktif" },
    { label: "Alumni", value: totalAlumni, hint: "Hall of Fame" },
    { label: "Divisi", value: totalDivisions, hint: "Struktur" },
    { label: "Kegiatan", value: totalActivities, hint: "Galeri" },
    { label: "Praktikum", value: totalPracticum, hint: "Mata Kuliah" },
  ];

  const inquiryStatusCounts: Record<string, { label: string; count: number; color: string }> = {
    PENDING: { label: "Menunggu", count: pendingInquiries, color: "#D97706" },
    REVIEWED: { label: "Ditindaklanjuti", count: reviewedInquiries, color: "#018556" },
  };
  const totalInquiries = inquiries.length;

  const practicumSeries = config.practicum.courses.map((c) => ({
    label: c.code,
    value: c.topics.length,
  }));

  const assistantSeries = [
    { label: "Aktif", value: totalAsisten },
    { label: "Alumni", value: totalAlumni },
    { label: "Divisi", value: totalDivisions },
    { label: "Misi", value: config.about.missions.length },
  ];

  return (
    <div className="admin-animate-fade">
      <AdminPageHeader
        title="Dashboard"
        description="Overview konten landing page & aktivitas Laboratory of System Enterprise."
        action={
          <Link
            href="/admin/homepage"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "9px 18px",
              borderRadius: 10,
              background: "var(--color-primary)",
              color: "#fff",
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Kelola Landing Page
          </Link>
        }
      />

      {/* Section A: 4 KPI Cards (Metro Institute Grid) */}
      <div
        className="admin-grid-4"
        style={{ gap: "var(--space-5)", marginBottom: "var(--space-6)" }}
      >
        <KpiCard
          label="Total Asisten"
          value={totalAsisten}
          sub={`${totalAlumni} Alumni Hall of Fame`}
        />
        <KpiCard
          label="Kegiatan Laboratorium"
          value={totalActivities}
          sub={`${totalDivisions} Divisi & Peran terdaftar`}
          subColor="var(--color-text-secondary)"
        />
        <KpiCard
          label="Modul Praktikum"
          value={totalPracticum}
          sub={`${config.practicum.courses.reduce((s, c) => s + c.topics.length, 0)} Pokok bahasan aktif`}
        />
        <KpiCard
          label="Pesan Kemitraan"
          value={totalInquiries}
          sub={`${pendingInquiries} menunggu respon`}
          subColor={pendingInquiries > 0 ? "#D97706" : "var(--color-text-secondary)"}
        />
      </div>

      {/* Section B + E: Content Distribution Bar Chart & Status Breakdown */}
      <div
        className="admin-grid-2"
        style={{ gap: "var(--space-5)", marginBottom: "var(--space-5)" }}
      >
        <AdminBarChartCard
          title="Distribusi Entitas Landing Page"
          data={contentDistribution}
          unit="Item"
        />

        <div className="admin-card" style={{ padding: "var(--space-5)", border: "none" }}>
          <h2
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "var(--color-text-secondary)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: 20,
            }}
          >
            Status Pesan Kemitraan
          </h2>

          {totalInquiries === 0 ? (
            <p
              style={{
                fontSize: 13,
                color: "var(--color-text-tertiary)",
                textAlign: "center",
                padding: "48px 0",
              }}
            >
              Belum ada pesan kemitraan masuk dari landing page
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {Object.entries(inquiryStatusCounts).map(([statusKey, item]) => {
                const pct = totalInquiries > 0 ? Math.round((item.count / totalInquiries) * 100) : 0;
                return (
                  <div key={statusKey}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        marginBottom: 7,
                      }}
                    >
                      <span style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>
                        {item.label}
                      </span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-primary)" }}>
                        {item.count}{" "}
                        <span style={{ fontWeight: 400, color: "var(--color-text-tertiary)" }}>
                          ({pct}%)
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        height: 4,
                        background: "var(--color-border-subtle)",
                        borderRadius: 2,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${pct}%`,
                          background: item.color,
                          borderRadius: 2,
                          transition: "width 0.3s ease",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Section F: Interactive Chart Tabs (Matching Metro Institute TrendInteractiveChart) */}
      <AdminTrendTabCard
        title="Struktur Konten Aktif"
        description="Klik tab di kanan untuk meninjau rincian modul praktikum & SDM laboratorium"
        tabs={[
          {
            key: "practicum",
            label: "Pokok Bahasan",
            total: practicumSeries.reduce((a, b) => a + b.value, 0),
            series: practicumSeries,
          },
          {
            key: "team",
            label: "Total SDM & Misi",
            total: assistantSeries.reduce((a, b) => a + b.value, 0),
            series: assistantSeries,
          },
        ]}
      />

      {/* Section C: Recent Inquiries Table */}
      <div className="admin-card" style={{ marginBottom: "var(--space-5)", border: "none" }}>
        <div
          style={{
            padding: "var(--space-5)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2 style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-primary)", margin: 0 }}>
            Pesan Kemitraan Terbaru
          </h2>
          <Link
            href="/admin/inquiries"
            style={{ fontSize: "var(--text-sm)", color: "var(--color-primary)", fontWeight: 600, textDecoration: "none" }}
          >
            Lihat Semua
          </Link>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "var(--text-sm)" }}>
            <thead>
              <tr style={{ color: "var(--color-text-tertiary)", borderBottom: "1px solid var(--color-border-subtle)" }}>
                {["Pengirim", "Subjek", "Status", "Tanggal"].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "var(--space-3) var(--space-5)",
                      textAlign: "left",
                      fontWeight: 500,
                      fontSize: "12px",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inquiries.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    style={{
                      padding: "28px",
                      textAlign: "center",
                      color: "var(--color-text-tertiary)",
                      fontSize: 13,
                    }}
                  >
                    Belum ada pengajuan kemitraan baru.
                  </td>
                </tr>
              ) : (
                inquiries.slice(0, 5).map((inq) => (
                  <tr
                    key={inq.id}
                    style={{ borderBottom: "1px solid var(--color-border-subtle)" }}
                  >
                    <td style={{ padding: "var(--space-3) var(--space-5)" }}>
                      <div style={{ fontWeight: 600 }}>{inq.name}</div>
                      <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>{inq.email}</div>
                    </td>
                    <td style={{ padding: "var(--space-3) var(--space-5)" }}>{inq.subject}</td>
                    <td style={{ padding: "var(--space-3) var(--space-5)" }}>
                      <AdminStatusChip status={inq.status ?? "PENDING"} />
                    </td>
                    <td
                      style={{
                        padding: "var(--space-3) var(--space-5)",
                        color: "var(--color-text-secondary)",
                        fontSize: 12,
                      }}
                    >
                      {new Date(inq.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section D: Top Sections Overview (Matching Metro Institute Bottom 2-Col) */}
      <div className="admin-grid-2" style={{ gap: "var(--space-5)" }}>
        <div className="admin-card" style={{ border: "none" }}>
          <div
            style={{
              padding: "var(--space-5)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2 style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}>Agenda Kegiatan Aktif</h2>
            <Link
              href="/admin/homepage#sec-activities"
              style={{ fontSize: "var(--text-sm)", color: "var(--color-primary)", fontWeight: 600, textDecoration: "none" }}
            >
              Kelola
            </Link>
          </div>
          <div style={{ padding: "0 var(--space-5) var(--space-5)", display: "flex", flexDirection: "column", gap: 14 }}>
            {config.activities.items.map((item, idx) => (
              <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-tertiary)", width: 18 }}>
                  {idx + 1}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 13.5,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.title}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginTop: 2 }}>
                    {item.artist} · {item.year}
                  </div>
                </div>
                <AdminStatusChip status="PUBLISHED" />
              </div>
            ))}
          </div>
        </div>

        <div className="admin-card" style={{ border: "none" }}>
          <div
            style={{
              padding: "var(--space-5)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2 style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}>Divisi &amp; Peran</h2>
            <Link
              href="/admin/homepage#sec-divisions"
              style={{ fontSize: "var(--text-sm)", color: "var(--color-primary)", fontWeight: 600, textDecoration: "none" }}
            >
              Kelola
            </Link>
          </div>
          <div style={{ padding: "0 var(--space-5) var(--space-5)", display: "flex", flexDirection: "column", gap: 14 }}>
            {config.divisions.items.map((divItem, idx) => (
              <div key={`${divItem.title}-${idx}`} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-tertiary)", width: 18 }}>
                  {idx + 1}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{divItem.title}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginTop: 2 }}>
                    {divItem.place}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
