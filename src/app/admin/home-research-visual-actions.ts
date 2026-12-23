"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  DEFAULT_HOME_RESEARCH_VISUALS,
  HOME_RESEARCH_CARD_MOTIONS,
  HOME_RESEARCH_DIAGRAM_MOTIONS,
  HOME_RESEARCH_DOMAIN_SLUGS,
  HOME_RESEARCH_PALETTES,
  HOME_RESEARCH_VISUALS_KEY,
  type HomeResearchVisualSettings,
} from "@/lib/content/home-research-visuals";
import type { SaveState } from "./content-actions";

const value = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

export async function saveHomeResearchVisuals(_prev: SaveState, data: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const order = HOME_RESEARCH_DOMAIN_SLUGS.map((slug) => ({ slug, order: Number(value(data, `order_${slug}`)) }));
  if (order.some((item) => !Number.isInteger(item.order) || item.order < 0 || item.order >= order.length) || new Set(order.map((item) => item.order)).size !== order.length)
    return { error: "Give each research domain a different position from 1 to 3." };

  const cardMotion = value(data, "cardMotion");
  const diagramMotion = value(data, "diagramMotion");
  const diagramPalette = value(data, "diagramPalette");
  if (!HOME_RESEARCH_CARD_MOTIONS.includes(cardMotion as HomeResearchVisualSettings["cardMotion"])) return { error: "Choose one of the listed card motion settings." };
  if (!HOME_RESEARCH_DIAGRAM_MOTIONS.includes(diagramMotion as HomeResearchVisualSettings["diagramMotion"])) return { error: "Choose one of the listed diagram motion settings." };
  if (!HOME_RESEARCH_PALETTES.includes(diagramPalette as HomeResearchVisualSettings["diagramPalette"])) return { error: "Choose one of the listed diagram color palettes." };

  const artwork: HomeResearchVisualSettings["artwork"] = { ...DEFAULT_HOME_RESEARCH_VISUALS.artwork };
  for (const slug of HOME_RESEARCH_DOMAIN_SLUGS) {
    const imageText = value(data, `image_${slug}`);
    if (!imageText || imageText === "icon") continue;
    const mediaId = Number(imageText);
    if (!Number.isInteger(mediaId) || mediaId < 1) return { error: `Choose a valid illustration for ${slug}.` };
    const media = await prisma.media.findUnique({ where: { id: mediaId }, select: { mimeType: true } });
    if (!media || !media.mimeType.startsWith("image/")) return { error: `The selected image for ${slug} is unavailable. Reload and choose another.` };
    artwork[slug] = { mediaId, image: null };
  }

  const settings: HomeResearchVisualSettings = {
    order: order.sort((a, b) => a.order - b.order).map(({ slug }) => slug),
    cardMotion: cardMotion as HomeResearchVisualSettings["cardMotion"],
    showCardIcons: data.get("showCardIcons") === "on",
    diagramVisible: data.get("diagramVisible") === "on",
    diagramMotion: diagramMotion as HomeResearchVisualSettings["diagramMotion"],
    diagramPalette: diagramPalette as HomeResearchVisualSettings["diagramPalette"],
    showConnectors: data.get("showConnectors") === "on",
    showParticles: data.get("showParticles") === "on",
    showHub: data.get("showHub") === "on",
    artwork,
  };
  const content = JSON.stringify(settings);
  const previous = await prisma.siteContent.findUnique({ where: { key: HOME_RESEARCH_VISUALS_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({
    where: { key: HOME_RESEARCH_VISUALS_KEY },
    create: { key: HOME_RESEARCH_VISUALS_KEY, title: "Homepage research visual settings", content },
    update: { content },
  });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: HOME_RESEARCH_VISUALS_KEY, details: "Updated homepage research-domain visuals", ipAddress });
  updateTag(CACHE_TAGS.siteContent);
  updateTag(CACHE_TAGS.media);
  updateTag(CACHE_TAGS.researchDomains);
  refresh();
  return { ok: true, message: "Saved. The homepage research visuals are updated." };
}

export async function resetHomeResearchVisuals() {
  const admin = await requireAdmin();
  const { count } = await prisma.siteContent.deleteMany({ where: { key: HOME_RESEARCH_VISUALS_KEY } });
  if (!count) return;
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: HOME_RESEARCH_VISUALS_KEY, details: "Restored default homepage research visuals", ipAddress });
  updateTag(CACHE_TAGS.siteContent);
  updateTag(CACHE_TAGS.media);
  updateTag(CACHE_TAGS.researchDomains);
  refresh();
}
