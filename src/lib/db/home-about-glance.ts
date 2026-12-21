import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { DEFAULT_HOME_ABOUT_GLANCE as DEFAULT, HOME_ABOUT_GLANCE_KEY as KEY, HOME_ABOUT_GLANCE_MOTIONS, HOME_ABOUT_GLANCE_PALETTES, type HomeAboutGlanceSettings } from "@/lib/content/home-about-glance";
const record = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v: unknown, fallback: string[]) => Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").map((x) => x.trim()).filter(Boolean).slice(0, 6) : fallback;
export async function getHomeAboutGlance(): Promise<HomeAboutGlanceSettings> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent);
  const row = await prisma.siteContent.findUnique({ where: { key: KEY }, select: { content: true } });
  let saved: unknown; try { saved = row ? JSON.parse(row.content) : null; } catch { saved = null; }
  if (!record(saved)) return DEFAULT;
  return {
    configured: true,
    challenges: list(saved.challenges, DEFAULT.challenges).length ? list(saved.challenges, DEFAULT.challenges) : DEFAULT.challenges,
    empowers: list(saved.empowers, DEFAULT.empowers).length ? list(saved.empowers, DEFAULT.empowers) : DEFAULT.empowers,
    motion: HOME_ABOUT_GLANCE_MOTIONS.includes(saved.motion as HomeAboutGlanceSettings["motion"]) ? saved.motion as HomeAboutGlanceSettings["motion"] : DEFAULT.motion,
    palette: HOME_ABOUT_GLANCE_PALETTES.includes(saved.palette as HomeAboutGlanceSettings["palette"]) ? saved.palette as HomeAboutGlanceSettings["palette"] : DEFAULT.palette,
    showConnections: typeof saved.showConnections === "boolean" ? saved.showConnections : DEFAULT.showConnections,
    showHub: typeof saved.showHub === "boolean" ? saved.showHub : DEFAULT.showHub,
    showPeopleIcons: typeof saved.showPeopleIcons === "boolean" ? saved.showPeopleIcons : DEFAULT.showPeopleIcons,
  };
}
