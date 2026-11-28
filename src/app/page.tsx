"use client";

import * as React from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ResearchTracks from "@/components/ResearchTracks";
import ActivitiesSection from "@/components/ActivitiesSection";
import PracticumModules from "@/components/PracticumModules";
import ProjectShowcase from "@/components/ProjectShowcase";
import AssistantTeam from "@/components/AssistantTeam";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <HeroSection 
          onExploreClick={() => handleScrollToSection("tentang-lab")}
          onRecruitmentClick={() => handleScrollToSection("kegiatan-lab")}
        />
        <AboutSection />
        <ResearchTracks />
        <ActivitiesSection />
        <PracticumModules />
        <ProjectShowcase />
        <AssistantTeam />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
