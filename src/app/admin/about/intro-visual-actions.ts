"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_INTRO_ICONS, ABOUT_INTRO_VISUALS_KEY, type AboutIntroVisualSettings } from "@/lib/content/about-intro-visuals";
import type { SaveState } from "../content-actions";

export async function saveAboutIntroVisuals(_previous: SaveState, form: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  let raw: unknown;
  try { raw = JSON.parse(String(form.get("settings") ?? "")); } catch { return { error: "The illustration settings could not be read. Please reload and try again." }; }
  if (!raw || typeof raw !== "object") return { error: "The illustration settings are invalid." };
  const data = raw as Record<string, unknown>;
  if (!Array.isArray(data.zones) || data.zones.length < 1 || data.zones.length > 6) return { error: "Add between one and six illustration zones." };
  if (!["draw", "flow", "still"].includes(String(data.motion))) return { error: "Choose an approved motion setting." };
  if (!["domain", "green", "blue", "gold"].includes(String(data.palette))) return { error: "Choose an approved color palette." };
  const zones: AboutIntroVisualSettings["zones"] = [];
  const ids = new Set<string>();
  for (const [i, value] of data.zones.entries()) {
    if (!value || typeof value !== "object") return { error: `Zone ${i + 1} is invalid.` };
    const z = value as Record<string, unknown>, id = String(z.id ?? "").replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 32) || `zone-${i+1}`;
    const label = String(z.label ?? "").trim();
    if (!label || label.length > 100 || ids.has(id)) return { error: `Give each zone a unique id and a label of 1–100 characters (zone ${i+1}).` };
    ids.add(id);
    if (!Array.isArray(z.items) || z.items.length < 1 || z.items.length > 6) return { error: `Zone ${i+1} needs one to six items.` };
    const items: AboutIntroVisualSettings["zones"][number]["items"] = [];
    for (const [j, entry] of z.items.entries()) {
      if (!entry || typeof entry !== "object") return { error: `Item ${j+1} in zone ${i+1} is invalid.` };
      const item = entry as Record<string, unknown>, text = String(item.text ?? "").trim(), icon = String(item.icon ?? "");
      const mediaId = item.mediaId == null || item.mediaId === "" ? null : Number(item.mediaId);
      if (!text || text.length > 120) return { error: `Each item needs text of 1–120 characters (zone ${i+1}, item ${j+1}).` };
      if (!ABOUT_INTRO_ICONS.includes(icon as typeof ABOUT_INTRO_ICONS[number])) return { error: `Choose an approved icon for zone ${i+1}, item ${j+1}.` };
      if (mediaId !== null && (!Number.isInteger(mediaId) || mediaId < 1)) return { error: "Choose a valid Media Library image." };
      items.push({ text, icon: icon as typeof ABOUT_INTRO_ICONS[number], mediaId, image: null });
    }
    zones.push({ id, label, items });
  }
  const mediaIds = zones.flatMap((z) => z.items.flatMap((item) => item.mediaId ? [item.mediaId] : []));
  const media = mediaIds.length ? await prisma.media.findMany({ where: { id: { in: mediaIds }, mimeType: { startsWith: "image/" } }, select: { id: true } }) : [];
  if (media.length !== new Set(mediaIds).size) return { error: "One selected image is no longer available. Choose it again from the Media Library." };
  const settings: AboutIntroVisualSettings = {
    configured: true, zones, motion: data.motion as AboutIntroVisualSettings["motion"], palette: data.palette as AboutIntroVisualSettings["palette"],
    showBridge: data.showBridge === true, showNepalMap: data.showNepalMap === true,
    mapCaption: String(data.mapCaption ?? "").trim().slice(0, 140) || "Rooted in Nepal, working beyond",
  };
  const content = JSON.stringify(settings);
  const previous = await prisma.siteContent.findUnique({ where: { key: ABOUT_INTRO_VISUALS_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: ABOUT_INTRO_VISUALS_KEY }, create: { key: ABOUT_INTRO_VISUALS_KEY, title: "About introduction illustration", content }, update: { content } });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: ABOUT_INTRO_VISUALS_KEY, details: "Updated About introduction illustration content and appearance", ipAddress });
  updateTag(CACHE_TAGS.siteContent); updateTag(CACHE_TAGS.media); refresh();
  return { ok: true, message: "Saved. The About introduction illustration is updated." };
}
