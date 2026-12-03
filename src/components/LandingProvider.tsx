"use client";

import * as React from "react";
import { DEFAULT_LANDING_CONFIG, type LandingConfig } from "@/lib/landing-config";

const LandingContext = React.createContext<LandingConfig>(DEFAULT_LANDING_CONFIG);

export function LandingProvider({
  initialConfig,
  children,
}: {
  initialConfig: LandingConfig;
  children: React.ReactNode;
}) {
  return (
    <LandingContext.Provider value={initialConfig}>
      {children}
    </LandingContext.Provider>
  );
}

export function useLandingConfig(): LandingConfig {
  return React.useContext(LandingContext);
}
