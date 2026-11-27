"use client";

import * as React from "react";
import { initialProjects, EnterpriseProject } from "@/lib/data/labData";
import { Briefcase, ExternalLink, Sparkles, TrendingUp, ShieldCheck } from "lucide-react";

export default function ProjectShowcase() {
  const [projects, setProjects] = React.useState<EnterpriseProject[]>(initialProjects);

  React.useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.projects)) {
          setProjects(data.projects);
        }
      })
      .catch(() => {
        // Fallback to initialProjects
      });
  }, []);

  return (
    <section id="proyek" className="py-24 bg-[#0F0708] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#561C24]/50 border border-[#C7B7A3]/30 text-xs font-semibold text-[#E8D8C4] tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C7B7A3]" />
            KARYA & REKAYASA SISTEM TERAPAN
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#E8D8C4] tracking-tight mb-6">
            Portofolio Proyek Enterprise
          </h2>
          <p className="text-base sm:text-lg text-[#C7B7A3] leading-relaxed">
            Studi kasus dan implementasi nyata solusi enterprise yang dikembangkan oleh tim asisten dan peneliti laboratorium bersama mitra industri.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl bg-[#160B0D] border-2 border-[#561C24] hover:border-[#C7B7A3]/60 transition-all duration-300 shadow-xl shadow-black/40 flex flex-col justify-between group"
            >
              <div>
                {/* Header Badge & Category */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#561C24] border border-[#C7B7A3]/30 text-[11px] font-semibold text-[#E8D8C4]">
                    {item.category}
                  </span>
                  <span className="px-3 py-0.5 rounded-full bg-[#6D2932]/40 text-[11px] font-mono text-[#C7B7A3] border border-[#6D2932]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#E8D8C4] group-hover:text-white transition-colors mb-2">
                  {item.title}
                </h3>

                <div className="text-xs text-[#C7B7A3] flex items-center gap-2 mb-4">
                  <Briefcase className="w-3.5 h-3.5 text-[#E8D8C4]" />
                  <span>Mitra / Konteks: {item.client}</span>
                </div>

                <p className="text-sm text-[#C7B7A3] leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Impact Metric Callout */}
                <div className="p-4 rounded-2xl bg-[#220E12] border border-[#561C24] flex items-start gap-3 mb-6">
                  <TrendingUp className="w-5 h-5 text-[#E8D8C4] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C7B7A3] block">
                      Dampak Terukur
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#E8D8C4]">
                      {item.metrics}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom: Tech Stack & Link */}
              <div className="pt-6 border-t border-[#3A1218] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.stack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-md bg-[#220E12] border border-[#3A1218] text-[11px] font-medium text-[#C7B7A3]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#kontak"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8D8C4] hover:text-white group-hover:underline"
                >
                  <span>Detail Studi Kasus</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
