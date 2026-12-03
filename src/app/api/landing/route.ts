import { NextResponse } from "next/server";
import { readLandingConfig } from "@/lib/landing-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = await readLandingConfig();
  return NextResponse.json({ status: "success", data: config });
}
