import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { DEFAULT_RESEARCH_VISUAL_SETTINGS as DEFAULT, RESEARCH_DOMAINS, RESEARCH_VISUAL_SETTINGS_KEY, type ResearchDomainId, type ResearchJourneyVisual, type ResearchVisualSettings } from "@/lib/content/research-visual-settings";
const rec = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
export async function getResearchVisualSettings(): Promise<ResearchVisualSettings> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.researchDomains, CACHE_TAGS.media);
  const row = await prisma.siteContent.findUnique({ where: { key: RESEARCH_VISUAL_SETTINGS_KEY }, select: { content: true } });
  let parsed: unknown; try { parsed = row ? JSON.parse(row.content) : null; } catch { parsed = null; }
  if (!rec(parsed)) return DEFAULT;
  const hub = rec(parsed.hub) ? parsed.hub : {}, journeys = rec(parsed.journeys) ? parsed.journeys : {};
  const imageData: Record<string, unknown> = rec(hub.images) ? hub.images : {};
  const journeyData: Record<string, Record<string, unknown>> = Object.fromEntries(RESEARCH_DOMAINS.map((domain) => [domain, rec(journeys[domain]) ? journeys[domain] as Record<string, unknown> : {}]));
  const mediaIds = [...RESEARCH_DOMAINS.flatMap((domain) => rec(imageData[domain]) ? [Number((imageData[domain] as Record<string, unknown>).mediaId)] : []), ...RESEARCH_DOMAINS.flatMap((domain) => { const imgs = rec(journeyData[domain].images) ? journeyData[domain].images as Record<string, unknown> : {}; return Object.values(imgs).flatMap((v) => rec(v) ? [Number(v.mediaId)] : []); })].filter((id) => Number.isInteger(id) && id > 0);
  const media = mediaIds.length ? await prisma.media.findMany({ where: { id: { in: mediaIds }, mimeType: { startsWith: "image/" } }, select: { id: true, path: true } }) : [];
  const paths = new Map(media.map((item) => [item.id, item.path]));
  const images = Object.fromEntries(RESEARCH_DOMAINS.map((domain) => { const v = rec(imageData[domain]) ? imageData[domain] as Record<string, unknown> : {}; const id = Number(v.mediaId), mediaId = paths.has(id) ? id : null; return [domain, { mediaId, image: mediaId ? paths.get(mediaId)! : null }]; })) as ResearchVisualSettings["hub"]["images"];
  const result = {} as ResearchVisualSettings["journeys"];
  for (const domain of RESEARCH_DOMAINS) {
    const data = journeyData[domain], ids = Array.isArray(data.order) ? data.order.map(Number).filter((i) => Number.isInteger(i) && i >= 0 && i < 5) : [0, 1, 2, 3, 4];
    const order = [...new Set(ids), ...[0, 1, 2, 3, 4].filter((i) => !ids.includes(i))];
    const imageSource = rec(data.images) ? data.images : {}, stageImages: ResearchJourneyVisual["images"] = {};
    for (const [key, value] of Object.entries(imageSource)) if (/^[0-4]$/.test(key) && rec(value)) { const id = Number(value.mediaId), mediaId = paths.has(id) ? id : null; stageImages[key] = { mediaId, image: mediaId ? paths.get(mediaId)! : null }; }
    result[domain] = { motion: data.motion === "still" ? "still" : "scroll", palette: ["domain", "green", "blue", "gold"].includes(String(data.palette)) ? data.palette as ResearchJourneyVisual["palette"] : "domain", showLine: data.showLine !== false, showScenes: data.showScenes !== false, order, hidden: Array.isArray(data.hidden) ? data.hidden.map(Number).filter((i) => Number.isInteger(i) && i >= 0 && i < 5) : [], images: stageImages };
  }
  const visible = Array.isArray(hub.visibleDomains) ? hub.visibleDomains.filter((d): d is ResearchDomainId => RESEARCH_DOMAINS.includes(d as ResearchDomainId)) : [...RESEARCH_DOMAINS];
  return { configured: true, hub: { motion: ["reveal", "flow", "still"].includes(String(hub.motion)) ? hub.motion as ResearchVisualSettings["hub"]["motion"] : "flow", palette: ["domain", "green", "blue", "gold"].includes(String(hub.palette)) ? hub.palette as ResearchVisualSettings["hub"]["palette"] : "domain", showRoot: hub.showRoot !== false, showConnection: hub.showConnection !== false, visibleDomains: visible.length ? visible : [...RESEARCH_DOMAINS], images }, journeys: result };
}
