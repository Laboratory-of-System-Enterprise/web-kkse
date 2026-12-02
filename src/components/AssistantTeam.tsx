"use client";

import * as React from "react";
import TeamLanyardRail, { LanyardMember } from "@/components/ui/team-lanyard-rail";
import { SlideTabs } from "@/components/ui/slide-tabs";
import { LseSectionWatermark } from "@/components/ui/lse-logo-shadow";
import { Users, Award } from "lucide-react";

const PORTRAITS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800&h=960&q=85",
];

const DROPS = [6, 20, 0, 13, 22, 4, 16, 9];

const activeMembers: LanyardMember[] = [
  {
    id: "umar-azzam",
    name: "Umar Abdullah Azzam",
    role: "Kepala Divisi Litbang",
    team: "LSE-ASST-01 · 2024",
    image: PORTRAITS[0],
    bio: "Mengembangkan kajian keilmuan sistem ERP dan Manajemen Proses Bisnis serta pembaruan kurikulum praktikum laboratorium.",
    tags: ["Divisi Litbang", "Odoo & SAP", "Korps LSE"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 6,
  },
  {
    id: "daffa-anaqi",
    name: "Daffa Anaqi Ali",
    role: "Asisten Praktikum ERP",
    team: "LSE-ASST-02 · 2024",
    image: PORTRAITS[1],
    bio: "Mendampingi praktikum Enterprise Resource Planning serta konfigurasi alur bisnis terpadu pada platform Odoo & SAP.",
    tags: ["Praktikum ERP", "Odoo ERP", "Divisi Litbang"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 20,
  },
  {
    id: "siti-rahma",
    name: "Siti Rahma Azzahra",
    role: "Kepala Divisi RTK",
    team: "LSE-ASST-03 · 2024",
    image: PORTRAITS[2],
    bio: "Mengelola kesiapan ruang laboratorium, inventaris aset dan perangkat asistensi, serta layanan kesekretariatan harian.",
    tags: ["Divisi RTK", "Inventaris", "Operasional Lab"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 0,
  },
  {
    id: "fadhil-m",
    name: "Fadhil Muhammad Rizky",
    role: "Kepala Divisi Pengpel",
    team: "LSE-ASST-04 · 2024",
    image: PORTRAITS[3],
    bio: "Mengkoordinasikan workshop terbuka, program pengabdian masyarakat, dan penguatan relasi kemitraan eksternal laboratorium.",
    tags: ["Divisi Pengpel", "Pengabdian", "Kemitraan"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 13,
  },
  {
    id: "alya-nurul",
    name: "Alya Nurul Izzati",
    role: "Sekretaris",
    team: "LSE-ASST-05 · 2024",
    image: PORTRAITS[4],
    bio: "Mengelola tata persuratan resmi, notulensi rapat koordinasi, penyusunan jadwal asistensi, dan arsip dokumen lab.",
    tags: ["Sekretaris", "Administrasi", "Dokumentasi"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 22,
  },
  {
    id: "rayhan-m",
    name: "Muhammad Rayhan",
    role: "Bendahara",
    team: "LSE-ASST-06 · 2024",
    image: PORTRAITS[5],
    bio: "Mengatur perencanaan anggaran program kerja, pencatatan arus kas, serta pelaporan keuangan laboratorium secara akuntabel.",
    tags: ["Bendahara", "Keuangan Lab", "Korps LSE"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 4,
  },
  {
    id: "zahra-p",
    name: "Zahra Putri Maharani",
    role: "Anggota Divisi RTK",
    team: "LSE-ASST-07 · 2024",
    image: PORTRAITS[6],
    bio: "Mendukung pengelolaan fasilitas ruang laboratorium, logistik praktikum, dan kelancaran agenda kesekretariatan.",
    tags: ["Divisi RTK", "Tata Ruang", "Logistik"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 16,
  },
  {
    id: "rifqi-p",
    name: "Rifqi Pratama",
    role: "Anggota Divisi Litbang",
    team: "LSE-ASST-08 · 2024",
    image: PORTRAITS[7],
    bio: "Berfokus pada pengembangan studi kasus modul ERP dan Manajemen Proses Bisnis serta riset terapan asisten.",
    tags: ["Divisi Litbang", "BPMN 2.0", "ERP"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 9,
  },
  ...[
    { name: "Farhan Hakim", role: "Asisten Praktikum ERP", focus: "Modul Sales & Inventory", cohort: "2024" },
    { name: "Nadia Khairunnisa", role: "Asisten Praktikum MPB", focus: "Pemodelan BPMN 2.0", cohort: "2024" },
    { name: "Aditya Maulana", role: "Asisten Praktikum ERP", focus: "Procurement & Purchasing", cohort: "2024" },
    { name: "Putri Salsabila", role: "Asisten Praktikum MPB", focus: "Analisis Proses As-Is / To-Be", cohort: "2024" },
    { name: "Rizky Ramadhan", role: "Anggota Divisi Litbang", focus: "Integrasi Modul ERP & BPMN", cohort: "2024" },
    { name: "Intan Permata Sari", role: "Anggota Divisi Pengpel", focus: "Pengabdian & Kemitraan", cohort: "2024" },
    { name: "Ilham Syahputra", role: "Asisten Praktikum ERP", focus: "Accounting & Invoicing", cohort: "2025" },
    { name: "Tania Febrianti", role: "Asisten Praktikum MPB", focus: "Workflow & Bottleneck", cohort: "2025" },
    { name: "Bagas Prakoso", role: "Asisten Praktikum ERP", focus: "Manufacturing & MRP", cohort: "2025" },
    { name: "Aulia Rahmawati", role: "Anggota Divisi RTK", focus: "Kesekretariatan & Aset Lab", cohort: "2025" },
    { name: "Kevin Pratama Putra", role: "Asisten Praktikum ERP", focus: "HRM & Payroll Module", cohort: "2025" },
    { name: "Dina Melati Putri", role: "Asisten Praktikum MPB", focus: "SOP & Tata Kelola Bisnis", cohort: "2025" },
    { name: "Hafizh Alfarizi", role: "Asisten Praktikum ERP", focus: "Point of Sale & CRM", cohort: "2025" },
    { name: "Syahira Nabila", role: "Anggota Divisi Litbang", focus: "Evaluasi Kinerja Proses Bisnis", cohort: "2025" },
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
    role: "Business Process Analyst",
    team: "Alumni 2022",
    image: PORTRAITS[6],
    bio: "Merancang pemodelan dan rekayasa ulang alur proses bisnis serta keselarasan implementasi sistem ERP perusahaan.",
    tags: ["BPMN 2.0", "ERP Integration", "Alumni 2022"],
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
    { name: "Raka Pratama, S.Kom.", role: "Business Process Specialist", year: "2023", focus: "BPMN 2.0" },
    { name: "Vina Oktaviani, S.Kom.", role: "SAP Functional Analyst", year: "2022", focus: "ERP Functional" },
    { name: "Bima Nugraha, S.Kom.", role: "Systems Integration Engineer", year: "2021", focus: "ERP Integration" },
    { name: "Larasati Dewi, S.Kom.", role: "Product Operations Lead", year: "2022", focus: "Ops Workflow" },
    { name: "Arif Rahman, S.Kom.", role: "ERP Technical Consultant", year: "2023", focus: "Odoo Custom" },
    { name: "Citra Amelia, S.Kom.", role: "Enterprise Risk Analyst", year: "2021", focus: "Process Governance" },
    { name: "Yoga Pratama, S.Kom.", role: "Solutions Consultant", year: "2020", focus: "ERP & Business Process" },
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
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[#EFDFBB] py-4 sm:py-5"
    >
      <LseSectionWatermark tone="warm" variant="tr-bl" />

      {/* Header & Tabs */}
      <div className="relative z-10 -mt-3 sm:-mt-5 mb-3 sm:mb-4 mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
          Corps Asisten Laboratorium
        </p>
        <h2 className="mb-1.5 text-3xl font-black tracking-tight text-[#722F37] sm:text-4xl lg:text-[2.85rem]">
          Tanda Pengenal &amp; Tim Asisten
        </h2>
        <p className="mx-auto max-w-2xl text-xs leading-snug text-[#722F37]/80">
          Geser rel secara horizontal, tarik pita lanyard, atau klik kartu untuk melihat sisi belakangnya.
        </p>

        {/* Tab Controls */}
        <div className="mt-2.5 flex justify-center">
          <SlideTabs
            value={activeTab}
            onValueChange={setActiveTab}
            tabs={[
              {
                value: "active",
                icon: <Users className="h-3.5 w-3.5" />,
                label: `Asisten Aktif (${activeMembers.length})`,
              },
              {
                value: "alumni",
                icon: <Award className="h-3.5 w-3.5" />,
                label: `Alumni Hall of Fame (${alumniMembers.length})`,
              },
            ]}
          />
        </div>
      </div>

      {/* Full-Width Interactive Team Lanyard Rail */}
      <div className="relative z-10 mt-2 w-full">
        <TeamLanyardRail
          key={activeTab}
          className="!bg-transparent"
          items={currentMembers}
          autoplay={false}
          labels={{
            flip: "Klik kartu untuk membalik kartu",
            back: "Klik lagi atau tekan Esc untuk kembali",
            show: "Tampilkan",
            front: "Depan",
            faceBack: "Belakang",
            close: "Tutup",
          }}
        />
      </div>
    </section>
  );
}
