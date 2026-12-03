import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "lse_admin_session";

const DEFAULT_EMAIL = process.env.ADMIN_EMAIL || "admin@lse.unand.ac.id";
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || "lseadmin2026";
const SESSION_SECRET = process.env.ADMIN_SECRET || "lse-unand-superadmin-2026-secret-key";

export interface AdminSession {
  email: string;
  name: string;
  role: "SUPER_ADMIN";
  exp: number;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
}

export function verifyCredentials(email: string, password: string): boolean {
  return email.trim().toLowerCase() === DEFAULT_EMAIL.toLowerCase() && password === DEFAULT_PASSWORD;
}

export function createSessionToken(email: string): string {
  const session: AdminSession = {
    email: email.trim().toLowerCase(),
    name: "Superadmin LSE",
    role: "SUPER_ADMIN",
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined | null): AdminSession | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = sign(payload);
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8")) as AdminSession;
    if (!decoded.exp || decoded.exp < Date.now()) return null;
    return decoded;
  } catch {
    return null;
  }
}

export function getAdminSessionFromCookies(): AdminSession | null {
  const cookieStore = cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
