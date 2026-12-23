import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { DEFAULT_HOME_VISION_MISSION_VISUALS as DEFAULT, HOME_VISION_MISSION_VISUALS_KEY as KEY, HOME_VM_ICONS, HOME_VM_MOTIONS, HOME_VM_PALETTES, type HomeVisionMissionVisuals, type HomeVmArtwork } from "@/lib/content/home-vision-mission";
const record = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
export async function getHomeVisionMissionVisuals(): Promise<HomeVisionMissionVisuals> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.media);
  const row = await prisma.siteContent.findUnique({ where: { key: KEY }, select: { content: true } });
  let saved: unknown; try { saved = row ? JSON.parse(row.content) : null; } catch { saved = null; }
  if (!record(saved)) return DEFAULT;
  const getArtwork = async (key: "missionArtwork" | "visionArtwork"): Promise<HomeVmArtwork[]> => {
    const values = Array.isArray(saved[key]) ? saved[key] as unknown[] : [];
    const ids = values.map((v) => record(v) ? Number(v.mediaId) : 0).filter((id) => Number.isInteger(id) && id > 0);
    const media = await prisma.media.findMany({ where: { id: { in: ids }, mimeType: { startsWith: "image/" } }, select: { id: true, path: true } });
    const paths = new Map(media.map((m) => [m.id, m.path]));
    // One uploaded artwork should only appear once across the climb. Keep
    // the first assignment and let later items use their icon fallback.
    return DEFAULT[key].map((fallback, i) => {
      const item = record(values[i]) ? values[i] as Record<string, unknown> : {};
      const icon = HOME_VM_ICONS.includes(item.icon as HomeVmArtwork["icon"]) ? item.icon as HomeVmArtwork["icon"] : fallback.icon;
      const id = Number(item.mediaId); const valid = paths.has(id) ? id : null;
      const unique = valid !== null && !usedArtworkIds.has(valid) ? valid : null;
      if (unique !== null) usedArtworkIds.add(unique);
      return { icon, mediaId: unique, image: unique ? paths.get(unique)! : null };
    });
  };
  const usedArtworkIds = new Set<number>();
  return {
    motion: HOME_VM_MOTIONS.includes(saved.motion as HomeVisionMissionVisuals["motion"]) ? saved.motion as HomeVisionMissionVisuals["motion"] : DEFAULT.motion,
    palette: HOME_VM_PALETTES.includes(saved.palette as HomeVisionMissionVisuals["palette"]) ? saved.palette as HomeVisionMissionVisuals["palette"] : DEFAULT.palette,
    background: ["soft", "medium", "none"].includes(String(saved.background)) ? saved.background as HomeVisionMissionVisuals["background"] : DEFAULT.background,
    showRidges: typeof saved.showRidges === "boolean" ? saved.showRidges : DEFAULT.showRidges, showPeak: typeof saved.showPeak === "boolean" ? saved.showPeak : DEFAULT.showPeak,
    showTrail: typeof saved.showTrail === "boolean" ? saved.showTrail : DEFAULT.showTrail, showFlag: typeof saved.showFlag === "boolean" ? saved.showFlag : DEFAULT.showFlag,
    showVisionRings: typeof saved.showVisionRings === "boolean" ? saved.showVisionRings : DEFAULT.showVisionRings, showLabels: typeof saved.showLabels === "boolean" ? saved.showLabels : DEFAULT.showLabels,
    missionArtwork: await getArtwork("missionArtwork"), visionArtwork: await getArtwork("visionArtwork"),
  };
}
