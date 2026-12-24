"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  LINK_PATTERN,
  MAX_PAGE_CARDS,
  MAX_PAGE_LINKS,
  isPublicationSettingsPage,
  publicationPageSettingsKey,
} from "@/lib/content/publication-page-settings";
import type { SaveState } from "./content-actions";

const val = (d: FormData, key: string) => String(d.get(key) ?? "").trim();

export async function savePublicationPageSettings(_prev: SaveState, data: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const page = val(data, "page");
  if (!isPublicationSettingsPage(page)) return { error: "Unknown page." };

  const heroPrimaryHref = val(data, "heroPrimaryHref"), heroSecondaryHref = val(data, "heroSecondaryHref"), contactHref = val(data, "contactHref");
  for (const [label, href] of [["First banner button", heroPrimaryHref], ["Second banner button", heroSecondaryHref], ["Empty-list button", contactHref]] as const) {
    if (!LINK_PATTERN.test(href)) return { error: `${label}: enter a page (/contact), a section (#list), a web address (https://…) or mailto:…` };
  }

  const domainLinks: { name: string; href: string }[] = [];
  for (let i = 0; i < MAX_PAGE_LINKS; i++) {
    if (data.get(`link_active_${i}`) !== "on") continue;
    const name = val(data, `link_name_${i}`), href = val(data, `link_href_${i}`);
    if (!name || name.length > 40 || !LINK_PATTERN.test(href)) return { error: `Link ${i + 1}: give it a short name (up to 40 characters) and a valid destination.` };
    domainLinks.push({ name, href });
  }

  const cards: { title: string; description: string; mediaId: number | null }[] = [];
  for (let i = 0; i < MAX_PAGE_CARDS; i++) {
    if (data.get(`card_active_${i}`) !== "on") continue;
    const title = val(data, `card_title_${i}`), description = val(data, `card_text_${i}`), rawImage = val(data, `card_image_${i}`);
    if (!title || title.length > 100 || !description || description.length > 600) return { error: `Card ${i + 1}: add a title (up to 100 characters) and text (up to 600 characters).` };
    let mediaId: number | null = null;
    if (rawImage && rawImage !== "drawing") {
      mediaId = Number(rawImage);
      if (!Number.isInteger(mediaId) || mediaId < 1 || !(await prisma.media.findFirst({ where: { id: mediaId, mimeType: { startsWith: "image/" } }, select: { id: true } }))) {
        return { error: `Card ${i + 1}: choose an image from the Media library.` };
      }
    }
    cards.push({ title, description, mediaId });
  }
  if (!cards.length) return { error: "Keep at least one card on the page." };

  const key = publicationPageSettingsKey(page);
  const content = JSON.stringify({ heroPrimaryHref, heroSecondaryHref, contactHref, domainLinks, cards });
  const old = await prisma.siteContent.findUnique({ where: { key }, select: { content: true } });
  if (old?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key }, create: { key, title: `Publication page settings: ${page}`, content }, update: { content } });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: key, details: `Updated ${page} page buttons, links and cards`, ipAddress });
  updateTag(CACHE_TAGS.siteContent);
  updateTag(CACHE_TAGS.media);
  refresh();
  return { ok: true, message: "Saved. The page is updated." };
}

export async function resetPublicationPageSettings(data: FormData) {
  const admin = await requireAdmin();
  const page = val(data, "page");
  if (!isPublicationSettingsPage(page)) return;
  const key = publicationPageSettingsKey(page);
  const { count } = await prisma.siteContent.deleteMany({ where: { key } });
  if (!count) return;
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: key, details: `Restored default ${page} page buttons, links and cards`, ipAddress });
  updateTag(CACHE_TAGS.siteContent);
  updateTag(CACHE_TAGS.media);
  refresh();
}
