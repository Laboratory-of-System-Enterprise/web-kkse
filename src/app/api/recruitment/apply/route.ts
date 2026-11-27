import { NextRequest, NextResponse } from "next/server";
import { applicationsStore, ApplicationRecord } from "@/lib/data/labData";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, nim, email, gpa, division, portfolioUrl, motivation } = body;

    if (!name || !nim || !email || !gpa || !division) {
      return NextResponse.json(
        { error: "Mohon lengkapi semua kolom bertanda bintang (*)." },
        { status: 400 }
      );
    }

    // Verify GPA format
    const parsedGpa = parseFloat(gpa);
    if (isNaN(parsedGpa) || parsedGpa < 0 || parsedGpa > 4.0) {
      return NextResponse.json(
        { error: "Format IPK tidak valid. Masukkan angka antara 0.00 hingga 4.00." },
        { status: 400 }
      );
    }

    // Check duplicate NIM in memory store
    const existing = applicationsStore.find((app) => app.nim === nim.trim());
    if (existing) {
      return NextResponse.json(
        { error: `NIM ${nim} sudah pernah mengajukan pendaftaran sebelumnya.` },
        { status: 400 }
      );
    }

    const newRecord: ApplicationRecord = {
      id: `APP-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: name.trim(),
      nim: nim.trim(),
      email: email.trim(),
      gpa: parsedGpa.toFixed(2),
      division,
      portfolioUrl: portfolioUrl?.trim(),
      motivation: motivation?.trim(),
      submittedAt: new Date().toISOString(),
      status: "PENDING",
    };

    applicationsStore.push(newRecord);

    return NextResponse.json({
      status: "success",
      message: `Selamat ${newRecord.name}! Berkas pendaftaran Anda telah berhasil dicatat dengan Nomor Registrasi: ${newRecord.id}. Tim koordinator lab akan menghubungi melalui email ${newRecord.email}.`,
      registrationId: newRecord.id,
      timestamp: newRecord.submittedAt,
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan internal saat memproses pendaftaran." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "success",
    totalApplications: applicationsStore.length,
    applications: applicationsStore,
  });
}
