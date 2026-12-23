import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_STORY_VISUALS_KEY, DEFAULT_ABOUT_STORY_VISUALS, FINALE_ACTIONS, type AboutStoryVisualSettings } from "@/lib/content/about-story-visuals";
const rec = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const safeHref = (v: unknown, fallback: string) => typeof v === "string" && /^\/(?!\/)[^\s]*$/.test(v) ? v : fallback;
export async function getAboutStoryVisuals(): Promise<AboutStoryVisualSettings> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.media);
  const row = await prisma.siteContent.findUnique({ where: { key: ABOUT_STORY_VISUALS_KEY }, select: { content: true } });
  let parsed: unknown; try { parsed = row ? JSON.parse(row.content) : null; } catch { parsed = null; }
  if (!rec(parsed)) return DEFAULT_ABOUT_STORY_VISUALS;
  const people = rec(parsed.people) ? parsed.people : {}, art = rec(people.artwork) ? people.artwork : {};
  const ids = ["board", "team", "work"].flatMap((k) => rec(art[k]) ? [Number((art[k] as Record<string, unknown>).mediaId)].filter((id) => Number.isInteger(id) && id > 0) : []);
  const media = ids.length ? await prisma.media.findMany({ where: { id: { in: ids }, mimeType: { startsWith: "image/" } }, select: { id: true, path: true } }) : [];
  const paths = new Map(media.map((m) => [m.id, m.path]));
  const artwork = Object.fromEntries((["board", "team", "work"] as const).map((key) => {
    const id = rec(art[key]) ? Number((art[key] as Record<string, unknown>).mediaId) : 0, mediaId = paths.has(id) ? id : null;
    return [key, { mediaId, image: mediaId ? paths.get(mediaId)! : null }];
  })) as AboutStoryVisualSettings["people"]["artwork"];
  const mission = rec(parsed.mission) ? parsed.mission : {}, finale = rec(parsed.finale) ? parsed.finale : {};
  const actionRows = Array.isArray(finale.actions) ? finale.actions : FINALE_ACTIONS;
  const actions = actionRows.flatMap((row) => {
    if (!rec(row)) return [];
    const id = FINALE_ACTIONS.find((a) => a.id === row.id)?.id;
    const fallback = FINALE_ACTIONS.find((a) => a.id === id);
    return id && fallback ? [{ id, href: safeHref(row.href, fallback.href), visible: row.visible !== false }] : [];
  });
  const actionById = new Map(actions.map((a) => [a.id, a]));
  const validActions = FINALE_ACTIONS.map((a) => actionById.get(a.id) ?? { ...a });
  return {
    configured: true,
    mission: {
      motion: mission.motion === "still" ? "still" : "journey",
      palette: ["landscape", "green", "blue", "gold"].includes(String(mission.palette)) ? mission.palette as AboutStoryVisualSettings["mission"]["palette"] : "landscape",
      showSunrise: mission.showSunrise !== false, showMountains: mission.showMountains !== false,
      showTerraces: mission.showTerraces !== false, showTrees: mission.showTrees !== false,
      showMilestones: mission.showMilestones !== false, showWalker: mission.showWalker !== false,
      showFlag: mission.showFlag !== false, showStartGate: mission.showStartGate !== false,
    },
    finale: {
      motion: finale.motion === "still" ? "still" : "arrival",
      palette: ["forest", "green", "blue", "gold"].includes(String(finale.palette)) ? finale.palette as AboutStoryVisualSettings["finale"]["palette"] : "forest",
      showStars: finale.showStars !== false, showSun: finale.showSun !== false, showMountains: finale.showMountains !== false,
      showRoad: finale.showRoad !== false, actions: validActions,
    },
    people: { motion: people.motion === "still" ? "still" : "scroll", artwork },
  };
}
