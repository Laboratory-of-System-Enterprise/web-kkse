import fs from "fs/promises";
import path from "path";
import { DEFAULT_LANDING_CONFIG, LEGACY_DEFAULT_HERO_IMAGE, type LandingConfig } from "@/lib/landing-config";

export interface InquiryMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const CONFIG_FILE = path.join(DATA_DIR, "landing-config.json");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

export interface PersistedInquiry extends InquiryMessage {
  status?: "PENDING" | "REVIEWED";
}

function getSupabaseConfig(): { url: string; key: string } | null {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!rawUrl || !key) return null;
  return { url: rawUrl.replace(/\/+$/, ""), key };
}

function supabaseHeaders(key: string, extra?: Record<string, string>): Record<string, string> {
  const isOpaqueKey = key.startsWith("sb_secret_") || key.startsWith("sb_publishable_");
  return {
    apikey: key,
    ...(isOpaqueKey ? {} : { Authorization: `Bearer ${key}` }),
    "Content-Type": "application/json",
    ...extra,
  };
}

function mergeConfig(partial: Partial<LandingConfig> | null | undefined): LandingConfig {
  if (!partial || typeof partial !== "object") return DEFAULT_LANDING_CONFIG;
  const rawHeroImage = partial.hero?.heroImage?.trim();
  const resolvedHeroImage =
    !rawHeroImage || rawHeroImage === LEGACY_DEFAULT_HERO_IMAGE
      ? DEFAULT_LANDING_CONFIG.hero.heroImage
      : rawHeroImage;
  return {
    hero: {
      ...DEFAULT_LANDING_CONFIG.hero,
      ...(partial.hero ?? {}),
      heroImage: resolvedHeroImage,
    },
    about: {
      ...DEFAULT_LANDING_CONFIG.about,
      ...(partial.about ?? {}),
      missions: Array.isArray(partial.about?.missions)
        ? partial.about.missions
        : DEFAULT_LANDING_CONFIG.about.missions,
    },
    activities: {
      ...DEFAULT_LANDING_CONFIG.activities,
      ...(partial.activities ?? {}),
      items: Array.isArray(partial.activities?.items)
        ? partial.activities.items
        : DEFAULT_LANDING_CONFIG.activities.items,
    },
    practicum: {
      ...DEFAULT_LANDING_CONFIG.practicum,
      ...(partial.practicum ?? {}),
      courses: Array.isArray(partial.practicum?.courses)
        ? partial.practicum.courses
        : DEFAULT_LANDING_CONFIG.practicum.courses,
    },
    divisions: {
      ...DEFAULT_LANDING_CONFIG.divisions,
      ...(partial.divisions ?? {}),
      items: Array.isArray(partial.divisions?.items)
        ? partial.divisions.items
        : DEFAULT_LANDING_CONFIG.divisions.items,
    },
    team: {
      ...DEFAULT_LANDING_CONFIG.team,
      ...(partial.team ?? {}),
      activeMembers: Array.isArray(partial.team?.activeMembers)
        ? partial.team.activeMembers
        : DEFAULT_LANDING_CONFIG.team.activeMembers,
      alumniMembers: Array.isArray(partial.team?.alumniMembers)
        ? partial.team.alumniMembers
        : DEFAULT_LANDING_CONFIG.team.alumniMembers,
    },
    contact: {
      ...DEFAULT_LANDING_CONFIG.contact,
      ...(partial.contact ?? {}),
      subjectOptions: Array.isArray(partial.contact?.subjectOptions)
        ? partial.contact.subjectOptions
        : DEFAULT_LANDING_CONFIG.contact.subjectOptions,
    },
    footer: { ...DEFAULT_LANDING_CONFIG.footer, ...(partial.footer ?? {}) },
    updatedAt: partial.updatedAt,
  };
}

