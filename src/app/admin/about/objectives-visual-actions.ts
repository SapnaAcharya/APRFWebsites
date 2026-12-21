"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_OBJECTIVES_VISUALS_KEY, OBJECTIVE_SCENE_IDS, DEFAULT_OBJECTIVE_LINKS, type AboutObjectivesVisualSettings, type ObjectiveSceneId } from "@/lib/content/about-objectives-visuals";
import type { SaveState } from "../content-actions";
export async function saveAboutObjectivesVisuals(_previous: SaveState, form: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  let raw: unknown;
  try { raw = JSON.parse(String(form.get("settings") ?? "")); } catch { return { error: "The objectives illustration settings could not be read. Please reload and try again." }; }
  if (!raw || typeof raw !== "object") return { error: "The illustration settings are invalid." };
  const data = raw as Record<string, unknown>;
  if (!["reveal", "flow", "still"].includes(String(data.motion))) return { error: "Choose an approved animation setting." };
  if (!["brand", "green", "blue", "gold"].includes(String(data.palette))) return { error: "Choose an approved color palette." };
  if (!data.artwork || typeof data.artwork !== "object" || Array.isArray(data.artwork)) return { error: "Choose an illustration for each objective." };
  const objectiveRows = await prisma.objective.findMany({ select: { key: true } });
  const validKeys = new Set(objectiveRows.map((row) => row.key));
  const artwork: AboutObjectivesVisualSettings["artwork"] = {};
  for (const [key, value] of Object.entries(data.artwork)) {
    if (!validKeys.has(key) || !value || typeof value !== "object") return { error: "One objective is no longer available. Reload the editor and try again." };
    const item = value as Record<string, unknown>, scene = String(item.scene);
    const mediaId = item.mediaId == null || item.mediaId === "" ? null : Number(item.mediaId);
    if (!OBJECTIVE_SCENE_IDS.includes(scene as ObjectiveSceneId)) return { error: `Choose an approved illustration for ${key}.` };
    if (mediaId !== null && (!Number.isInteger(mediaId) || mediaId < 1)) return { error: `Choose a valid Media Library image for ${key}.` };
    const href = String(item.href ?? DEFAULT_OBJECTIVE_LINKS[key] ?? "/about/objectives").trim();
    if (!/^\/(?!\/)[^\s]*$/.test(href)) return { error: `The link for ${key} must be an internal page path beginning with /.` };
    artwork[key] = { scene: scene as ObjectiveSceneId, mediaId, image: null, href };
  }
  const mediaIds = Object.values(artwork).flatMap((item) => item.mediaId ? [item.mediaId] : []);
  const mediaRows = mediaIds.length ? await prisma.media.findMany({ where: { id: { in: mediaIds }, mimeType: { startsWith: "image/" } }, select: { id: true } }) : [];
  if (mediaRows.length !== new Set(mediaIds).size) return { error: "One selected image is no longer available. Choose it again from the Media Library." };
  const settings: AboutObjectivesVisualSettings = {
    configured: true, motion: data.motion as AboutObjectivesVisualSettings["motion"], palette: data.palette as AboutObjectivesVisualSettings["palette"],
    showOrbit: data.showOrbit === true, showSpokes: data.showSpokes === true, showHub: data.showHub === true, artwork,
  };
  const content = JSON.stringify(settings), previous = await prisma.siteContent.findUnique({ where: { key: ABOUT_OBJECTIVES_VISUALS_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: ABOUT_OBJECTIVES_VISUALS_KEY }, create: { key: ABOUT_OBJECTIVES_VISUALS_KEY, title: "About objectives illustration settings", content }, update: { content } });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: ABOUT_OBJECTIVES_VISUALS_KEY, details: "Updated About objectives illustration settings", ipAddress });
  updateTag(CACHE_TAGS.siteContent); updateTag(CACHE_TAGS.objectives); updateTag(CACHE_TAGS.media); refresh();
  return { ok: true, message: "Saved. The About objectives illustration is updated." };
}
