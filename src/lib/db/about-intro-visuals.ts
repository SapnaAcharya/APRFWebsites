import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_INTRO_ICONS, ABOUT_INTRO_VISUALS_KEY, DEFAULT_ABOUT_INTRO_VISUALS, type AboutIntroItem, type AboutIntroVisualSettings } from "@/lib/content/about-intro-visuals";
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const clean = (v: unknown, fallback: string, max: number) => typeof v === "string" && v.trim() ? v.trim().slice(0, max) : fallback;
export async function getAboutIntroVisuals(): Promise<AboutIntroVisualSettings> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.media);
  const row = await prisma.siteContent.findUnique({ where: { key: ABOUT_INTRO_VISUALS_KEY }, select: { content: true } });
  let data: unknown; try { data = row ? JSON.parse(row.content) : null; } catch { data = null; }
  if (!isRecord(data)) return DEFAULT_ABOUT_INTRO_VISUALS;
  const zones = Array.isArray(data.zones) ? data.zones.slice(0, 6) : [];
  const ids = zones.flatMap((z) => isRecord(z) && Array.isArray(z.items) ? z.items.map((item) => isRecord(item) ? Number(item.mediaId) : 0) : []).filter((id) => Number.isInteger(id) && id > 0);
  const media = await prisma.media.findMany({ where: { id: { in: ids }, mimeType: { startsWith: "image/" } }, select: { id: true, path: true } });
  const paths = new Map(media.map((item) => [item.id, item.path]));
  const savedZones = zones.flatMap((zone, zoneIndex) => {
    if (!isRecord(zone)) return [];
    const fallback = DEFAULT_ABOUT_INTRO_VISUALS.zones[zoneIndex % DEFAULT_ABOUT_INTRO_VISUALS.zones.length];
    const items = (Array.isArray(zone.items) ? zone.items.slice(0, 6) : []).flatMap((item, itemIndex): AboutIntroItem[] => {
      if (!isRecord(item)) return [];
      const fallbackItem = fallback.items[itemIndex % fallback.items.length];
      const id = Number(item.mediaId), mediaId = paths.has(id) ? id : null;
      return [{ text: clean(item.text, fallbackItem.text, 120), icon: ABOUT_INTRO_ICONS.includes(item.icon as AboutIntroItem["icon"]) ? item.icon as AboutIntroItem["icon"] : fallbackItem.icon, mediaId, image: mediaId ? paths.get(mediaId)! : null }];
    });
    return [{ id: clean(zone.id, `zone-${zoneIndex + 1}`, 32).replace(/[^a-zA-Z0-9_-]/g, "-"), label: clean(zone.label, fallback.label, 100), items: items.length ? items : fallback.items }];
  });
  const validZones = savedZones.length ? savedZones : DEFAULT_ABOUT_INTRO_VISUALS.zones;
  return {
    configured: true, zones: validZones,
    motion: ["draw", "flow", "still"].includes(String(data.motion)) ? data.motion as AboutIntroVisualSettings["motion"] : DEFAULT_ABOUT_INTRO_VISUALS.motion,
    palette: ["domain", "green", "blue", "gold"].includes(String(data.palette)) ? data.palette as AboutIntroVisualSettings["palette"] : DEFAULT_ABOUT_INTRO_VISUALS.palette,
    showBridge: typeof data.showBridge === "boolean" ? data.showBridge : true,
    showNepalMap: typeof data.showNepalMap === "boolean" ? data.showNepalMap : DEFAULT_ABOUT_INTRO_VISUALS.showNepalMap,
    mapCaption: clean(data.mapCaption, DEFAULT_ABOUT_INTRO_VISUALS.mapCaption, 140),
  };
}