export async function readLandingConfig(): Promise<LandingConfig> {
  const sb = getSupabaseConfig();
  if (sb) {
    try {
      const res = await fetch(
        `${sb.url}/rest/v1/landing_config?id=eq.default&select=config,updated_at`,
        {
          headers: supabaseHeaders(sb.key),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as Array<{
          config?: Partial<LandingConfig>;
          updated_at?: string;
        }>;
        if (Array.isArray(rows) && rows[0]?.config) {
          return mergeConfig({
            ...rows[0].config,
            updatedAt: rows[0].updated_at ?? rows[0].config.updatedAt,
          });
        }
      }
    } catch (err) {
      console.error("Supabase readLandingConfig error:", err);
    }
    return DEFAULT_LANDING_CONFIG;
  }

  try {
    const raw = await fs.readFile(CONFIG_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LandingConfig>;
    return mergeConfig(parsed);
  } catch {
    return DEFAULT_LANDING_CONFIG;
  }
}

export async function writeLandingConfig(next: Partial<LandingConfig>): Promise<LandingConfig> {
  const current = await readLandingConfig();
  const merged = mergeConfig({
    ...current,
    ...next,
    updatedAt: new Date().toISOString(),
  });

  const sb = getSupabaseConfig();
  if (sb) {
    const res = await fetch(`${sb.url}/rest/v1/landing_config?on_conflict=id`, {
      method: "POST",
      headers: supabaseHeaders(sb.key, {
        Prefer: "resolution=merge-duplicates,return=representation",
      }),
      body: JSON.stringify({
        id: "default",
        config: merged,
        updated_at: merged.updatedAt,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Supabase error (${res.status}): ${text}`);
    }
    return merged;
  }

  if (process.env.VERCEL) {
    throw new Error(
      "Supabase belum dikonfigurasi di environment variables Vercel (NEXT_PUBLIC_SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY)."
    );
  }

  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(CONFIG_FILE, JSON.stringify(merged, null, 2), "utf-8");
  return merged;
}

interface SupabaseInquiryRow {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status?: "PENDING" | "REVIEWED";
  created_at?: string;
}

export async function readInquiries(): Promise<PersistedInquiry[]> {
  const sb = getSupabaseConfig();
  if (sb) {
    try {
      const res = await fetch(
        `${sb.url}/rest/v1/inquiries?select=id,name,email,subject,message,status,created_at&order=created_at.desc`,
        {
          headers: supabaseHeaders(sb.key),
          cache: "no-store",
        }
      );
      if (!res.ok) return [];
      const rows = (await res.json()) as SupabaseInquiryRow[];
      if (!Array.isArray(rows)) return [];
      return rows.map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        subject: row.subject,
        message: row.message,
        status: row.status ?? "PENDING",
        createdAt: row.created_at ?? new Date().toISOString(),
      }));
    } catch (err) {
      console.error("Supabase readInquiries error:", err);
      return [];
    }
  }

  try {
    const raw = await fs.readFile(INQUIRIES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeInquiries(list: PersistedInquiry[]): Promise<void> {
  if (process.env.VERCEL && !getSupabaseConfig()) {
    throw new Error("Supabase belum dikonfigurasi di Vercel.");
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(list, null, 2), "utf-8");
}

export async function appendInquiry(item: PersistedInquiry): Promise<PersistedInquiry[]> {
  const sb = getSupabaseConfig();
  if (sb) {
    const res = await fetch(`${sb.url}/rest/v1/inquiries`, {
      method: "POST",
      headers: supabaseHeaders(sb.key, {
        Prefer: "return=representation",
      }),
      body: JSON.stringify({
        id: item.id,
        name: item.name,
        email: item.email,
        subject: item.subject,
        message: item.message,
        status: item.status ?? "PENDING",
        created_at: item.createdAt,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Supabase error (${res.status}): ${text}`);
    }
    return readInquiries();
  }

  const list = await readInquiries();
  const updated = [item, ...list];
  await writeInquiries(updated);
  return updated;
}

export async function updateInquiryStatus(
  id: string,
  status: "PENDING" | "REVIEWED"
): Promise<PersistedInquiry[]> {
  const sb = getSupabaseConfig();
  if (sb) {
    const res = await fetch(
      `${sb.url}/rest/v1/inquiries?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: supabaseHeaders(sb.key),
        body: JSON.stringify({ status }),
        cache: "no-store",
      }
    );
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Supabase error (${res.status}): ${text}`);
    }
    return readInquiries();
  }

  const list = await readInquiries();
  const updated = list.map((item) => (item.id === id ? { ...item, status } : item));
  await writeInquiries(updated);
  return updated;
}

export async function deleteInquiry(id: string): Promise<PersistedInquiry[]> {
  const sb = getSupabaseConfig();
  if (sb) {
    const res = await fetch(
      `${sb.url}/rest/v1/inquiries?id=eq.${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: supabaseHeaders(sb.key),
        cache: "no-store",
      }
    );
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Supabase error (${res.status}): ${text}`);
    }
    return readInquiries();
  }

  const list = await readInquiries();
  const updated = list.filter((item) => item.id !== id);
  await writeInquiries(updated);
  return updated;
}
