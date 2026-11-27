"use client";

import * as React from "react";
import { initialAssistants, Assistant } from "@/lib/data/labData";
import { Users, Mail, Award, Sparkles, Shirt, ShieldCheck, ExternalLink } from "lucide-react";

export default function AssistantTeam() {
  const [activeTab, setActiveTab] = React.useState<"active" | "alumni">("active");
  const [assistants, setAssistants] = React.useState<Assistant[]>(initialAssistants);

  React.useEffect(() => {
    fetch("/api/assistants")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.assistants)) {
          setAssistants(data.assistants);
        }
      })
      .catch(() => {
        // Fallback to initialAssistants
      });
  }, []);

  const filteredTeam = assistants.filter((a) => a.status === activeTab);

  return (
    <section id="tim-asisten" className="py-24 bg-gradient-to-b from-[#0F0708] via-[#160B0D] to-[#0F0708] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#561C24]/50 border border-[#C7B7A3]/30 text-xs font-semibold text-[#E8D8C4] tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C7B7A3]" />
            CORPS ASISTEN LABORATORIUM
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#E8D8C4] tracking-tight mb-6">
            Punggawa & Alumni Kehormatan
          </h2>
          <p className="text-base sm:text-lg text-[#C7B7A3] leading-relaxed">
            Mengenal tim asisten laboratorium yang mengampu asistensi modul praktikum, riset terapan, serta jejaring alumni yang berkarier di industri konsultansi enterprise nasional.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-[#220E12] border border-[#561C24] gap-2">
            <button
              onClick={() => setActiveTab("active")}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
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
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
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

        {/* Assistant Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredTeam.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl bg-[#160B0D] border-2 border-[#561C24] hover:border-[#C7B7A3]/60 transition-all duration-300 shadow-xl shadow-black/40 relative overflow-hidden group"
            >
              {/* Top Accent Strip */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#6D2932] via-[#C7B7A3] to-[#561C24]" />

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#561C24] border border-[#C7B7A3]/30 text-[11px] font-mono font-bold text-[#E8D8C4]">
                      {item.idCard}
                    </span>
                    <span className="text-xs text-[#C7B7A3] font-medium">
                      {item.generation}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#E8D8C4] group-hover:text-white transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#C7B7A3] mt-0.5">
                    {item.role}
                  </p>
                </div>

                {/* ID Badge Icon */}
                <div className="w-12 h-12 rounded-2xl bg-[#220E12] border border-[#561C24] flex items-center justify-center shrink-0 text-[#E8D8C4] group-hover:border-[#C7B7A3]/50 transition-colors">
                  <ShieldCheck className="w-6 h-6 text-[#C7B7A3]" />
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="text-xs text-[#C7B7A3]">
                  <span className="font-semibold text-[#E8D8C4]">Divisi / Afiliasi: </span>
                  {item.division}
                </div>
                <div className="text-xs text-[#C7B7A3]">
                  <span className="font-semibold text-[#E8D8C4]">Spesialisasi: </span>
                  {item.specialization}
                </div>
              </div>

              {/* Lab Uniform / Jacket Badge */}
              <div className="p-3.5 rounded-2xl bg-[#220E12] border border-[#561C24] flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2.5 text-xs text-[#C7B7A3]">
                  <Shirt className="w-4 h-4 text-[#E8D8C4]" />
                  <span>Seragam Resmi Jas LSE:</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-md bg-[#561C24] border border-[#C7B7A3]/30 text-[11px] font-bold text-[#E8D8C4]">
                  {item.jacketSize}
                </span>
              </div>

              {/* Bottom Email Contact */}
              <div className="pt-4 border-t border-[#3A1218] flex items-center justify-between">
                <a
                  href={`mailto:${item.email}`}
                  className="inline-flex items-center gap-2 text-xs text-[#C7B7A3] hover:text-[#E8D8C4] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#E8D8C4]" />
                  <span>{item.email}</span>
                </a>
                <span className="text-[11px] text-[#C7B7A3]/60 italic">Official Verified</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
