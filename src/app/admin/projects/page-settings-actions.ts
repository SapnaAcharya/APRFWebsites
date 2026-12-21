"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { PROJECT_PAGE_SECTIONS, PROJECT_PAGE_SETTINGS_KEY, type ProjectPageId, type ProjectPageSettings } from "@/lib/content/project-page-settings";
import type { SaveState } from "../content-actions";
export async function saveProjectPageSettings(_prev: SaveState, form: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  let value: unknown; try { value = JSON.parse(String(form.get("settings") ?? "")); } catch { return { error: "The project page settings could not be read." }; }
  if (!value || typeof value !== "object" || !("pages" in value) || typeof value.pages !== "object" || !value.pages) return { error: "The project page settings are invalid." };
  const rawPages = (value as { pages: Record<string, unknown> }).pages;
  const pages = {} as ProjectPageSettings["pages"];
  for (const page of Object.keys(PROJECT_PAGE_SECTIONS) as ProjectPageId[]) {
    const sections: string[] = [...PROJECT_PAGE_SECTIONS[page]];
    const item = rawPages[page] as { order?: unknown; hidden?: unknown; motion?: unknown };
    if (!item || !Array.isArray(item.order) || item.order.length !== sections.length || new Set(item.order).size !== sections.length || item.order.some((key) => !sections.includes(String(key))) || !Array.isArray(item.hidden) || item.hidden.some((key) => !sections.includes(String(key))) || !["standard", "reveal", "still"].includes(String(item.motion))) return { error: `Review the section order and motion settings for the ${page} Projects page.` };
    if (item.hidden.length === sections.length) return { error: `Keep at least one section visible on the ${page} Projects page.` };
    pages[page] = { order: item.order as string[], hidden: item.hidden as string[], motion: item.motion as "standard" | "reveal" | "still" };
  }
  const content = JSON.stringify({ pages }), previous = await prisma.siteContent.findUnique({ where: { key: PROJECT_PAGE_SETTINGS_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: PROJECT_PAGE_SETTINGS_KEY }, create: { key: PROJECT_PAGE_SETTINGS_KEY, title: "Projects page layout settings", content }, update: { content } });
  const { ipAddress } = await getClientInfo(); await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: PROJECT_PAGE_SETTINGS_KEY, details: "Updated project page sections and motion", ipAddress });
  updateTag(CACHE_TAGS.siteContent); updateTag(CACHE_TAGS.projects); refresh();
  return { ok: true, message: "Projects page layouts saved." };
}
