"use client";

import * as React from "react";
import TeamLanyardRail from "@/components/ui/team-lanyard-rail";
import { SlideTabs } from "@/components/ui/slide-tabs";
import { LseSectionWatermark } from "@/components/ui/lse-logo-shadow";
import { useLandingConfig } from "@/components/LandingProvider";
import { Users, Award } from "lucide-react";

export default function AssistantTeam() {
  const { team } = useLandingConfig();
  const [activeTab, setActiveTab] = React.useState<"active" | "alumni">("active");
  const currentMembers =
    activeTab === "active" ? team.activeMembers : team.alumniMembers;

  return (
    <section
      className="relative min-h-[100svh] sm:min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[#EFDFBB] py-8 sm:py-5"
    >
      <LseSectionWatermark tone="warm" variant="tr-bl" />

      {/* Header & Tabs */}
      <div className="relative z-10 mt-0 sm:-mt-5 mb-2.5 sm:mb-4 mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#722F37]/60">
          {team.eyebrow}
        </p>
        <h2 className="mb-2 sm:mb-4 text-[1.95rem] font-normal leading-[1.08] tracking-[0.01em] text-[#722F37] sm:text-[3rem] lg:text-[3.5rem]">
          {team.heading}
        </h2>
        <p className="mx-auto max-w-2xl text-xs leading-snug text-[#722F37]/80">
          {team.subtitle}
        </p>

        {/* Tab Controls */}
        <div className="mt-3 flex justify-center">
          <SlideTabs
            value={activeTab}
            onValueChange={setActiveTab}
            tabs={[
              {
                value: "active",
                icon: <Users className="h-3.5 w-3.5 shrink-0" />,
                label: "Asisten Aktif",
              },
              {
                value: "alumni",
                icon: <Award className="h-3.5 w-3.5 shrink-0" />,
                label: `Alumni Hall of Fame (${team.alumniMembers.length})`,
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
