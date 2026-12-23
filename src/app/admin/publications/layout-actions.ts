"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { PUBLICATION_LAYOUTS, PUBLICATION_LAYOUT_KEY, type PublicationLayout, type PublicationPageId } from "@/lib/content/publication-layout";
import type { SaveState } from "../content-actions";
export async function savePublicationLayout(_prev: SaveState, form: FormData): Promise<SaveState> {
  const admin = await requireAdmin(); let raw: unknown;
  try { raw = JSON.parse(String(form.get("layout") ?? "")); } catch { return { error: "The publication layout could not be read." }; }
  if (!raw || typeof raw !== "object" || !("pages" in raw) || typeof raw.pages !== "object" || !raw.pages) return { error: "The publication layout is invalid." };
  const input = (raw as { pages: Record<string, unknown> }).pages, pages = {} as PublicationLayout["pages"];
  for (const page of Object.keys(PUBLICATION_LAYOUTS) as PublicationPageId[]) {
    const sections: string[] = [...PUBLICATION_LAYOUTS[page]], value = input[page] as { order?: unknown; hidden?: unknown; motion?: unknown };
    if (!value || !Array.isArray(value.order) || value.order.length !== sections.length || new Set(value.order).size !== sections.length || value.order.some((v) => !sections.includes(String(v))) || !Array.isArray(value.hidden) || value.hidden.some((v) => !sections.includes(String(v))) || !["standard", "reveal", "still"].includes(String(value.motion))) return { error: `Review section order and motion for the ${page} page.` };
    if (value.hidden.length === sections.length) return { error: `Keep at least one section visible on the ${page} page.` };
    pages[page] = { order: value.order as string[], hidden: value.hidden as string[], motion: value.motion as "standard" | "reveal" | "still" };
  }
  const content = JSON.stringify({ pages }), previous = await prisma.siteContent.findUnique({ where: { key: PUBLICATION_LAYOUT_KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: PUBLICATION_LAYOUT_KEY }, create: { key: PUBLICATION_LAYOUT_KEY, title: "Publication page layouts", content }, update: { content } });
  const { ipAddress } = await getClientInfo(); await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: PUBLICATION_LAYOUT_KEY, details: "Updated publication page section layouts", ipAddress });
  updateTag(CACHE_TAGS.siteContent); refresh(); return { ok: true, message: "Publication page layouts saved." };
}
