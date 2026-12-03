import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, createSessionToken, verifyCredentials } from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = (await req.json()) as { email?: string; password?: string };
    if (!email || !password || !verifyCredentials(email, password)) {
      return NextResponse.json(
        { error: "Email atau kata sandi admin tidak sesuai." },
        { status: 401 }
      );
    }

    const token = createSessionToken(email);
    const res = NextResponse.json({
      status: "success",
      user: { email: email.trim().toLowerCase(), name: "Superadmin LSE", role: "SUPER_ADMIN" },
    });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Gagal memproses login." }, { status: 400 });
  }
}
