"use client";

import * as React from "react";
import FloatingNavbar from "@/components/FloatingNavbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import PracticumModules from "@/components/PracticumModules";
import DivisionsSection from "@/components/DivisionsSection";
import AssistantTeam from "@/components/AssistantTeam";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { LandingProvider } from "@/components/LandingProvider";
import { LseLogoShadow } from "@/components/ui/lse-logo-shadow";
import { FooterDeck } from "@/components/ui/footer-deck";
import type { LandingConfig } from "@/lib/landing-config";

export default function HomeClient({ initialConfig }: { initialConfig: LandingConfig }) {
  return (
    <LandingProvider initialConfig={initialConfig}>
      <div className="relative min-h-screen flex flex-col bg-[#240B0E] text-foreground overflow-x-clip">
        <FloatingNavbar />

        <main className="flex-1">
          <div id="beranda" className="relative bg-[#140608] pb-7 sm:pb-9">
            <HeroSection />
          </div>

          <FooterDeck
            renderCanvas={(watermarkRef) => (
              <>
                <div
                  ref={watermarkRef}
                  aria-hidden="true"
                  className="pointer-events-none sticky top-0 z-0 flex h-[100svh] sm:h-[100dvh] -mb-[100svh] sm:-mb-[100dvh] items-center justify-center overflow-hidden select-none will-change-transform [transform:translateZ(0)] [contain:layout_paint]"
                >
                  <LseLogoShadow className="w-[min(115vw,560px)] sm:w-[min(78vw,900px)] -rotate-[10deg] text-[#D8C398]/[0.20]" />
                </div>

                <div id="tentang-lab" className="relative z-10 scroll-mt-14 sm:scroll-mt-16">
                  <AboutSection />
                </div>

                <div id="kegiatan-lab" className="relative z-10 scroll-mt-16 sm:scroll-mt-20">
                  <ActivitiesSection />
                </div>

                <div id="modul-praktikum" className="relative z-10 scroll-mt-16 sm:scroll-mt-20">
                  <PracticumModules />
                </div>

                <div id="divisi-lab" className="relative z-10 scroll-mt-16 sm:scroll-mt-20">
                  <DivisionsSection />
                </div>

                <div id="tim-asisten" className="relative z-10 scroll-mt-16 sm:scroll-mt-20">
                  <AssistantTeam />
                </div>

                <div id="kontak" className="relative z-10 scroll-mt-16 sm:scroll-mt-20">
                  <ContactSection />
                </div>
              </>
            )}
            footer={<Footer />}
          />
        </main>
      </div>
    </LandingProvider>
  );
}
