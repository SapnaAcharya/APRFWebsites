import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { DEFAULT_HOME_COLLABORATION_SETTINGS as DEFAULT, HOME_COLLABORATION_VISUALS_KEY as KEY, HOME_COLLABORATION_ICONS, type HomeCollaborationSettings, type HomeCollaborationWay } from "@/lib/content/home-collaboration";
const obj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown, fallback: string, max = 300) => typeof v === "string" && v.trim() ? v.trim().slice(0, max) : fallback;
const link = (v: unknown, fallback: string) => typeof v === "string" && /^(\/(?!\/)[^\s]*|#[\w-]+|https?:\/\/[^\s]+|mailto:[^\s@]+@[^\s@]+)$/.test(v.trim()) ? v.trim() : fallback;
export async function getHomeCollaborationSettings(): Promise<HomeCollaborationSettings> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.media);
  const row = await prisma.siteContent.findUnique({ where: { key: KEY }, select: { content: true } });
  let saved: unknown; try { saved = row ? JSON.parse(row.content) : null; } catch { saved = null; }
  if (!obj(saved)) return DEFAULT;
  const rawWays = Array.isArray(saved.ways) ? saved.ways.slice(0, 6) : [];
  const ids = rawWays.map((v) => obj(v) ? Number(v.mediaId) : 0).filter((id) => Number.isInteger(id) && id > 0);
  const media = await prisma.media.findMany({ where: { id: { in: ids }, mimeType: { startsWith: "image/" } }, select: { id: true, path: true } });
  const paths = new Map(media.map((m) => [m.id, m.path]));
  const usedArtworkIds = new Set<number>();
  const usedLabels = new Set<string>();
  const ways = rawWays.flatMap((v, i) => {
    if (!obj(v)) return [];
    const fallback = DEFAULT.ways[i % DEFAULT.ways.length];
    const key = str(v.key, `way-${i + 1}`, 32).toLowerCase().replace(/[^a-z0-9-]/g, "-");
    const label = str(v.label, fallback.label, 100);
    const labelKey = label.toLocaleLowerCase().replace(/\s+/g, " ").trim();
    if (usedLabels.has(labelKey)) return [];
    usedLabels.add(labelKey);
    const rawId = Number(v.mediaId), candidateId = paths.has(rawId) ? rawId : null;
    const mediaId = candidateId !== null && !usedArtworkIds.has(candidateId) ? candidateId : null;
    if (mediaId !== null) usedArtworkIds.add(mediaId);
    return [{ key, icon: HOME_COLLABORATION_ICONS.includes(v.icon as HomeCollaborationWay["icon"]) ? v.icon as HomeCollaborationWay["icon"] : fallback.icon, mediaId, image: mediaId ? paths.get(mediaId)! : null, label, text: str(v.text, fallback.text, 1000), outcome: str(v.outcome, fallback.outcome, 100), cta: str(v.cta, fallback.cta, 100), goesTo: link(v.goesTo, "/contact") }];
  });
  return { configured: true, ways: ways.length ? ways : DEFAULT.ways, motion: saved.motion === "still" ? "still" : "story", palette: ["green", "blue", "gold"].includes(String(saved.palette)) ? saved.palette as HomeCollaborationSettings["palette"] : "green", autoCycle: typeof saved.autoCycle === "boolean" ? saved.autoCycle : true, showRidges: typeof saved.showRidges === "boolean" ? saved.showRidges : true, showConnector: typeof saved.showConnector === "boolean" ? saved.showConnector : true, showTraveller: typeof saved.showTraveller === "boolean" ? saved.showTraveller : true, showRipple: typeof saved.showRipple === "boolean" ? saved.showRipple : true, showOutcome: typeof saved.showOutcome === "boolean" ? saved.showOutcome : true };
}
