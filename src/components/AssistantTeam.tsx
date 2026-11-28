"use client";

import * as React from "react";
import TeamLanyardRail, { LanyardMember } from "@/components/ui/team-lanyard-rail";
import { Users, Award, Sparkles, ShieldCheck, Mail } from "lucide-react";

const PORTRAITS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&h=400&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80",
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&h=400&q=80",
];

const DROPS = [6, 20, 0, 13, 22, 4, 16, 9];

const activeMembers: LanyardMember[] = [
  {
    id: "umar-azzam",
    name: "Umar Abdullah Azzam",
    role: "Lead Enterprise Architect",
    team: "LSE-ASST-01 · 2024",
    image: PORTRAITS[0],
    bio: "Mengembangkan arsitektur sistem enterprise, integrasi alur proses bisnis lintas fungsi, dan tata kelola sistem informasi.",
    tags: ["Enterprise Arch", "TOGAF 10", "Korps LSE"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 6,
  },
  {
    id: "daffa-anaqi",
    name: "Daffa Anaqi Ali",
    role: "Koordinator Asisten Lab",
    team: "LSE-ASST-02 · 2024",
    image: PORTRAITS[1],
    bio: "Memimpin koordinasi asistensi laboratorium, praktikum Enterprise Resource Planning, dan program pembinaan asisten.",
    tags: ["Koordinator", "Odoo ERP", "Manajemen Lab"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 20,
  },
  {
    id: "siti-rahma",
    name: "Siti Rahma Azzahra",
    role: "Wakil Koordinator & Kadiv ERP",
    team: "LSE-ASST-03 · 2024",
    image: PORTRAITS[2],
    bio: "Spesialisasi konfigurasi alur rantai pasok, pengadaan, dan modul sistem ERP terpadu.",
    tags: ["ERP Modules", "Supply Chain", "Praktikum ERP"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 0,
  },
  {
    id: "fadhil-m",
    name: "Fadhil Muhammad Rizky",
    role: "Kadiv MPB & Process Mining",
    team: "LSE-ASST-04 · 2024",
    image: PORTRAITS[3],
    bio: "Fokus pada pemodelan notasi BPMN 2.0, simulasi alur kerja bisnis, dan identifikasi bottleneck operasional.",
    tags: ["BPMN 2.0", "Process Mining", "Praktikum MPB"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 13,
  },
  {
    id: "alya-nurul",
    name: "Alya Nurul Izzati",
    role: "Kadiv Riset & Keilmuan",
    team: "LSE-ASST-05 · 2024",
    image: PORTRAITS[4],
    bio: "Mengelola penyusunan modul praktikum, pembaruan studi kasus bisnis, dan kajian tematik sistem enterprise.",
    tags: ["Riset Sistem", "Kurikulum", "Studi Kasus"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 22,
  },
  {
    id: "rayhan-m",
    name: "Muhammad Rayhan",
    role: "Kadiv Infrastruktur & Integrasi",
    team: "LSE-ASST-06 · 2024",
    image: PORTRAITS[5],
    bio: "Menyiapkan environment praktikum ERP berbasis kontainer dan integrasi antar-modul sistem laboratorium.",
    tags: ["Integrasi API", "Environment Lab", "Odoo"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 4,
  },
  {
    id: "zahra-p",
    name: "Zahra Putri Maharani",
    role: "Sekretaris Umum Korps LSE",
    team: "LSE-ASST-07 · 2024",
    image: PORTRAITS[6],
    bio: "Mengelola tata kelola administrasi laboratorium, dokumentasi agenda korps, serta penjadwalan praktikum.",
    tags: ["Administrasi", "Dokumentasi", "Operasional"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 16,
  },
  {
    id: "rifqi-p",
    name: "Rifqi Pratama",
    role: "Bendahara & Logistik Lab",
    team: "LSE-ASST-08 · 2024",
    image: PORTRAITS[7],
    bio: "Mengatur anggaran program kerja laboratorium, inventaris perangkat asistensi, dan dukungan kegiatan workshop.",
    tags: ["Inventaris", "Logistik", "Manajemen Lab"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 9,
  },
  ...[
    { name: "Farhan Hakim", role: "Asisten Praktikum ERP", focus: "Modul Sales & Inventory", cohort: "2024" },
    { name: "Nadia Khairunnisa", role: "Asisten Praktikum MPB", focus: "Pemodelan BPMN 2.0", cohort: "2024" },
    { name: "Aditya Maulana", role: "Asisten Praktikum ERP", focus: "Procurement & Purchasing", cohort: "2024" },
    { name: "Putri Salsabila", role: "Asisten Praktikum MPB", focus: "Analisis Proses As-Is / To-Be", cohort: "2024" },
    { name: "Rizky Ramadhan", role: "Asisten Riset Enterprise", focus: "TOGAF Architecture", cohort: "2024" },
    { name: "Intan Permata Sari", role: "Asisten Hubungan Eksternal", focus: "Kemitraan & Studi Banding", cohort: "2024" },
    { name: "Ilham Syahputra", role: "Asisten Praktikum ERP", focus: "Accounting & Invoicing", cohort: "2025" },
    { name: "Tania Febrianti", role: "Asisten Praktikum MPB", focus: "Workflow & Bottleneck", cohort: "2025" },
    { name: "Bagas Prakoso", role: "Asisten Praktikum ERP", focus: "Manufacturing & MRP", cohort: "2025" },
    { name: "Aulia Rahmawati", role: "Asisten Media & Informasi", focus: "Publikasi Agenda Lab", cohort: "2025" },
    { name: "Kevin Pratama Putra", role: "Asisten Praktikum ERP", focus: "HRM & Payroll Module", cohort: "2025" },
    { name: "Dina Melati Putri", role: "Asisten Praktikum MPB", focus: "SOP & Tata Kelola Bisnis", cohort: "2025" },
    { name: "Hafizh Alfarizi", role: "Asisten Praktikum ERP", focus: "Point of Sale & CRM", cohort: "2025" },
    { name: "Syahira Nabila", role: "Asisten Riset Proses Bisnis", focus: "KPI & Evaluasi Kinerja", cohort: "2025" },
    { name: "Galih Satria", role: "Asisten Praktikum MPB", focus: "BPMN Collaboration Diagram", cohort: "2025" },
    { name: "Muthia Aziza", role: "Asisten Praktikum ERP", focus: "Master Data & Reporting", cohort: "2025" },
  ].map((m, idx): LanyardMember => {
    const num = idx + 9;
    return {
      id: `asst-${num}`,
      name: m.name,
      role: m.role,
      team: `LSE-ASST-${String(num).padStart(2, "0")} · ${m.cohort}`,
      image: PORTRAITS[idx % PORTRAITS.length],
      bio: `Asisten aktif Laboratory of System Enterprise dengan fokus pendampingan pada ${m.focus}.`,
      tags: [m.focus, `Angkatan ${m.cohort}`, "Korps Asisten"],
      links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
      tone: 1,
      drop: DROPS[num % DROPS.length],
    };
  }),
];

const alumniMembers: LanyardMember[] = [
  {
    id: "bagas-pratama",
    name: "Bagas Pratama, S.Kom.",
    role: "ERP Implementation Consultant",
    team: "Alumni 2023",
    image: PORTRAITS[5],
    bio: "Alumni LSE yang aktif mendukung penguatan materi konfigurasi keuangan dan modul enterprise di industri.",
    tags: ["ERP Finance", "Sistem Enterprise", "Alumni 2023"],
    tone: 1,
    drop: 6,
  },
  {
    id: "nabila-kusuma",
    name: "Nabila Kusuma, S.Kom.",
    role: "Enterprise Architect",
    team: "Alumni 2022",
    image: PORTRAITS[6],
    bio: "Merancang keselarasan arsitektur bisnis dan tata kelola sistem informasi berbasis kerangka enterprise.",
    tags: ["TOGAF", "Arsitektur", "Alumni 2022"],
    tone: 1,
    drop: 20,
  },
  {
    id: "hendra-wijaya",
    name: "Hendra Wijaya, S.Kom.",
    role: "Supply Chain Analyst",
    team: "Alumni 2021",
    image: PORTRAITS[1],
    bio: "Berpengalaman dalam optimalisasi proses pengadaan dan integrasi rantai pasok sistem perusahaan.",
    tags: ["SCM", "ERP Logistics", "Alumni 2021"],
    tone: 1,
    drop: 0,
  },
  {
    id: "tiara-andini",
    name: "Tiara Andini, S.Kom.",
    role: "Lead Business Analyst",
    team: "Alumni 2022",
    image: PORTRAITS[2],
    bio: "Menganalisis transformasi alur bisnis digital dan pemetaan kebutuhan pengguna lintas departemen.",
    tags: ["Business Analyst", "BPMN", "Alumni 2022"],
    tone: 1,
    drop: 13,
  },
  ...[
    { name: "Dimas Aditya, S.Kom.", role: "Process Improvement Specialist", year: "2023", focus: "Process Mining" },
    { name: "Annisa Larasati, S.Kom.", role: "IT Governance Specialist", year: "2021", focus: "IT Audit" },
    { name: "Fajar Ramadhan, S.Kom.", role: "Enterprise Data Analyst", year: "2020", focus: "Data Analytics" },
    { name: "Maya Safira, S.Kom.", role: "ERP Project Coordinator", year: "2020", focus: "Project Delivery" },
    { name: "Raka Pratama, S.Kom.", role: "Business Process Architect", year: "2023", focus: "BPMN 2.0" },
    { name: "Vina Oktaviani, S.Kom.", role: "SAP Functional Analyst", year: "2022", focus: "ERP Functional" },
    { name: "Bima Nugraha, S.Kom.", role: "Systems Integration Engineer", year: "2021", focus: "Middleware" },
    { name: "Larasati Dewi, S.Kom.", role: "Product Operations Lead", year: "2022", focus: "Ops Workflow" },
    { name: "Arif Rahman, S.Kom.", role: "ERP Technical Consultant", year: "2023", focus: "Odoo Custom" },
    { name: "Citra Amelia, S.Kom.", role: "Enterprise Risk Analyst", year: "2021", focus: "Governance" },
    { name: "Yoga Pratama, S.Kom.", role: "Solutions Consultant", year: "2020", focus: "Enterprise Architecture" },
    { name: "Rina Wulandari, S.Kom.", role: "Quality Process Analyst", year: "2023", focus: "SOP Automation" },
    { name: "Faisal Akbar, S.Kom.", role: "Operations Systems Specialist", year: "2022", focus: "ERP Inventory" },
    { name: "Shafira Azzahra, S.Kom.", role: "Digital Transformation Analyst", year: "2023", focus: "Process Redesign" },
    { name: "Taufik Hidayat, S.Kom.", role: "Database & BI Specialist", year: "2021", focus: "Reporting" },
    { name: "Nisa Amalia, S.Kom.", role: "Enterprise Systems Specialist", year: "2020", focus: "ERP Support" },
  ].map((m, idx): LanyardMember => {
    const num = idx + 5;
    return {
      id: `alumni-${num}`,
      name: m.name,
      role: m.role,
      team: `Alumni ${m.year}`,
      image: PORTRAITS[(idx + 3) % PORTRAITS.length],
      bio: `Purna asisten Laboratory of System Enterprise angkatan ${m.year} dengan fokus keahlian pada ${m.focus}.`,
      tags: [m.focus, `Alumni ${m.year}`, "Purna Asisten"],
      tone: 1,
      drop: DROPS[num % DROPS.length],
    };
  }),
];

export default function AssistantTeam() {
  const [activeTab, setActiveTab] = React.useState<"active" | "alumni">("active");
  const currentMembers = activeTab === "active" ? activeMembers : alumniMembers;

  return (
    <section
      id="tim-asisten"
      className="relative border-b border-[#722F37]/15 bg-[#EFDFBB] py-20 sm:py-24"
    >
      {/* Header & Tabs */}
      <div className="mx-auto max-w-6xl px-6 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#722F37]/25 bg-[#FAF5EA] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#722F37]">
          <Sparkles className="h-3.5 w-3.5 text-[#722F37]" />
          CORPS ASISTEN LABORATORIUM
        </div>
        <h2 className="mb-4 text-3xl font-black tracking-tight text-[#722F37] sm:text-4xl lg:text-5xl">
          Tanda Pengenal &amp; Tim Asisten
        </h2>
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#722F37]/80 sm:text-base">
          Korps asisten Laboratory of System Enterprise terdiri dari puluhan asisten lintas angkatan.
          Geser rel secara horizontal, tarik pita lanyard, atau klik kartu untuk melihat detail profil.
        </p>

        {/* Tab Controls */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex gap-2 rounded-2xl border border-[#722F37]/20 bg-[#FAF5EA]/85 p-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab("active")}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                activeTab === "active"
                  ? "border border-[#722F37] bg-[#722F37] text-[#FAF5EA] shadow-sm"
                  : "text-[#722F37]/75 hover:bg-[#722F37]/10 hover:text-[#722F37]"
              }`}
            >
              <Users className="h-4 w-4" />
              <span>Asisten Aktif ({activeMembers.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("alumni")}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                activeTab === "alumni"
                  ? "border border-[#722F37] bg-[#722F37] text-[#FAF5EA] shadow-sm"
                  : "text-[#722F37]/75 hover:bg-[#722F37]/10 hover:text-[#722F37]"
              }`}
            >
              <Award className="h-4 w-4" />
              <span>Alumni Hall of Fame ({alumniMembers.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Interactive Team Lanyard Rail */}
      <div className="mt-6 w-full">
        <TeamLanyardRail
          key={activeTab}
          items={currentMembers}
          autoplay={true}
          interval={3500}
          caption="Geser rel ke kiri atau kanan, tarik pita lanyard, atau klik kartu untuk melihat detail asisten"
          labels={{
            flip: "Klik kartu untuk melihat detail asisten",
            back: "Klik lagi atau tekan Esc untuk kembali",
            show: "Tampilkan",
            front: "Depan",
            faceBack: "Belakang",
            close: "Tutup",
          }}
        />
      </div>

      {/* Quick Legend */}
      <div className="mx-auto mt-4 flex max-w-6xl flex-wrap items-center justify-center gap-6 px-6 text-xs text-[#722F37]/80">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-[#722F37]" />
          <span>Korps Asisten &amp; Alumni Lintas Angkatan</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="size-4 text-[#722F37]" />
          <span>Afiliasi Resmi Sistem Informasi Universitas Andalas</span>
        </div>
      </div>
    </section>
  );
}
