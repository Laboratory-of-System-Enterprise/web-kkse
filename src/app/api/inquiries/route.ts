import { NextRequest, NextResponse } from "next/server";
import { inquiriesStore, InquiryMessage } from "@/lib/data/labData";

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

    const newInquiry: InquiryMessage = {
      id: `INQ-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    inquiriesStore.push(newInquiry);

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
  return NextResponse.json({
    status: "success",
    totalInquiries: inquiriesStore.length,
    inquiries: inquiriesStore,
  });
}
