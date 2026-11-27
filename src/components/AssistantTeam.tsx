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
        { label: "umar@lse.unand.ac.id", href: "mailto:umar@lse.unand.ac.id" },
        { label: "Profile", href: "#tim-asisten" },
      ],
      tone: 1,
      drop: 10,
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
        { label: "daffa@lse.unand.ac.id", href: "mailto:daffa@lse.unand.ac.id" },
      ],
      tone: 2,
      drop: 22,
    },
    {
      id: "siti-rahma",
      name: "Siti Rahma Azzahra",
      role: "Wakil Koordinator & Kadiv ERP",
      team: "LSE-ASST-02 · 2024",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Spesialisasi pada konfigurasi alur rantai pasok dan modul SAP S/4HANA Logistics & Material Management.",
      tags: ["SAP MM/SD", "Data Migration", "Supply Chain"],
      links: [
        { label: "siti@lse.unand.ac.id", href: "mailto:siti@lse.unand.ac.id" },
      ],
      tone: 3,
      drop: 4,
    },
    {
      id: "fadhil-m",
      name: "Fadhil Muhammad Rizky",
      role: "Kadiv BPMN & Process Mining",
      team: "LSE-ASST-03 · 2024",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Fokus pada analisis event log korporat dengan Celonis Process Mining dan otomatisasi workflow Camunda BPMN 2.0.",
      tags: ["Celonis Mining", "Camunda BPM", "Workflow"],
      links: [
        { label: "fadhil@lse.unand.ac.id", href: "mailto:fadhil@lse.unand.ac.id" },
      ],
      tone: 4,
      drop: 18,
    },
    {
      id: "alya-nurul",
      name: "Alya Nurul Izzati",
      role: "Asisten Senior Analitik Enterprise",
      team: "LSE-ASST-04 · 2025",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Mengelola pemodelan dimensi data warehouse BigQuery dan dashboard visualisasi performa bisnis eksekutif.",
      tags: ["BigQuery", "Data Warehouse", "Power BI"],
      links: [
        { label: "alya@lse.unand.ac.id", href: "mailto:alya@lse.unand.ac.id" },
      ],
      tone: 5,
      drop: 12,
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
      tags: ["SAP Finance", "Accenture", "Alumni Hall"],
      links: [
        { label: "bagas@accenture.com", href: "mailto:bagas@accenture.com" },
      ],
      tone: 1,
      drop: 8,
    },
    {
      id: "nabila-kusuma",
      name: "Nabila Kusuma, S.Kom.",
      role: "Enterprise Architect",
      team: "Bank Mandiri · Alumni 2022",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&h=256&q=80",
      bio: "Merancang arsitektur sistem perbankan terintegrasi dan tata kelola teknologi informasi berbasis TOGAF di Bank Mandiri.",
      tags: ["Core Banking", "Mandiri", "TOGAF"],
      links: [
        { label: "nabila@mandiri.co.id", href: "mailto:nabila@mandiri.co.id" },
      ],
      tone: 2,
      drop: 20,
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
