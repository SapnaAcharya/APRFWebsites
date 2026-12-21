import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  DEFAULT_HOME_HOW_WE_WORK_VISUALS,
  HOME_HOW_WE_WORK_VISUALS_KEY,
  HOME_HOW_WE_WORK_MOTIONS,
  HOME_HOW_WE_WORK_PALETTES,
  HOME_HOW_WE_WORK_BACKGROUNDS,
  type HomeHowWeWorkVisualSettings,
} from "@/lib/content/home-how-we-work";

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

export async function getHomeHowWeWorkVisuals(): Promise<HomeHowWeWorkVisualSettings> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent);

  const row = await prisma.siteContent.findUnique({ where: { key: HOME_HOW_WE_WORK_VISUALS_KEY }, select: { content: true } });
  let saved: unknown;
  try { saved = row ? JSON.parse(row.content) : null; } catch { saved = null; }
  if (!isRecord(saved)) return DEFAULT_HOME_HOW_WE_WORK_VISUALS;

  return {
    motion: HOME_HOW_WE_WORK_MOTIONS.includes(saved.motion as HomeHowWeWorkVisualSettings["motion"]) ? saved.motion as HomeHowWeWorkVisualSettings["motion"] : DEFAULT_HOME_HOW_WE_WORK_VISUALS.motion,
    palette: HOME_HOW_WE_WORK_PALETTES.includes(saved.palette as HomeHowWeWorkVisualSettings["palette"]) ? saved.palette as HomeHowWeWorkVisualSettings["palette"] : DEFAULT_HOME_HOW_WE_WORK_VISUALS.palette,
    background: HOME_HOW_WE_WORK_BACKGROUNDS.includes(saved.background as HomeHowWeWorkVisualSettings["background"]) ? saved.background as HomeHowWeWorkVisualSettings["background"] : DEFAULT_HOME_HOW_WE_WORK_VISUALS.background,
    showIcons: typeof saved.showIcons === "boolean" ? saved.showIcons : DEFAULT_HOME_HOW_WE_WORK_VISUALS.showIcons,
    showNumbers: typeof saved.showNumbers === "boolean" ? saved.showNumbers : DEFAULT_HOME_HOW_WE_WORK_VISUALS.showNumbers,
    showConnector: typeof saved.showConnector === "boolean" ? saved.showConnector : DEFAULT_HOME_HOW_WE_WORK_VISUALS.showConnector,
    showPulse: typeof saved.showPulse === "boolean" ? saved.showPulse : DEFAULT_HOME_HOW_WE_WORK_VISUALS.showPulse,
    highlightFinalStep: typeof saved.highlightFinalStep === "boolean" ? saved.highlightFinalStep : DEFAULT_HOME_HOW_WE_WORK_VISUALS.highlightFinalStep,
  };
}
