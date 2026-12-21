import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_CHALLENGES_KEY, ABOUT_CHALLENGE_AREAS, DEFAULT_ABOUT_CHALLENGES, type AboutChallengeSettings } from "@/lib/content/about-challenges";
export async function getAboutChallenges(): Promise<AboutChallengeSettings> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent);
  const row = await prisma.siteContent.findUnique({ where: { key: ABOUT_CHALLENGES_KEY }, select: { content: true } });
  let parsed: unknown; try { parsed = row ? JSON.parse(row.content) : null; } catch { parsed = null; }
  if (!parsed || typeof parsed !== "object") return DEFAULT_ABOUT_CHALLENGES;
  const data = parsed as Record<string, unknown>;
  const areas = Array.isArray(data.areas) ? data.areas.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const area = entry as Record<string, unknown>, id = String(area.id);
    if (!ABOUT_CHALLENGE_AREAS.includes(id as typeof ABOUT_CHALLENGE_AREAS[number])) return [];
    const fallback = DEFAULT_ABOUT_CHALLENGES.areas.find((item) => item.id === id)!;
    const label = typeof area.label === "string" && area.label.trim() ? area.label.trim().slice(0, 60) : fallback.label;
    return [{ id: id as typeof ABOUT_CHALLENGE_AREAS[number], label, visible: typeof area.visible === "boolean" ? area.visible : true }];
  }) : DEFAULT_ABOUT_CHALLENGES.areas;
  let validAreas = areas.length ? areas : DEFAULT_ABOUT_CHALLENGES.areas;
  if (validAreas.filter((area) => area.visible).length < 2) validAreas = DEFAULT_ABOUT_CHALLENGES.areas;
  return {
    configured: true, areas: validAreas,
    motion: ["meet", "pulse", "still"].includes(String(data.motion)) ? data.motion as AboutChallengeSettings["motion"] : "meet",
    palette: ["domains", "green", "blue", "gold"].includes(String(data.palette)) ? data.palette as AboutChallengeSettings["palette"] : "domains",
    showNepalRing: typeof data.showNepalRing === "boolean" ? data.showNepalRing : true,
    showBeyondRing: typeof data.showBeyondRing === "boolean" ? data.showBeyondRing : true,
    showCore: typeof data.showCore === "boolean" ? data.showCore : true,
    nepalLabel: typeof data.nepalLabel === "string" && data.nepalLabel.trim() ? data.nepalLabel.trim().slice(0, 40) : "Nepal",
    beyondLabel: typeof data.beyondLabel === "string" && data.beyondLabel.trim() ? data.beyondLabel.trim().slice(0, 40) : "and beyond",
    coreLabel: typeof data.coreLabel === "string" && data.coreLabel.trim() ? data.coreLabel.trim().slice(0, 12) : "APRF",
  };
}
