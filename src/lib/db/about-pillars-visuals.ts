import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_PILLAR_ICON_IDS, ABOUT_PILLARS_VISUALS_KEY, DEFAULT_ABOUT_PILLARS_VISUALS, type AboutPillarIconId, type AboutPillarsVisualSettings } from "@/lib/content/about-pillars-visuals";
export async function getAboutPillarsVisuals(): Promise<AboutPillarsVisualSettings> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.corePillars);
  const row = await prisma.siteContent.findUnique({ where: { key: ABOUT_PILLARS_VISUALS_KEY }, select: { content: true } });
  let parsed: unknown; try { parsed = row ? JSON.parse(row.content) : null; } catch { parsed = null; }
  if (!parsed || typeof parsed !== "object") return DEFAULT_ABOUT_PILLARS_VISUALS;
  const data = parsed as Record<string, unknown>, icons: Record<string, AboutPillarIconId> = {};
  if (data.icons && typeof data.icons === "object" && !Array.isArray(data.icons)) {
    for (const [key, icon] of Object.entries(data.icons)) if (/^[a-z0-9_-]{1,50}$/i.test(key) && ABOUT_PILLAR_ICON_IDS.includes(icon as AboutPillarIconId)) icons[key] = icon as AboutPillarIconId;
  }
  return {
    configured: true,
    motion: ["cascade", "rise", "still"].includes(String(data.motion)) ? data.motion as AboutPillarsVisualSettings["motion"] : "cascade",
    palette: ["stone", "green", "blue", "gold"].includes(String(data.palette)) ? data.palette as AboutPillarsVisualSettings["palette"] : "stone",
    showRoof: typeof data.showRoof === "boolean" ? data.showRoof : true,
    showBase: typeof data.showBase === "boolean" ? data.showBase : true,
    showSymbols: typeof data.showSymbols === "boolean" ? data.showSymbols : true,
    roofLabel: typeof data.roofLabel === "string" && data.roofLabel.trim() ? data.roofLabel.trim().slice(0, 24) : "APRF",
    icons,
  };
}
