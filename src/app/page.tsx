import HomeClient from "@/components/HomeClient";
import { readLandingConfig } from "@/lib/landing-store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const initialConfig = await readLandingConfig();
  return <HomeClient initialConfig={initialConfig} />;
}
