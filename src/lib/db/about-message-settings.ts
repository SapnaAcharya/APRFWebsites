import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  ABOUT_MESSAGE_LAYOUTS,
  ABOUT_MESSAGE_MOTIONS,
  ABOUT_MESSAGE_SETTINGS_KEY,
  DEFAULT_ABOUT_MESSAGE_SETTINGS,
  type AboutMessageSettings,
} from "@/lib/content/about-message-settings";

const obj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** The saved look of the Executive Director's message, checked, with defaults for anything missing. */
export async function getAboutMessageSettings(): Promise<AboutMessageSettings> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.media);

  const base = DEFAULT_ABOUT_MESSAGE_SETTINGS;
  const row = await prisma.siteContent.findUnique({ where: { key: ABOUT_MESSAGE_SETTINGS_KEY }, select: { content: true } });
  let saved: unknown;
  try {
    saved = row ? JSON.parse(row.content) : null;
  } catch {
    saved = null;
  }
  if (!obj(saved)) return base;

  const id = Number(saved.portraitMediaId);
  const media = Number.isInteger(id) && id > 0
    ? await prisma.media.findFirst({ where: { id, mimeType: { startsWith: "image/" } }, select: { id: true, path: true, altText: true } })
    : null;

  return {
    configured: true,
    visible: typeof saved.visible === "boolean" ? saved.visible : base.visible,
    layout: ABOUT_MESSAGE_LAYOUTS.includes(saved.layout as (typeof ABOUT_MESSAGE_LAYOUTS)[number]) ? (saved.layout as AboutMessageSettings["layout"]) : base.layout,
    showQuote: typeof saved.showQuote === "boolean" ? saved.showQuote : base.showQuote,
    motion: ABOUT_MESSAGE_MOTIONS.includes(saved.motion as (typeof ABOUT_MESSAGE_MOTIONS)[number]) ? (saved.motion as AboutMessageSettings["motion"]) : base.motion,
    portraitMediaId: media ? media.id : null,
    portrait: media ? media.path : null,
    portraitAlt: media?.altText?.trim() || "",
  };
}
