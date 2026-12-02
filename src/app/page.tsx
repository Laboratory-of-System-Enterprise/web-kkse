"use client";

import * as React from "react";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ResearchTracks from "@/components/ResearchTracks";
import ActivitiesSection from "@/components/ActivitiesSection";
import PracticumModules from "@/components/PracticumModules";
import DivisionsSection from "@/components/DivisionsSection";
import AssistantTeam from "@/components/AssistantTeam";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { SectionDeck, DeckSection } from "@/components/ui/section-deck";

export default function Home() {
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#240B0E] text-foreground overflow-x-clip">
      <SectionDeck>
        <main className="contents">
          <DeckSection index={0} anchorId="beranda">
            <HeroSection
              onExploreClick={() => handleScrollToSection("tentang-lab")}
              onRecruitmentClick={() => handleScrollToSection("kegiatan-lab")}
            />
          </DeckSection>

          <DeckSection index={1} anchorId="tentang-lab">
            <AboutSection />
          </DeckSection>

          <DeckSection index={2} anchorId="riset-klaster">
            <ResearchTracks />
          </DeckSection>

          <DeckSection index={3} anchorId="kegiatan-lab">
            <ActivitiesSection />
          </DeckSection>

          <DeckSection index={4} anchorId="modul-praktikum">
            <PracticumModules />
          </DeckSection>

          <DeckSection index={5} anchorId="divisi-lab">
            <DivisionsSection />
          </DeckSection>

          <DeckSection index={6} anchorId="tim-asisten">
            <AssistantTeam />
          </DeckSection>

          <DeckSection index={7} anchorId="kontak">
            <ContactSection />
          </DeckSection>
        </main>

        <DeckSection index={8} anchorId="footer" isLast>
          <Footer />
        </DeckSection>
      </SectionDeck>
    </div>
  );
}
