import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  DEFAULT_PAGE_SETTINGS,
  LINK_PATTERN,
  MAX_PAGE_CARDS,
  MAX_PAGE_LINKS,
  publicationPageSettingsKey,
  type PageCard,
  type PageLink,
  type PublicationPageSettings,
  type PublicationSettingsPage,
} from "@/lib/content/publication-page-settings";

const obj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown, fallback: string, max = 300) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : fallback);
const link = (v: unknown, fallback: string) => (typeof v === "string" && LINK_PATTERN.test(v.trim()) ? v.trim() : fallback);

/** The saved settings of a page, checked, with its default for anything missing. */
export async function getPublicationPageSettings(page: PublicationSettingsPage): Promise<PublicationPageSettings> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.media);

  const base = DEFAULT_PAGE_SETTINGS[page];
  const row = await prisma.siteContent.findUnique({ where: { key: publicationPageSettingsKey(page) }, select: { content: true } });
  let saved: unknown;
  try {
    saved = row ? JSON.parse(row.content) : null;
  } catch {
    saved = null;
  }
  if (!obj(saved)) return base;

  const rawLinks = Array.isArray(saved.domainLinks) ? saved.domainLinks.slice(0, MAX_PAGE_LINKS) : null;
  const domainLinks: PageLink[] = rawLinks
    ? rawLinks.flatMap((v) => (obj(v) && typeof v.name === "string" && v.name.trim() && typeof v.href === "string" && LINK_PATTERN.test(v.href.trim()) ? [{ name: v.name.trim().slice(0, 40), href: v.href.trim() }] : []))
    : base.domainLinks;

  const rawCards = Array.isArray(saved.cards) ? saved.cards.slice(0, MAX_PAGE_CARDS) : [];
  const ids = rawCards.map((v) => (obj(v) ? Number(v.mediaId) : 0)).filter((id) => Number.isInteger(id) && id > 0);
  const media = ids.length ? await prisma.media.findMany({ where: { id: { in: ids }, mimeType: { startsWith: "image/" } }, select: { id: true, path: true } }) : [];
  const paths = new Map(media.map((m) => [m.id, m.path]));
  const cards: PageCard[] = rawCards.flatMap((v) => {
    if (!obj(v) || typeof v.title !== "string" || !v.title.trim()) return [];
    const mediaId = paths.has(Number(v.mediaId)) ? Number(v.mediaId) : null;
    return [{ title: v.title.trim().slice(0, 100), description: str(v.description, "", 600), mediaId, image: mediaId ? paths.get(mediaId)! : null }];
  });

  return {
    configured: cards.length > 0,
    heroPrimaryHref: link(saved.heroPrimaryHref, base.heroPrimaryHref),
    heroSecondaryHref: link(saved.heroSecondaryHref, base.heroSecondaryHref),
    contactHref: link(saved.contactHref, base.contactHref),
    domainLinks,
    cards,
  };
}
