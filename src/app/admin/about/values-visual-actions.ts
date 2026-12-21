"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_VALUES_VISUALS_KEY, VALUE_SCENE_IDS, type AboutValuesVisualSettings, type ValueSceneId } from "@/lib/content/about-values-visuals";
import type { SaveState } from "../content-actions";
export async function saveAboutValuesVisuals(_prev: SaveState, form: FormData): Promise<SaveState> {
  const admin = await requireAdmin(); let raw: unknown;
  try { raw = JSON.parse(String(form.get("settings") ?? "")); } catch { return { error: "The compass settings could not be read. Reload and try again." }; }
  if (!raw || typeof raw !== "object") return { error: "The compass settings are invalid." };
  const d = raw as Record<string, unknown>;
  if (!["settle", "snap", "still"].includes(String(d.motion)) || !["forest", "green", "blue", "gold"].includes(String(d.palette))) return { error: "Choose a listed motion style and palette." };
  if (!d.artwork || typeof d.artwork !== "object" || Array.isArray(d.artwork)) return { error: "Choose an icon or image for the values." };
  const rows = await prisma.institutionalValue.findMany({ select: { key: true } }), keys = new Set(rows.map((r) => r.key));
  const artwork: AboutValuesVisualSettings["artwork"] = {};
  for (const [key, entry] of Object.entries(d.artwork)) {
    if (!keys.has(key) || !entry || typeof entry !== "object") return { error: "One value is no longer available. Reload and try again." };
    const item = entry as Record<string, unknown>, scene = String(item.scene), mediaId = item.mediaId == null || item.mediaId === "" ? null : Number(item.mediaId);
    if (!VALUE_SCENE_IDS.includes(scene as ValueSceneId)) return { error: `Choose an approved symbol for ${key}.` };
    if (mediaId !== null && (!Number.isInteger(mediaId) || mediaId < 1)) return { error: "Choose a valid Media Library image." };
    artwork[key] = { scene: scene as ValueSceneId, mediaId, image: null };
  }
  const mediaIds = Object.values(artwork).flatMap((a) => a.mediaId ? [a.mediaId] : []);
  const media = mediaIds.length ? await prisma.media.findMany({ where: { id: { in: mediaIds }, mimeType: { startsWith: "image/" } }, select: { id: true } }) : [];
  if (media.length !== new Set(mediaIds).size) return { error: "A selected image is no longer available. Choose it again from Media Library." };
  const settings: AboutValuesVisualSettings = { configured: true, motion: d.motion as AboutValuesVisualSettings["motion"], palette: d.palette as AboutValuesVisualSettings["palette"], showDial: d.showDial === true, showTicks: d.showTicks === true, showNeedle: d.showNeedle === true, showCenter: d.showCenter === true, centerLabel: String(d.centerLabel ?? "APRF").trim().slice(0, 20) || "APRF", artwork };
  const content = JSON.stringify(settings), previous = await prisma.siteContent.findUnique({ where: { key: ABOUT_VALUES_VISUALS_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: ABOUT_VALUES_VISUALS_KEY }, create: { key: ABOUT_VALUES_VISUALS_KEY, title: "About values compass settings", content }, update: { content } });
  const { ipAddress } = await getClientInfo(); await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: ABOUT_VALUES_VISUALS_KEY, details: "Updated About values compass settings", ipAddress });
  updateTag(CACHE_TAGS.siteContent); updateTag(CACHE_TAGS.institutionalValues); updateTag(CACHE_TAGS.media); refresh();
  return { ok: true, message: "Saved. The values compass is updated." };
}
