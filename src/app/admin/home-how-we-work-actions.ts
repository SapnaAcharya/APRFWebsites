"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  HOME_HOW_WE_WORK_BACKGROUNDS,
  HOME_HOW_WE_WORK_MOTIONS,
  HOME_HOW_WE_WORK_PALETTES,
  HOME_HOW_WE_WORK_VISUALS_KEY,
  type HomeHowWeWorkVisualSettings,
} from "@/lib/content/home-how-we-work";
import type { SaveState } from "./content-actions";

const value = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

export async function saveHomeHowWeWorkVisuals(_prev: SaveState, data: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const motion = value(data, "motion");
  const palette = value(data, "palette");
  const background = value(data, "background");
  if (!HOME_HOW_WE_WORK_MOTIONS.includes(motion as HomeHowWeWorkVisualSettings["motion"])) return { error: "Choose one of the listed motion settings." };
  if (!HOME_HOW_WE_WORK_PALETTES.includes(palette as HomeHowWeWorkVisualSettings["palette"])) return { error: "Choose one of the listed color palettes." };
  if (!HOME_HOW_WE_WORK_BACKGROUNDS.includes(background as HomeHowWeWorkVisualSettings["background"])) return { error: "Choose one of the listed background treatments." };

  const settings: HomeHowWeWorkVisualSettings = {
    motion: motion as HomeHowWeWorkVisualSettings["motion"],
    palette: palette as HomeHowWeWorkVisualSettings["palette"],
    background: background as HomeHowWeWorkVisualSettings["background"],
    showIcons: data.get("showIcons") === "on",
    showNumbers: data.get("showNumbers") === "on",
    showConnector: data.get("showConnector") === "on",
    showPulse: data.get("showPulse") === "on",
    highlightFinalStep: data.get("highlightFinalStep") === "on",
  };
  const content = JSON.stringify(settings);
  const previous = await prisma.siteContent.findUnique({ where: { key: HOME_HOW_WE_WORK_VISUALS_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({
    where: { key: HOME_HOW_WE_WORK_VISUALS_KEY },
    create: { key: HOME_HOW_WE_WORK_VISUALS_KEY, title: "Homepage How APRF works visual settings", content },
    update: { content },
  });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: HOME_HOW_WE_WORK_VISUALS_KEY, details: "Updated homepage How APRF works visuals", ipAddress });
  updateTag(CACHE_TAGS.siteContent);
  refresh();
  return { ok: true, message: "Saved. The How APRF works visuals are updated." };
}

export async function resetHomeHowWeWorkVisuals() {
  const admin = await requireAdmin();
  const { count } = await prisma.siteContent.deleteMany({ where: { key: HOME_HOW_WE_WORK_VISUALS_KEY } });
  if (!count) return;
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: HOME_HOW_WE_WORK_VISUALS_KEY, details: "Restored default homepage How APRF works visuals", ipAddress });
  updateTag(CACHE_TAGS.siteContent);
  refresh();
}
