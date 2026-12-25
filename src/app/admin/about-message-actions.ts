"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { ABOUT_MESSAGE_LAYOUTS, ABOUT_MESSAGE_MOTIONS, ABOUT_MESSAGE_SETTINGS_KEY } from "@/lib/content/about-message-settings";
import type { SaveState } from "./content-actions";

const val = (d: FormData, key: string) => String(d.get(key) ?? "").trim();

export async function saveAboutMessageSettings(_prev: SaveState, data: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const layout = val(data, "layout");
  const motion = val(data, "motion");
  if (!(ABOUT_MESSAGE_LAYOUTS as readonly string[]).includes(layout)) return { error: "Choose a layout from the list." };
  if (!(ABOUT_MESSAGE_MOTIONS as readonly string[]).includes(motion)) return { error: "Choose a motion from the list." };

  let portraitMediaId: number | null = null;
  const rawImage = val(data, "portrait");
  if (rawImage) {
    portraitMediaId = Number(rawImage);
    if (!Number.isInteger(portraitMediaId) || portraitMediaId < 1 || !(await prisma.media.findFirst({ where: { id: portraitMediaId, mimeType: { startsWith: "image/" } }, select: { id: true } }))) {
      return { error: "Choose the portrait from the Media library." };
    }
  }

  const content = JSON.stringify({
    visible: data.get("visible") === "on",
    layout,
    showQuote: data.get("showQuote") === "on",
    motion,
    portraitMediaId,
  });
  const key = ABOUT_MESSAGE_SETTINGS_KEY;
  const old = await prisma.siteContent.findUnique({ where: { key }, select: { content: true } });
  if (old?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key }, create: { key, title: "About: Executive Director's message settings", content }, update: { content } });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: key, details: "Updated the Executive Director's message layout and portrait", ipAddress });
  updateTag(CACHE_TAGS.siteContent);
  updateTag(CACHE_TAGS.media);
  refresh();
  return { ok: true, message: "Saved. The About page is updated." };
}

export async function resetAboutMessageSettings() {
  const admin = await requireAdmin();
  const key = ABOUT_MESSAGE_SETTINGS_KEY;
  const { count } = await prisma.siteContent.deleteMany({ where: { key } });
  if (!count) return;
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: key, details: "Restored the default Executive Director's message layout", ipAddress });
  updateTag(CACHE_TAGS.siteContent);
  updateTag(CACHE_TAGS.media);
  refresh();
}
