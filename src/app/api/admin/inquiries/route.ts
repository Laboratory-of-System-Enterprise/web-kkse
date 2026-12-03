import { NextRequest, NextResponse } from "next/server";
import { getAdminSessionFromCookies } from "@/lib/admin-auth";
import { readInquiries, writeInquiries } from "@/lib/landing-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const inquiries = await readInquiries();
  return NextResponse.json({ status: "success", data: inquiries });
}

export async function PATCH(req: NextRequest) {
  const session = getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id, status } = (await req.json()) as { id?: string; status?: "PENDING" | "REVIEWED" };
    if (!id || (status !== "PENDING" && status !== "REVIEWED")) {
      return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });
    }
    const list = await readInquiries();
    const updated = list.map((item) => (item.id === id ? { ...item, status } : item));
    await writeInquiries(updated);
    return NextResponse.json({ status: "success", data: updated });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui status." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = getAdminSessionFromCookies();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const id = req.nextUrl.searchParams.get("id");
    if (!id) return NextResponse.json({ error: "ID wajib disertakan." }, { status: 400 });
    const list = await readInquiries();
    const updated = list.filter((item) => item.id !== id);
    await writeInquiries(updated);
    return NextResponse.json({ status: "success", data: updated });
  } catch {
    return NextResponse.json({ error: "Gagal menghapus pesan." }, { status: 500 });
  }
}
