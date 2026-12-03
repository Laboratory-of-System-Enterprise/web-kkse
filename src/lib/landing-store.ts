import fs from "fs/promises";
import path from "path";
import { DEFAULT_LANDING_CONFIG, type LandingConfig } from "@/lib/landing-config";
import type { InquiryMessage } from "@/lib/data/labData";

const DATA_DIR = path.join(process.cwd(), "data");
const CONFIG_FILE = path.join(DATA_DIR, "landing-config.json");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

export interface PersistedInquiry extends InquiryMessage {
  status?: "PENDING" | "REVIEWED";
}

function mergeConfig(partial: Partial<LandingConfig> | null | undefined): LandingConfig {
  if (!partial || typeof partial !== "object") return DEFAULT_LANDING_CONFIG;
  return {
    hero: { ...DEFAULT_LANDING_CONFIG.hero, ...(partial.hero ?? {}) },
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
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(CONFIG_FILE, JSON.stringify(merged, null, 2), "utf-8");
  return merged;
}

export async function readInquiries(): Promise<PersistedInquiry[]> {
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeInquiries(list: PersistedInquiry[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(list, null, 2), "utf-8");
}

export async function appendInquiry(item: PersistedInquiry): Promise<PersistedInquiry[]> {
  const list = await readInquiries();
  const updated = [item, ...list];
  await writeInquiries(updated);
  return updated;
}
