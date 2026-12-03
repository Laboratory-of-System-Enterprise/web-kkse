import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSessionFromCookies } from "@/lib/admin-auth";
import { readLandingConfig, writeLandingConfig } from "@/lib/landing-store";
import type { LandingConfig } from "@/lib/landing-config";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const config = await readLandingConfig();
  return NextResponse.json({ status: "success", data: config });
}

export async function PATCH(req: NextRequest) {
  const session = getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as Partial<LandingConfig>;
    const updated = await writeLandingConfig(body);
    revalidatePath("/");
    return NextResponse.json({ status: "success", data: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menyimpan konfigurasi landing page." },
      { status: 500 }
    );
  }
}
