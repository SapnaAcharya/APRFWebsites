import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_OBJECTIVES_VISUALS_KEY, DEFAULT_ABOUT_OBJECTIVES_VISUALS, DEFAULT_OBJECTIVE_LINKS, OBJECTIVE_SCENE_IDS, type AboutObjectivesVisualSettings } from "@/lib/content/about-objectives-visuals";
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
export async function getAboutObjectivesVisuals(): Promise<AboutObjectivesVisualSettings> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.objectives, CACHE_TAGS.media);
  const row = await prisma.siteContent.findUnique({ where: { key: ABOUT_OBJECTIVES_VISUALS_KEY }, select: { content: true } });
  let parsed: unknown; try { parsed = row ? JSON.parse(row.content) : null; } catch { parsed = null; }
  if (!isRecord(parsed)) return DEFAULT_ABOUT_OBJECTIVES_VISUALS;
  const saved = isRecord(parsed.artwork) ? parsed.artwork : {};
  const ids = Object.values(saved).flatMap((entry) => isRecord(entry) ? [Number(entry.mediaId)].filter((id) => Number.isInteger(id) && id > 0) : []);
  const media = ids.length ? await prisma.media.findMany({ where: { id: { in: ids }, mimeType: { startsWith: "image/" } }, select: { id: true, path: true } }) : [];
  const paths = new Map(media.map((item) => [item.id, item.path]));
  const artwork: AboutObjectivesVisualSettings["artwork"] = {};
  for (const [key, entry] of Object.entries(saved)) {
    if (!/^[a-z0-9_-]{1,50}$/i.test(key) || !isRecord(entry)) continue;
    const mediaIdCandidate = Number(entry.mediaId), mediaId = paths.has(mediaIdCandidate) ? mediaIdCandidate : null;
    const scene = OBJECTIVE_SCENE_IDS.includes(entry.scene as typeof OBJECTIVE_SCENE_IDS[number]) ? entry.scene as typeof OBJECTIVE_SCENE_IDS[number] : "policy-research";
    const href = typeof entry.href === "string" && /^\/(?!\/)[^\s]*$/.test(entry.href) ? entry.href : DEFAULT_OBJECTIVE_LINKS[key] ?? "/about/objectives";
    artwork[key] = { scene, mediaId, image: mediaId ? paths.get(mediaId)! : null, href };
  }
  return {
    configured: true,
    motion: ["reveal", "flow", "still"].includes(String(parsed.motion)) ? parsed.motion as AboutObjectivesVisualSettings["motion"] : "flow",
    palette: ["brand", "green", "blue", "gold"].includes(String(parsed.palette)) ? parsed.palette as AboutObjectivesVisualSettings["palette"] : "brand",
    showOrbit: typeof parsed.showOrbit === "boolean" ? parsed.showOrbit : true,
    showSpokes: typeof parsed.showSpokes === "boolean" ? parsed.showSpokes : true,
    showHub: typeof parsed.showHub === "boolean" ? parsed.showHub : true,
    artwork,
  };
}
