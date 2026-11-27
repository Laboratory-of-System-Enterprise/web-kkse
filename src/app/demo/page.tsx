import TeamLanyardRailDemo from "@/components/ui/demo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team Lanyard Rail Demo | Laboratory of System Enterprise",
  description: "Interactive 3D-physics Lanyard ID Badge Rail component demo from 21st.dev",
};

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center">
      <TeamLanyardRailDemo autoplay={true} />
    </main>
  );
}
