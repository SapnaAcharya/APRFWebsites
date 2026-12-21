"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_CHALLENGES_KEY, ABOUT_CHALLENGE_AREAS, type AboutChallengeAreaId, type AboutChallengeSettings } from "@/lib/content/about-challenges";
import type { SaveState } from "../content-actions";

export async function saveAboutChallenges(_previous: SaveState, form: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  let raw: unknown;
  try { raw = JSON.parse(String(form.get("settings") ?? "")); } catch { return { error: "The diagram settings could not be read. Please reload and try again." }; }
  if (!raw || typeof raw !== "object") return { error: "The diagram settings are invalid." };
  const data = raw as Record<string, unknown>;
  if (!Array.isArray(data.areas) || data.areas.length < 1 || data.areas.length > 3) return { error: "Keep one to three research domains in the diagram." };
  if (!["meet", "pulse", "still"].includes(String(data.motion))) return { error: "Choose an approved motion setting." };
  if (!["domains", "green", "blue", "gold"].includes(String(data.palette))) return { error: "Choose an approved color palette." };
  const seen = new Set<string>();
  const areas: AboutChallengeSettings["areas"] = [];
  for (const [i, item] of data.areas.entries()) {
    if (!item || typeof item !== "object") return { error: `Research domain ${i + 1} is invalid.` };
    const area = item as Record<string, unknown>, id = String(area.id), label = String(area.label ?? "").trim();
    if (!ABOUT_CHALLENGE_AREAS.includes(id as AboutChallengeAreaId) || seen.has(id)) return { error: "Each research domain can appear only once." };
    if (!label || label.length > 60) return { error: `Domain names must be 1–60 characters (domain ${i + 1}).` };
    seen.add(id); areas.push({ id: id as AboutChallengeAreaId, label, visible: area.visible !== false });
  }
  if (areas.filter((area) => area.visible).length < 2) return { error: "Keep at least two research domains visible so the overlap diagram remains clear." };
  const text = (key: string, fallback: string, max: number) => {
    const value = String(data[key] ?? "").trim();
    return value ? value.slice(0, max) : fallback;
  };
  const settings: AboutChallengeSettings = {
    configured: true, areas,
    motion: data.motion as AboutChallengeSettings["motion"], palette: data.palette as AboutChallengeSettings["palette"],
    showNepalRing: data.showNepalRing === true, showBeyondRing: data.showBeyondRing === true, showCore: data.showCore === true,
    nepalLabel: text("nepalLabel", "Nepal", 40), beyondLabel: text("beyondLabel", "and beyond", 40), coreLabel: text("coreLabel", "APRF", 12),
  };
  const content = JSON.stringify(settings), previous = await prisma.siteContent.findUnique({ where: { key: ABOUT_CHALLENGES_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: ABOUT_CHALLENGES_KEY }, create: { key: ABOUT_CHALLENGES_KEY, title: "About challenges diagram settings", content }, update: { content } });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: ABOUT_CHALLENGES_KEY, details: "Updated About challenges diagram settings", ipAddress });
  updateTag(CACHE_TAGS.siteContent); refresh();
  return { ok: true, message: "Saved. The About challenges diagram is updated." };
}
