"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { RESEARCH_DOMAINS, RESEARCH_VISUAL_SETTINGS_KEY, type ResearchVisualSettings } from "@/lib/content/research-visual-settings";
import type { SaveState } from "../content-actions";
export async function saveResearchVisualSettings(_prev: SaveState, form: FormData): Promise<SaveState> {
  const admin = await requireAdmin(); let raw: unknown;
  try { raw = JSON.parse(String(form.get("settings") ?? "")); } catch { return { error: "The research visual settings could not be read. Reload and try again." }; }
  if (!raw || typeof raw !== "object") return { error: "The research visual settings are invalid." };
  const d = raw as Record<string, unknown>, hub = d.hub as Record<string, unknown>, journeys = d.journeys as Record<string, unknown>;
  if (!hub || !journeys || !["reveal", "flow", "still"].includes(String(hub.motion)) || !["domain", "green", "blue", "gold"].includes(String(hub.palette))) return { error: "Choose an approved shared-domain motion and palette." };
  if (!Array.isArray(hub.visibleDomains) || hub.visibleDomains.some((v) => !RESEARCH_DOMAINS.includes(v as typeof RESEARCH_DOMAINS[number]))) return { error: "Choose valid research domains." };
  if (hub.visibleDomains.length === 0) return { error: "Keep at least one research domain visible." };
  const imageIds: number[] = [];
  const cleanImage = (value: unknown, label: string) => {
    const row = value && typeof value === "object" ? value as Record<string, unknown> : {}, rawId = row.mediaId;
    const mediaId = rawId == null || rawId === "" ? null : Number(rawId);
    if (mediaId !== null && (!Number.isInteger(mediaId) || mediaId < 1)) throw new Error(`Choose a valid Media Library image for ${label}.`);
    if (mediaId) imageIds.push(mediaId);
    return { mediaId, image: null };
  };
  try {
    const hubImages = {} as ResearchVisualSettings["hub"]["images"];
    const cleanJourneys = {} as ResearchVisualSettings["journeys"];
    for (const domain of RESEARCH_DOMAINS) {
      hubImages[domain] = cleanImage((hub.images as Record<string, unknown> | undefined)?.[domain], `${domain} domain`);
      const journey = (journeys[domain] && typeof journeys[domain] === "object" ? journeys[domain] : {}) as Record<string, unknown>;
      if (!["scroll", "still"].includes(String(journey.motion)) || !["domain", "green", "blue", "gold"].includes(String(journey.palette))) return { error: `Choose an approved motion and palette for the ${domain} journey.` };
      if (!Array.isArray(journey.order) || journey.order.length !== 5 || [...new Set(journey.order)].length !== 5 || journey.order.some((i) => !Number.isInteger(i) || Number(i) < 0 || Number(i) > 4)) return { error: `The ${domain} journey must keep its five stages in a valid order.` };
      const images = {} as ResearchVisualSettings["journeys"][typeof domain]["images"];
      const rawImages = journey.images && typeof journey.images === "object" ? journey.images as Record<string, unknown> : {};
      for (let i = 0; i < 5; i++) images[String(i)] = cleanImage(rawImages[String(i)], `${domain} stage ${i + 1}`);
      const hidden = Array.isArray(journey.hidden) ? journey.hidden.map(Number).filter((i) => Number.isInteger(i) && i >= 0 && i < 5) : [];
      if (hidden.length >= 5) return { error: `Keep at least one stage visible in the ${domain} journey.` };
      cleanJourneys[domain] = { motion: journey.motion as "scroll" | "still", palette: journey.palette as "domain" | "green" | "blue" | "gold", showLine: journey.showLine === true, showScenes: journey.showScenes === true, order: journey.order as number[], hidden, images };
    }
    const found = imageIds.length ? await prisma.media.findMany({ where: { id: { in: imageIds }, mimeType: { startsWith: "image/" } }, select: { id: true } }) : [];
    if (found.length !== new Set(imageIds).size) return { error: "A selected image is no longer available. Choose it again from Media Library." };
    const settings: ResearchVisualSettings = { configured: true, hub: { motion: hub.motion as ResearchVisualSettings["hub"]["motion"], palette: hub.palette as ResearchVisualSettings["hub"]["palette"], showRoot: hub.showRoot === true, showConnection: hub.showConnection === true, visibleDomains: hub.visibleDomains as ResearchVisualSettings["hub"]["visibleDomains"], images: hubImages }, journeys: cleanJourneys };
    const content = JSON.stringify(settings), previous = await prisma.siteContent.findUnique({ where: { key: RESEARCH_VISUAL_SETTINGS_KEY }, select: { content: true } });
    if (previous?.content === content) return { ok: true, message: "No changes to save." };
    await prisma.siteContent.upsert({ where: { key: RESEARCH_VISUAL_SETTINGS_KEY }, create: { key: RESEARCH_VISUAL_SETTINGS_KEY, title: "Policy Research visual settings", content }, update: { content } });
    const { ipAddress } = await getClientInfo(); await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: RESEARCH_VISUAL_SETTINGS_KEY, details: "Updated Policy Research shared visuals and journeys", ipAddress });
    updateTag(CACHE_TAGS.siteContent); updateTag(CACHE_TAGS.researchDomains); updateTag(CACHE_TAGS.media); refresh();
    return { ok: true, message: "Saved. The Policy Research visuals are updated." };
  } catch (error) { return { error: error instanceof Error ? error.message : "The visual settings could not be saved." }; }
}
