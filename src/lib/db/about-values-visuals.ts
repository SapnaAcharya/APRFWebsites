import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_VALUES_VISUALS_KEY, DEFAULT_ABOUT_VALUES_VISUALS, VALUE_SCENE_IDS, type AboutValuesVisualSettings } from "@/lib/content/about-values-visuals";
const record = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
export async function getAboutValuesVisuals(): Promise<AboutValuesVisualSettings> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.institutionalValues, CACHE_TAGS.media);
  const row = await prisma.siteContent.findUnique({ where: { key: ABOUT_VALUES_VISUALS_KEY }, select: { content: true } });
  let parsed: unknown; try { parsed = row ? JSON.parse(row.content) : null; } catch { parsed = null; }
  if (!record(parsed)) return DEFAULT_ABOUT_VALUES_VISUALS;
  const saved = record(parsed.artwork) ? parsed.artwork : {};
  const ids = Object.values(saved).flatMap((v) => record(v) ? [Number(v.mediaId)].filter((id) => Number.isInteger(id) && id > 0) : []);
  const media = ids.length ? await prisma.media.findMany({ where: { id: { in: ids }, mimeType: { startsWith: "image/" } }, select: { id: true, path: true } }) : [];
  const paths = new Map(media.map((m) => [m.id, m.path]));
  const artwork: AboutValuesVisualSettings["artwork"] = {};
  for (const [key, v] of Object.entries(saved)) if (record(v)) {
    const id = Number(v.mediaId), mediaId = paths.has(id) ? id : null;
    artwork[key] = { scene: VALUE_SCENE_IDS.includes(v.scene as typeof VALUE_SCENE_IDS[number]) ? v.scene as typeof VALUE_SCENE_IDS[number] : "integrity", mediaId, image: mediaId ? paths.get(mediaId)! : null };
  }
  return { configured: true, motion: ["settle", "snap", "still"].includes(String(parsed.motion)) ? parsed.motion as AboutValuesVisualSettings["motion"] : "settle", palette: ["forest", "green", "blue", "gold"].includes(String(parsed.palette)) ? parsed.palette as AboutValuesVisualSettings["palette"] : "forest", showDial: parsed.showDial !== false, showTicks: parsed.showTicks !== false, showNeedle: parsed.showNeedle !== false, showCenter: parsed.showCenter !== false, centerLabel: typeof parsed.centerLabel === "string" && parsed.centerLabel.trim() ? parsed.centerLabel.trim().slice(0, 20) : "APRF", artwork };
}
