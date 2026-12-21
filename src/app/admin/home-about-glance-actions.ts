"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { HOME_ABOUT_GLANCE_KEY as KEY, HOME_ABOUT_GLANCE_MOTIONS, HOME_ABOUT_GLANCE_PALETTES, type HomeAboutGlanceSettings } from "@/lib/content/home-about-glance";
import type { SaveState } from "./content-actions";
function lines(data: FormData, key: string): string[] {
  return String(data.get(key) ?? "").replace(/\r\n?/g, "\n").split("\n").map((s) => s.trim()).filter(Boolean);
}
export async function saveHomeAboutGlance(_previous: SaveState, data: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const challenges = lines(data, "challenges"), empowers = lines(data, "empowers");
  if (!challenges.length || challenges.length > 6) return { error: "Enter between one and six challenges, one per line." };
  if (!empowers.length || empowers.length > 6) return { error: "Enter between one and six groups APRF empowers, one per line." };
  if ([...challenges, ...empowers].some((item) => item.length > 100)) return { error: "Each diagram label must be 100 characters or fewer." };
  const motion = String(data.get("motion") ?? ""), palette = String(data.get("palette") ?? "");
  if (!HOME_ABOUT_GLANCE_MOTIONS.includes(motion as HomeAboutGlanceSettings["motion"])) return { error: "Choose a listed animation style." };
  if (!HOME_ABOUT_GLANCE_PALETTES.includes(palette as HomeAboutGlanceSettings["palette"])) return { error: "Choose a listed color palette." };
  const settings: HomeAboutGlanceSettings = {
    configured: true, challenges, empowers,
    motion: motion as HomeAboutGlanceSettings["motion"], palette: palette as HomeAboutGlanceSettings["palette"],
    showConnections: data.get("showConnections") === "on", showHub: data.get("showHub") === "on", showPeopleIcons: data.get("showPeopleIcons") === "on",
  };
  const content = JSON.stringify(settings), previous = await prisma.siteContent.findUnique({ where: { key: KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: KEY }, create: { key: KEY, title: "Homepage About APRF diagram settings", content }, update: { content } });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: KEY, details: "Updated homepage About APRF diagram content and appearance", ipAddress });
  updateTag(CACHE_TAGS.siteContent); refresh();
  return { ok: true, message: "Saved. The About APRF diagram is updated." };
}
export async function resetHomeAboutGlance() {
  const admin = await requireAdmin();
  const { count } = await prisma.siteContent.deleteMany({ where: { OR: [
    { key: KEY },
    { key: { startsWith: "page.home.about.challenges." } },
    { key: { startsWith: "page.home.about.empower." } },
  ] } });
  if (!count) return;
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: KEY, details: "Restored default homepage About APRF diagram", ipAddress });
  updateTag(CACHE_TAGS.siteContent); refresh();
}
