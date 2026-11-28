"use client";

import * as React from "react";
import TigerTearReveal from "@/components/ui/tiger-tear-reveal";

interface HeroSectionProps {
  onExploreClick?: () => void;
  onRecruitmentClick?: () => void;
}

export function HeroSection(_props: HeroSectionProps) {
  return (
    <TigerTearReveal
      tagline="LABORATORY OF SYSTEM"
      word="ENTERPRISE"
      paper="#EFDFBB"
      ink="#722F37"
      taglineColor="#4E1D23"
      eyeColor="#f0a526"
      furColor="#d9832c"
      height="100svh"
      scrollDistance="160svh"
      hint={true}
    />
  );
}

export default HeroSection;
