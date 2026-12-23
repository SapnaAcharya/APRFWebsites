import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  DEFAULT_HOME_RESEARCH_VISUALS,
  HOME_RESEARCH_DOMAIN_SLUGS,
  HOME_RESEARCH_VISUALS_KEY,
  HOME_RESEARCH_CARD_MOTIONS,
  HOME_RESEARCH_DIAGRAM_MOTIONS,
  HOME_RESEARCH_PALETTES,
  type HomeResearchVisualSettings,
} from "@/lib/content/home-research-visuals";

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

export async function getHomeResearchVisuals(): Promise<HomeResearchVisualSettings> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.media, CACHE_TAGS.researchDomains);

  const row = await prisma.siteContent.findUnique({ where: { key: HOME_RESEARCH_VISUALS_KEY }, select: { content: true } });
  let saved: unknown;
  try { saved = row ? JSON.parse(row.content) : null; } catch { saved = null; }
  if (!isRecord(saved)) return DEFAULT_HOME_RESEARCH_VISUALS;

  const order = Array.isArray(saved.order) && saved.order.length === HOME_RESEARCH_DOMAIN_SLUGS.length &&
    new Set(saved.order).size === HOME_RESEARCH_DOMAIN_SLUGS.length &&
    saved.order.every((slug) => HOME_RESEARCH_DOMAIN_SLUGS.includes(slug as (typeof HOME_RESEARCH_DOMAIN_SLUGS)[number]))
    ? saved.order as HomeResearchVisualSettings["order"]
    : [...HOME_RESEARCH_DOMAIN_SLUGS];
  const savedArt = isRecord(saved.artwork) ? saved.artwork : {};
  const ids = HOME_RESEARCH_DOMAIN_SLUGS.map((slug) => isRecord(savedArt[slug]) ? Number(savedArt[slug].mediaId) : 0).filter((id) => Number.isInteger(id) && id > 0);
  const media = await prisma.media.findMany({ where: { id: { in: ids }, mimeType: { startsWith: "image/" } }, select: { id: true, path: true } });
  const paths = new Map(media.map((item) => [item.id, item.path]));
  const artwork = Object.fromEntries(HOME_RESEARCH_DOMAIN_SLUGS.map((slug) => {
    const mediaId = isRecord(savedArt[slug]) ? Number(savedArt[slug].mediaId) : 0;
    const validId = paths.has(mediaId) ? mediaId : null;
    return [slug, { mediaId: validId, image: validId ? paths.get(validId)! : null }];
  })) as HomeResearchVisualSettings["artwork"];

  return {
    order,
    cardMotion: HOME_RESEARCH_CARD_MOTIONS.includes(saved.cardMotion as HomeResearchVisualSettings["cardMotion"]) ? saved.cardMotion as HomeResearchVisualSettings["cardMotion"] : DEFAULT_HOME_RESEARCH_VISUALS.cardMotion,
    showCardIcons: typeof saved.showCardIcons === "boolean" ? saved.showCardIcons : DEFAULT_HOME_RESEARCH_VISUALS.showCardIcons,
    diagramVisible: typeof saved.diagramVisible === "boolean" ? saved.diagramVisible : DEFAULT_HOME_RESEARCH_VISUALS.diagramVisible,
    diagramMotion: HOME_RESEARCH_DIAGRAM_MOTIONS.includes(saved.diagramMotion as HomeResearchVisualSettings["diagramMotion"]) ? saved.diagramMotion as HomeResearchVisualSettings["diagramMotion"] : DEFAULT_HOME_RESEARCH_VISUALS.diagramMotion,
    diagramPalette: HOME_RESEARCH_PALETTES.includes(saved.diagramPalette as HomeResearchVisualSettings["diagramPalette"]) ? saved.diagramPalette as HomeResearchVisualSettings["diagramPalette"] : DEFAULT_HOME_RESEARCH_VISUALS.diagramPalette,
    showConnectors: typeof saved.showConnectors === "boolean" ? saved.showConnectors : DEFAULT_HOME_RESEARCH_VISUALS.showConnectors,
    showParticles: typeof saved.showParticles === "boolean" ? saved.showParticles : DEFAULT_HOME_RESEARCH_VISUALS.showParticles,
    showHub: typeof saved.showHub === "boolean" ? saved.showHub : DEFAULT_HOME_RESEARCH_VISUALS.showHub,
    artwork,
  };
}
