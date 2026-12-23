"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_PILLAR_ICON_IDS, ABOUT_PILLARS_VISUALS_KEY, type AboutPillarIconId, type AboutPillarsVisualSettings } from "@/lib/content/about-pillars-visuals";
import type { SaveState } from "../content-actions";
export async function saveAboutPillarsVisuals(_previous: SaveState, form: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  let raw: unknown;
  try { raw = JSON.parse(String(form.get("settings") ?? "")); } catch { return { error: "The pillar illustration settings could not be read. Please reload and try again." }; }
  if (!raw || typeof raw !== "object") return { error: "The illustration settings are invalid." };
  const data = raw as Record<string, unknown>;
  if (!["cascade", "rise", "still"].includes(String(data.motion))) return { error: "Choose an approved animation style." };
  if (!["stone", "green", "blue", "gold"].includes(String(data.palette))) return { error: "Choose an approved color palette." };
  const ids = await prisma.corePillar.findMany({ select: { key: true } });
  const allowedKeys = new Set(ids.map((item) => item.key));
  const icons: Record<string, AboutPillarIconId> = {};
  if (data.icons && typeof data.icons === "object" && !Array.isArray(data.icons)) {
    for (const [key, icon] of Object.entries(data.icons)) {
      if (!allowedKeys.has(key) || !ABOUT_PILLAR_ICON_IDS.includes(icon as AboutPillarIconId)) return { error: "Choose a listed icon for each current pillar." };
      icons[key] = icon as AboutPillarIconId;
    }
  }
  const roofLabel = String(data.roofLabel ?? "APRF").trim().slice(0, 24) || "APRF";
  const settings: AboutPillarsVisualSettings = {
    configured: true, motion: data.motion as AboutPillarsVisualSettings["motion"], palette: data.palette as AboutPillarsVisualSettings["palette"],
    showRoof: data.showRoof === true, showBase: data.showBase === true, showSymbols: data.showSymbols === true, roofLabel, icons,
  };
  const content = JSON.stringify(settings), previous = await prisma.siteContent.findUnique({ where: { key: ABOUT_PILLARS_VISUALS_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: ABOUT_PILLARS_VISUALS_KEY }, create: { key: ABOUT_PILLARS_VISUALS_KEY, title: "About core pillars illustration settings", content }, update: { content } });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: ABOUT_PILLARS_VISUALS_KEY, details: "Updated About core pillars illustration settings", ipAddress });
  updateTag(CACHE_TAGS.siteContent); updateTag(CACHE_TAGS.corePillars); refresh();
  return { ok: true, message: "Saved. The About core pillars illustration is updated." };
}
