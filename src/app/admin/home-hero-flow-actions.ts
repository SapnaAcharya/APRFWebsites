"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  DEFAULT_HOME_HERO_FLOW,
  HOME_HERO_FLOW_KEY,
  HOME_HERO_FLOW_MOTIONS,
  HOME_HERO_FLOW_PALETTES,
  HOME_HERO_FLOW_STAGES,
  type HomeHeroFlowSettings,
} from "@/lib/content/home-hero-flow";
import type { SaveState } from "./content-actions";

const value = (formData: FormData, key: string) => String(formData.get(key) ?? "").trim();

export async function saveHomeHeroFlow(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const title = value(formData, "flowTitle");
  if (!title || title.length > 80) return { error: "The graphic heading is required and must be 80 characters or fewer." };
  const description = value(formData, "flowDescription");
  if (description.length > 240) return { error: "The description must be 240 characters or fewer." };

  const motion = value(formData, "motion");
  const palette = value(formData, "palette");
  if (!HOME_HERO_FLOW_MOTIONS.includes(motion as HomeHeroFlowSettings["motion"])) return { error: "Choose one of the listed motion settings." };
  if (!HOME_HERO_FLOW_PALETTES.includes(palette as HomeHeroFlowSettings["palette"])) return { error: "Choose one of the listed color palettes." };

  const stages: HomeHeroFlowSettings["stages"] = [];
  for (const id of HOME_HERO_FLOW_STAGES) {
    const fallback = DEFAULT_HOME_HERO_FLOW.stages.find((stage) => stage.id === id)!;
    const stageTitle = value(formData, `title_${id}`);
    const caption = value(formData, `caption_${id}`);
    const supportingText = formData.has(`supporting_${id}`)
      ? value(formData, `supporting_${id}`)
      : fallback.supportingText;
    const order = Number(value(formData, `order_${id}`));
    const imageText = value(formData, `image_${id}`);
    if (!stageTitle || stageTitle.length > 40) return { error: `${fallback.title}: enter a title of 1 to 40 characters.` };
    if (caption.length > 90) return { error: `${stageTitle}: keep the caption to 90 characters or fewer.` };
    if (supportingText.length > 90) return { error: `${stageTitle}: keep the supporting line to 90 characters or fewer.` };
    if (!Number.isInteger(order) || order < 0 || order >= HOME_HERO_FLOW_STAGES.length) return { error: "Give each stage a different position from 1 to 3." };

    let mediaId: number | null = null;
    if (imageText && imageText !== "icon") {
      mediaId = Number(imageText);
      if (!Number.isInteger(mediaId) || mediaId < 1) return { error: `Choose a valid image for ${stageTitle}.` };
      const media = await prisma.media.findUnique({ where: { id: mediaId }, select: { mimeType: true } });
      if (!media || !media.mimeType.startsWith("image/")) return { error: `The image for ${stageTitle} is no longer available. Reload the page and choose another.` };
    }
    stages.push({ id, title: stageTitle, caption, supportingText, mediaId, image: null, order });
  }

  if (new Set(stages.map((stage) => stage.order)).size !== HOME_HERO_FLOW_STAGES.length) return { error: "Each stage must have a different position from 1 to 3." };

  const settings: HomeHeroFlowSettings = {
    title,
    description,
    motion: motion as HomeHeroFlowSettings["motion"],
    palette: palette as HomeHeroFlowSettings["palette"],
    showIcons: formData.get("showIcons") === "on",
    showConnectors: formData.get("showConnectors") === "on",
    showTravelingDot: formData.get("showTravelingDot") === "on",
    stages,
    location: {
      visible: formData.get("locationVisible") === "on",
      showMap: formData.get("locationMap") === "on",
      showPin: formData.get("locationPin") === "on",
      motion: value(formData, "locationMotion") === "still" ? "still" : "pulse",
      palette: HOME_HERO_FLOW_PALETTES.includes(value(formData, "locationPalette") as HomeHeroFlowSettings["location"]["palette"])
        ? value(formData, "locationPalette") as HomeHeroFlowSettings["location"]["palette"]
        : DEFAULT_HOME_HERO_FLOW.location.palette,
    },
  };
  if (!["pulse", "still"].includes(value(formData, "locationMotion"))) return { error: "Choose one of the listed map motion settings." };
  if (!HOME_HERO_FLOW_PALETTES.includes(value(formData, "locationPalette") as HomeHeroFlowSettings["location"]["palette"])) return { error: "Choose one of the listed map color palettes." };
  const content = JSON.stringify(settings);
  const previous = await prisma.siteContent.findUnique({ where: { key: HOME_HERO_FLOW_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };

  await prisma.siteContent.upsert({
    where: { key: HOME_HERO_FLOW_KEY },
    create: { key: HOME_HERO_FLOW_KEY, title: "Homepage evidence-to-impact illustration", content },
    update: { content },
  });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: HOME_HERO_FLOW_KEY, details: "Updated the homepage evidence-to-impact illustration", ipAddress });
  updateTag(CACHE_TAGS.siteContent);
  updateTag(CACHE_TAGS.media);
  refresh();
  return { ok: true, message: "Saved. The homepage illustration is updated." };
}

export async function resetHomeHeroFlow() {
  const admin = await requireAdmin();
  const { count } = await prisma.siteContent.deleteMany({ where: { key: HOME_HERO_FLOW_KEY } });
  if (count) {
    const { ipAddress } = await getClientInfo();
    await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: HOME_HERO_FLOW_KEY, details: "Restored the default homepage hero visuals", ipAddress });
    updateTag(CACHE_TAGS.siteContent);
    refresh();
  }
}
