import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  SHOW_SAMPLE_PUBLICATIONS,
  isPublicationCategory,
  isPublicationDomain,
  sortPublications,
  type Publication,
} from "@/data/publications";
import { samplePublications } from "@/data/samplePublications";

/*
 * Public reads of the publication records added in Admin › Publications.
 * Only published records are returned. Cached like the other public reads
 * (see src/lib/db/queries.ts): the admin actions call updateTag() with
 * PUBLICATIONS_TAG when a record changes.
 */

export const PUBLICATIONS_TAG = "publications";

/** Address of a publication's own page. */
export const publicationPath = (slug: string) => `/publications/${slug}`;

/** A publication with what its own page shows beyond the card. */
export type PublicationDetail = Publication & {
  slug: string;
  /** The PDF uploaded in Media, if any. */
  file?: { path: string; size: number };
  /** Link to the publication elsewhere (journal site, DOI), if any. */
  externalUrl?: string;
  /** Description of the cover image, from Media. */
  coverAlt?: string;
};

const select = {
  id: true,
  title: true,
  slug: true,
  category: true,
  summary: true,
  date: true,
  authors: true,
  highlights: true,
  domain: true,
  topic: true,
  edition: true,
  externalUrl: true,
  cover: { select: { path: true, altText: true, mimeType: true } },
  file: { select: { path: true, size: true, mimeType: true } },
} as const;

type Row = {
  id: number;
  title: string;
  slug: string;
  category: string;
  summary: string | null;
  date: string | null;
  authors: string | null;
  highlights: string | null;
  domain: string | null;
  topic: string | null;
  edition: string | null;
  externalUrl: string | null;
  cover: { path: string; altText: string | null; mimeType: string } | null;
  file: { path: string; size: number; mimeType: string } | null;
};

/** Database row → the card shape the publication lists use. */
function toCard(row: Row): Publication | null {
  const detail = toPublication(row);
  if (!detail) return null;
  return {
    id: detail.id,
    href: detail.href,
    title: detail.title,
    category: detail.category,
    summary: detail.summary,
    date: detail.date,
    authors: detail.authors,
    highlights: detail.highlights,
    domain: detail.domain,
    topic: detail.topic,
    edition: detail.edition,
    cover: detail.cover,
    link: detail.link,
    fileType: detail.fileType,
  };
}

/** Database row → everything a publication's own page shows. */
function toPublication(row: Row): PublicationDetail | null {
  if (!isPublicationCategory(row.category)) return null;

  const href = publicationPath(row.slug);
  const file = row.file && row.file.mimeType === "application/pdf" ? { path: row.file.path, size: row.file.size } : undefined;
  const cover = row.cover && row.cover.mimeType.startsWith("image/") ? row.cover : null;
  const authors = (row.authors ?? "")
    .split("\n")
    .map((name) => name.trim())
    .filter(Boolean);
  const highlights = (row.highlights ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return {
    id: `publication-${row.id}`,
    slug: row.slug,
    href,
    title: row.title,
    category: row.category,
    ...(row.summary ? { summary: row.summary } : {}),
    ...(row.date ? { date: row.date } : {}),
    ...(authors.length ? { authors } : {}),
    ...(highlights.length ? { highlights } : {}),
    ...(isPublicationDomain(row.domain) ? { domain: row.domain } : {}),
    ...(row.topic ? { topic: row.topic } : {}),
    ...(row.edition ? { edition: row.edition } : {}),
    ...(cover ? { cover: cover.path, coverAlt: cover.altText ?? undefined } : {}),
    ...(file ? { file, fileType: "PDF" } : {}),
    ...(row.externalUrl ? { externalUrl: row.externalUrl } : {}),
    // The card's action: the PDF, else the outside link, else the record's page.
    link: file?.path ?? row.externalUrl ?? href,
  };
}

/** Every published record, newest first (plus the samples, if switched on). */
export async function getPublishedPublications(): Promise<Publication[]> {
  "use cache";
  cacheLife("max");
  cacheTag(PUBLICATIONS_TAG, CACHE_TAGS.media);

  const rows = await prisma.publication.findMany({ where: { isPublished: true }, select });
  // Only what the cards need goes to the browser.
  const cards = rows.map(toCard).filter((item): item is Publication => item !== null);

  return sortPublications(SHOW_SAMPLE_PUBLICATIONS ? [...cards, ...samplePublications] : cards);
}

/** One published record by its address, or null. */
export async function getPublicationBySlug(slug: string): Promise<PublicationDetail | null> {
  "use cache";
  cacheLife("max");
  cacheTag(PUBLICATIONS_TAG, CACHE_TAGS.media);

  const row = await prisma.publication.findFirst({ where: { slug, isPublished: true }, select });
  return row ? toPublication(row) : null;
}

/** Addresses of every published record, for prerendering their pages. */
export async function getPublishedSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  cacheTag(PUBLICATIONS_TAG);

  const rows = await prisma.publication.findMany({ where: { isPublished: true }, select: { slug: true } });
  return rows.map((row) => row.slug);
}
