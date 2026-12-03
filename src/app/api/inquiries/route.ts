import { NextRequest, NextResponse } from "next/server";
import { appendInquiry, readInquiries, type PersistedInquiry } from "@/lib/landing-store";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Semua data nama, email, subjek, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    const newInquiry: PersistedInquiry = {
      id: `INQ-${Date.now()}`,
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject).trim(),
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
      status: "PENDING",
    };

    await appendInquiry(newInquiry);

    return NextResponse.json({
      status: "success",
      message: `Terima kasih Bapak/Ibu/Sdr ${newInquiry.name}. Pesan Anda mengenai "${newInquiry.subject}" telah diterima pengelola lab dan akan ditindaklanjuti.`,
      inquiryId: newInquiry.id,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses pengiriman pesan." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const inquiries = await readInquiries();
  return NextResponse.json({
    status: "success",
    totalInquiries: inquiries.length,
    inquiries,
  });
}
