"use client";

import * as React from "react";
import TeamLanyardRail, { LanyardMember } from "@/components/ui/team-lanyard-rail";
import { Users, Award, Sparkles, ShieldCheck, Mail } from "lucide-react";

export default function AssistantTeam() {
  const [activeTab, setActiveTab] = React.useState<"active" | "alumni">("active");

  const activeMembers: LanyardMember[] = [
    {
      id: "umar-azzam",
      name: "Umar Abdullah Azzam",
      role: "Lead Enterprise Architect",
      team: "DSI.SE.I.01 · G'1",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Mengembangkan arsitektur sistem enterprise, integrasi alur proses bisnis lintas fungsi, dan tata kelola sistem informasi korporat.",
      tags: ["Enterprise Arch", "TOGAF 10", "DSI.SE.I.01"],
      links: [
        { label: "Email", href: "mailto:umar@lse.unand.ac.id" },
        { label: "Profile", href: "#tim-asisten" },
      ],
      tone: 1,
      drop: 6,
    },
    {
      id: "daffa-anaqi",
      name: "Daffa Anaqi Ali",
      role: "Koordinator Asisten Lab",
      team: "LSE-ASST-01 · 2024",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Memimpin koordinasi asistensi laboratorium, praktikum Enterprise Architecture, dan implementasi ERP terintegrasi.",
      tags: ["Coordination", "Odoo ERP", "Fullstack"],
      links: [
        { label: "Email", href: "mailto:daffa@lse.unand.ac.id" },
        { label: "Calendar", href: "#" },
      ],
      tone: 2,
      drop: 20,
    },
    {
      id: "siti-rahma",
      name: "Siti Rahma Azzahra",
      role: "Wakil Koordinator & Kadiv ERP",
      team: "LSE-ASST-02 · 2024",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Spesialisasi pada konfigurasi alur rantai pasok dan modul SAP S/4HANA Logistics & Material Management.",
      tags: ["SAP MM/SD", "Supply Chain", "Since 2024"],
      links: [
        { label: "Email", href: "mailto:siti@lse.unand.ac.id" },
        { label: "Notes", href: "#" },
      ],
      tone: 3,
      drop: 0,
    },
    {
      id: "fadhil-m",
      name: "Fadhil Muhammad Rizky",
      role: "Kadiv BPMN & Process Mining",
      team: "LSE-ASST-03 · 2024",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Fokus pada analisis event log korporat dengan Celonis Process Mining dan otomatisasi workflow Camunda BPMN 2.0.",
      tags: ["Celonis Mining", "Camunda BPM", "Since 2024"],
      links: [
        { label: "Email", href: "mailto:fadhil@lse.unand.ac.id" },
        { label: "Portfolio", href: "#" },
      ],
      tone: 4,
      drop: 13,
    },
    {
      id: "alya-nurul",
      name: "Alya Nurul Izzati",
      role: "Kadiv Data Warehouse",
      team: "LSE-ASST-04 · 2025",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Mengelola pemodelan dimensi data warehouse BigQuery dan dashboard visualisasi performa bisnis eksekutif.",
      tags: ["BigQuery", "Power BI", "Since 2025"],
      links: [
        { label: "Email", href: "mailto:alya@lse.unand.ac.id" },
        { label: "Reports", href: "#" },
      ],
      tone: 5,
      drop: 22,
    },
    {
      id: "rayhan-m",
      name: "Muhammad Rayhan",
      role: "Senior Solutions Architect",
      team: "LSE-ASST-05 · 2025",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Perancangan arsitektur integrasi API middleware korporat dan sinkronisasi data antar-sistem enterprise.",
      tags: ["APIs", "Middleware", "Since 2025"],
      links: [
        { label: "Email", href: "mailto:rayhan@lse.unand.ac.id" },
        { label: "Docs", href: "#" },
      ],
      tone: 2,
      drop: 4,
    },
    {
      id: "zahra-p",
      name: "Zahra Putri Maharani",
      role: "UI/UX & Business Analyst",
      team: "LSE-ASST-06 · 2025",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Mendesain antarmuka sistem enterprise intuitif, alur navigasi pengguna, dan dokumentasi use case praktikum.",
      tags: ["UI Systems", "BPMN", "Since 2025"],
      links: [
        { label: "Email", href: "mailto:zahra@lse.unand.ac.id" },
        { label: "Figma", href: "#" },
      ],
      tone: 1,
      drop: 16,
    },
    {
      id: "rifqi-p",
      name: "Rifqi Pratama",
      role: "Enterprise DevOps Specialist",
      team: "LSE-ASST-07 · 2025",
      image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Mengelola server laboratorium, deployment kontainer Docker untuk modul praktikum, dan automasi CI/CD.",
      tags: ["DevOps", "Docker", "Since 2025"],
      links: [
        { label: "Email", href: "mailto:rifqi@lse.unand.ac.id" },
        { label: "Server", href: "#" },
      ],
      tone: 3,
      drop: 9,
    },
  ];

  const alumniMembers: LanyardMember[] = [
    {
      id: "bagas-pratama",
      name: "Bagas Pratama, S.Kom.",
      role: "Senior ERP Consultant",
      team: "Accenture · Alumni 2023",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Alumni kehormatan LSE yang kini berkarier sebagai konsultan implementasi SAP S/4HANA Finance di Accenture Indonesia.",
      tags: ["SAP Finance", "Accenture", "Alumni 2023"],
      links: [
        { label: "Email", href: "mailto:bagas@accenture.com" },
        { label: "LinkedIn", href: "#" },
      ],
      tone: 1,
      drop: 6,
    },
    {
      id: "nabila-kusuma",
      name: "Nabila Kusuma, S.Kom.",
      role: "Enterprise Architect",
      team: "Bank Mandiri · Alumni 2022",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Merancang arsitektur sistem perbankan terintegrasi dan tata kelola teknologi informasi berbasis TOGAF di Bank Mandiri.",
      tags: ["Core Banking", "TOGAF", "Alumni 2022"],
      links: [
        { label: "Email", href: "mailto:nabila@mandiri.co.id" },
        { label: "LinkedIn", href: "#" },
      ],
      tone: 2,
      drop: 20,
    },
    {
      id: "hendra-wijaya",
      name: "Hendra Wijaya, S.Kom.",
      role: "SAP SCM Lead Consultant",
      team: "Astra International · 2021",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Memimpin perancangan modul logistik dan rantai pasokan otomotif di anak perusahaan Astra Group.",
      tags: ["SAP MM/PP", "Astra", "Alumni 2021"],
      links: [
        { label: "Email", href: "mailto:hendra@astra.co.id" },
      ],
      tone: 3,
      drop: 0,
    },
    {
      id: "tiara-andini",
      name: "Tiara Andini, S.Kom.",
      role: "Lead Business Analyst",
      team: "Telkomsel · Alumni 2022",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Menganalisis transformasi alur bisnis digital telco dan orkestrasi microservices B2B enterprise.",
      tags: ["Business Analyst", "Telco", "Alumni 2022"],
      links: [
        { label: "Email", href: "mailto:tiara@telkomsel.co.id" },
      ],
      tone: 4,
      drop: 13,
    },
    {
      id: "dimas-aditya",
      name: "Dimas Aditya, S.Kom.",
      role: "Process Mining Specialist",
      team: "Shopee Indonesia · 2023",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Optimalisasi proses fulfilment e-commerce dan analitik bottleneck transaksi berskala jutaan pesanan harian.",
      tags: ["Process Mining", "Shopee", "Alumni 2023"],
      links: [
        { label: "Email", href: "mailto:dimas@shopee.co.id" },
      ],
      tone: 5,
      drop: 22,
    },
    {
      id: "annisa-larasati",
      name: "Annisa Larasati, S.Kom.",
      role: "IT Governance Lead",
      team: "PwC Indonesia · Alumni 2021",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Auditor sistem informasi dan perancang kerangka COBIT & TOGAF untuk klien industri perbankan dan BUMN.",
      tags: ["IT Audit", "COBIT 2019", "Alumni 2021"],
      links: [
        { label: "Email", href: "mailto:annisa@pwc.com" },
      ],
      tone: 2,
      drop: 4,
    },
    {
      id: "fajar-ramadhan",
      name: "Fajar Ramadhan, S.Kom.",
      role: "Enterprise Data Architect",
      team: "Tokopedia · Alumni 2020",
      image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Arsitek Big Data dan data governance pergudangan data berskala petabyte di platform e-commerce nasional.",
      tags: ["Data Arch", "BigQuery", "Alumni 2020"],
      links: [
        { label: "Email", href: "mailto:fajar@tokopedia.com" },
      ],
      tone: 1,
      drop: 16,
    },
    {
      id: "maya-safira",
      name: "Maya Safira, S.Kom.",
      role: "ERP Project Manager",
      team: "Deloitte · Alumni 2020",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Memimpin implementasi transformasi ERP SAP skala multinasional di kawasan Asia Tenggara.",
      tags: ["ERP PM", "Deloitte", "Alumni 2020"],
      links: [
        { label: "Email", href: "mailto:maya@deloitte.com" },
      ],
      tone: 3,
      drop: 9,
    },
  ];

  const currentMembers = activeTab === "active" ? activeMembers : alumniMembers;

  return (
    <section id="tim-asisten" className="py-20 bg-gradient-to-b from-[#0F0708] via-[#160B0D] to-[#0F0708] relative border-b border-lse-sand/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#561C24]/50 border border-[#C7B7A3]/30 text-xs font-semibold text-[#E8D8C4] tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C7B7A3]" />
            CORPS ASISTEN LABORATORIUM
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#E8D8C4] tracking-tight mb-4">
            Tanda Pengenal & Tim Asisten
          </h2>
          <p className="text-sm sm:text-base text-[#C7B7A3] leading-relaxed">
            Pilih dan interaksikan lanyard ID badge asisten laboratorium di bawah ini. Anda dapat menggeser rel, menarik pita lanyard dengan efek pegas, dan mengklik badge untuk membalikkan informasi profil.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex p-1.5 rounded-2xl bg-[#220E12] border border-[#561C24] gap-2 shadow-lg">
            <button
              onClick={() => setActiveTab("active")}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                activeTab === "active"
                  ? "bg-[#6D2932] text-[#E8D8C4] shadow-md shadow-[#561C24]/50 border border-[#C7B7A3]/40"
                  : "text-[#C7B7A3] hover:text-[#E8D8C4] hover:bg-[#561C24]/30"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Asisten Aktif Laboratorium</span>
            </button>
            <button
              onClick={() => setActiveTab("alumni")}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                activeTab === "alumni"
                  ? "bg-[#6D2932] text-[#E8D8C4] shadow-md shadow-[#561C24]/50 border border-[#C7B7A3]/40"
                  : "text-[#C7B7A3] hover:text-[#E8D8C4] hover:bg-[#561C24]/30"
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Alumni Hall of Fame</span>
            </button>
          </div>
        </div>

        {/* Interactive Team Lanyard Rail Component */}
        <div className="rounded-3xl border border-lse-sand/30 bg-card/60 dark:bg-black/40 shadow-2xl overflow-hidden backdrop-blur-md">
          <TeamLanyardRail
            items={currentMembers}
            autoplay={true}
            interval={3500}
            caption="Geser atau klik tanda pengenal untuk melihat detail profil & spesialisasi"
            className="bg-transparent"
          />
        </div>

        {/* Quick Legend / Guide */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[#C7B7A3]/80">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-emerald-400" />
            <span>Barcode & QR Code Terenkripsi Sistem Lab</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="size-4 text-amber-300" />
            <span>Kontak & Afiliasi Resmi Universitas Andalas</span>
          </div>
        </div>

      </div>
    </section>
  );
}
