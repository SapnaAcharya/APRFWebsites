"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_STORY_VISUALS_KEY, FINALE_ACTIONS, type AboutStoryVisualSettings } from "@/lib/content/about-story-visuals";
import type { SaveState } from "../content-actions";
export async function saveAboutStoryVisuals(_prev: SaveState, form: FormData): Promise<SaveState> {
  const admin = await requireAdmin(); let raw: unknown;
  try { raw = JSON.parse(String(form.get("settings") ?? "")); } catch { return { error: "The illustration settings could not be read. Reload and try again." }; }
  if (!raw || typeof raw !== "object") return { error: "The illustration settings are invalid." };
  const d = raw as Record<string, unknown>, mission = d.mission as Record<string, unknown>, finale = d.finale as Record<string, unknown>, people = d.people as Record<string, unknown>;
  if (!mission || !finale || !people || !["journey", "still"].includes(String(mission.motion)) || !["landscape", "green", "blue", "gold"].includes(String(mission.palette)) || !["arrival", "still"].includes(String(finale.motion)) || !["scroll", "still"].includes(String(people.motion)) || !["forest", "green", "blue", "gold"].includes(String(finale.palette))) return { error: "Choose one of the available animation and palette settings." };
  if (!Array.isArray(finale.actions) || finale.actions.length !== FINALE_ACTIONS.length) return { error: "Keep all three closing links in the illustration settings." };
  const actions: AboutStoryVisualSettings["finale"]["actions"] = [];
  for (const item of finale.actions) {
    if (!item || typeof item !== "object") return { error: "One closing link is invalid." };
    const action = item as Record<string, unknown>, id = FINALE_ACTIONS.find((candidate) => candidate.id === action.id)?.id;
    if (!id) return { error: "Choose a valid closing link." };
    const href = String(action.href ?? "").trim();
    if (!/^\/(?!\/)[^\s]*$/.test(href)) return { error: `The ${id} destination must be an internal path beginning with /.` };
    actions.push({ id, href, visible: action.visible !== false });
  }
  if (actions.filter((a) => a.visible).length === 0) return { error: "Keep at least one closing link visible." };
  const art = people.artwork as Record<string, unknown>;
  if (!art || typeof art !== "object") return { error: "Choose artwork for the people section." };
  const artwork = {} as AboutStoryVisualSettings["people"]["artwork"];
  for (const key of ["board", "team", "work"] as const) {
    const value = art[key] && typeof art[key] === "object" ? art[key] as Record<string, unknown> : {};
    const rawId = value.mediaId, mediaId = rawId == null || rawId === "" ? null : Number(rawId);
    if (mediaId !== null && (!Number.isInteger(mediaId) || mediaId < 1)) return { error: `Choose a valid Media Library image for ${key}.` };
    artwork[key] = { mediaId, image: null };
  }
  const mediaIds = Object.values(artwork).flatMap((item) => item.mediaId ? [item.mediaId] : []);
  const mediaRows = mediaIds.length ? await prisma.media.findMany({ where: { id: { in: mediaIds }, mimeType: { startsWith: "image/" } }, select: { id: true } }) : [];
  if (mediaRows.length !== new Set(mediaIds).size) return { error: "One selected image is no longer available. Choose it again from the Media Library." };
  const settings: AboutStoryVisualSettings = {
    configured: true,
    mission: { motion: mission.motion as AboutStoryVisualSettings["mission"]["motion"], palette: mission.palette as AboutStoryVisualSettings["mission"]["palette"], showSunrise: mission.showSunrise === true, showMountains: mission.showMountains === true, showTerraces: mission.showTerraces === true, showTrees: mission.showTrees === true, showMilestones: mission.showMilestones === true, showWalker: mission.showWalker === true, showFlag: mission.showFlag === true, showStartGate: mission.showStartGate === true },
    finale: { motion: finale.motion as AboutStoryVisualSettings["finale"]["motion"], palette: finale.palette as AboutStoryVisualSettings["finale"]["palette"], showStars: finale.showStars === true, showSun: finale.showSun === true, showMountains: finale.showMountains === true, showRoad: finale.showRoad === true, actions },
    people: { motion: people.motion as AboutStoryVisualSettings["people"]["motion"], artwork },
  };
  const content = JSON.stringify(settings), previous = await prisma.siteContent.findUnique({ where: { key: ABOUT_STORY_VISUALS_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: ABOUT_STORY_VISUALS_KEY }, create: { key: ABOUT_STORY_VISUALS_KEY, title: "About journey, finale and people visual settings", content }, update: { content } });
  const { ipAddress } = await getClientInfo(); await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: ABOUT_STORY_VISUALS_KEY, details: "Updated About journey, finale and people illustrations", ipAddress });
  updateTag(CACHE_TAGS.siteContent); updateTag(CACHE_TAGS.media); refresh();
  return { ok: true, message: "Saved. The About journey, closing scene and people illustrations are updated." };
}
