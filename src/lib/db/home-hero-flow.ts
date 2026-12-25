import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  DEFAULT_HOME_HERO_FLOW,
  HOME_HERO_FLOW_KEY,
  HOME_HERO_FLOW_MOTIONS,
  HOME_HERO_FLOW_PALETTES,
  HOME_HERO_FLOW_STAGES,
  type HomeHeroFlowSettings,
  type HomeHeroFlowStageId,
} from "@/lib/content/home-hero-flow";

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

export async function getHomeHeroFlow(): Promise<HomeHeroFlowSettings> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.media);

  const legacyKeys = [
    "page.home.hero.flowTitle",
    "page.home.hero.flowDescription",
    ...HOME_HERO_FLOW_STAGES.flatMap((_, index) => [`page.home.hero.flow.${index}.title`, `page.home.hero.flow.${index}.caption`]),
  ];
  const [row, legacyRows] = await Promise.all([
    prisma.siteContent.findUnique({ where: { key: HOME_HERO_FLOW_KEY }, select: { content: true } }),
    prisma.siteContent.findMany({ where: { key: { in: legacyKeys } }, select: { key: true, content: true } }),
  ]);
  const legacy = new Map(legacyRows.map((item) => [item.key, item.content]));
  let saved: unknown;
  try { saved = row ? JSON.parse(row.content) : null; } catch { saved = null; }
  if (!isRecord(saved)) {
    return {
      ...DEFAULT_HOME_HERO_FLOW,
      title: legacy.get("page.home.hero.flowTitle") || DEFAULT_HOME_HERO_FLOW.title,
      description: legacy.get("page.home.hero.flowDescription") || DEFAULT_HOME_HERO_FLOW.description,
      stages: DEFAULT_HOME_HERO_FLOW.stages.map((stage, index) => ({
        ...stage,
        title: legacy.get(`page.home.hero.flow.${index}.title`) || stage.title,
        caption: legacy.get(`page.home.hero.flow.${index}.caption`) ?? stage.caption,
      })),
    };
  }

  const ids = HOME_HERO_FLOW_STAGES;
  const savedStages = Array.isArray(saved.stages) ? saved.stages : [];
  const byId = new Map(savedStages.filter(isRecord).filter((stage) => ids.includes(stage.id as HomeHeroFlowStageId)).map((stage) => [stage.id as HomeHeroFlowStageId, stage]));
  const mediaIds = ids.map((id) => Number(byId.get(id)?.mediaId)).filter((id) => Number.isInteger(id) && id > 0);
  const media = await prisma.media.findMany({ where: { id: { in: mediaIds }, mimeType: { startsWith: "image/" } }, select: { id: true, path: true } });
  const mediaById = new Map(media.map((item) => [item.id, item.path]));

  const ordered = ids.map((id) => {
    const fallback = DEFAULT_HOME_HERO_FLOW.stages.find((stage) => stage.id === id)!;
    const stage = byId.get(id);
    const mediaId = Number(stage?.mediaId);
    const order = Number(stage?.order);
    return {
      ...fallback,
      title: typeof stage?.title === "string" && stage.title.trim() ? stage.title : fallback.title,
      caption: typeof stage?.caption === "string" ? stage.caption : fallback.caption,
      supportingText: typeof stage?.supportingText === "string" ? stage.supportingText : fallback.supportingText,
      mediaId: mediaById.has(mediaId) ? mediaId : null,
      image: mediaById.get(mediaId) ?? null,
      order: Number.isInteger(order) && order >= 0 && order < ids.length ? order : fallback.order,
    };
  });
  const orderValues = ordered.map((stage) => stage.order);
  const validOrder = new Set(orderValues).size === ids.length;
  const normalizedStages = validOrder
    ? ordered.sort((a, b) => a.order - b.order)
    : ordered.map((stage, index) => ({ ...stage, order: index }));
  const savedLocation = isRecord(saved.location) ? saved.location : {};

  return {
    title: typeof saved.title === "string" && saved.title.trim() ? saved.title : DEFAULT_HOME_HERO_FLOW.title,
    description: typeof saved.description === "string" ? saved.description : DEFAULT_HOME_HERO_FLOW.description,
    motion: HOME_HERO_FLOW_MOTIONS.includes(saved.motion as (typeof HOME_HERO_FLOW_MOTIONS)[number]) ? saved.motion as HomeHeroFlowSettings["motion"] : DEFAULT_HOME_HERO_FLOW.motion,
    palette: HOME_HERO_FLOW_PALETTES.includes(saved.palette as (typeof HOME_HERO_FLOW_PALETTES)[number]) ? saved.palette as HomeHeroFlowSettings["palette"] : DEFAULT_HOME_HERO_FLOW.palette,
    showIcons: typeof saved.showIcons === "boolean" ? saved.showIcons : DEFAULT_HOME_HERO_FLOW.showIcons,
    showConnectors: typeof saved.showConnectors === "boolean" ? saved.showConnectors : DEFAULT_HOME_HERO_FLOW.showConnectors,
    showTravelingDot: typeof saved.showTravelingDot === "boolean" ? saved.showTravelingDot : DEFAULT_HOME_HERO_FLOW.showTravelingDot,
    stages: normalizedStages,
    location: {
      visible: typeof savedLocation.visible === "boolean" ? savedLocation.visible : DEFAULT_HOME_HERO_FLOW.location.visible,
      showMap: typeof savedLocation.showMap === "boolean" ? savedLocation.showMap : DEFAULT_HOME_HERO_FLOW.location.showMap,
      showPin: typeof savedLocation.showPin === "boolean" ? savedLocation.showPin : DEFAULT_HOME_HERO_FLOW.location.showPin,
      motion: savedLocation.motion === "still" ? "still" : "pulse",
      palette: HOME_HERO_FLOW_PALETTES.includes(savedLocation.palette as (typeof HOME_HERO_FLOW_PALETTES)[number]) ? savedLocation.palette as HomeHeroFlowSettings["location"]["palette"] : DEFAULT_HOME_HERO_FLOW.location.palette,
    },
  };
}
