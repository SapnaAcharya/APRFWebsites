import "server-only";

import { prisma } from "@/app/lib/prisma";
import { isPublicationCategory, type PublicationCategory } from "@/data/publications";

/*
 * Admin-side reads and rules for publication records (never cached: the
 * admin always sees the current state). Public reads are in
 * src/lib/db/publications.ts.
 */

export const MAX_TITLE = 300;
export const MAX_SUMMARY = 2000;
export const MAX_AUTHORS = 20;
export const MAX_AUTHOR = 200;
export const MAX_HIGHLIGHTS = 6;
export const MAX_HIGHLIGHT = 200;
export const MAX_EDITION = 100;
export const MAX_SLUG = 120;
export const MAX_URL = 500;

/** Lowercase words joined by single hyphens, e.g. "fiscal-federalism-brief-2027". */
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** "2027", "2027-03" or "2027-03-15". */
export const DATE_PATTERN = /^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/;

/**
 * Addresses already used by the publication pages (the folders under
 * src/app/publications/). A record cannot take one of these.
 */
export const RESERVED_SLUGS = new Set([
  "aprf-bulletin",
  "blogs",
  "opinions-and-views",
  "perspectives",
  "policy-briefs",
  "policy-recommendations",
  "research-articles",
  "research-journals",
  "research-reports",
  "review-papers",
  "study-reports-and-blogs",
]);

/** "Fiscal Federalism: a brief" → "fiscal-federalism-a-brief". */
export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_SLUG)
    .replace(/-+$/g, "");
}

export type AdminPublicationRow = {
  id: number;
  title: string;
  slug: string;
  category: PublicationCategory | null;
  date: string | null;
  isPublished: boolean;
  hasFile: boolean;
  hasLink: boolean;
  domain: string | null;
  /** cover image path, if one is chosen */
  cover: string | null;
  updatedAt: Date;
};

export type PublicationStatusFilter = "ALL" | "PUBLISHED" | "DRAFT";

export function parsePublicationFilter(params: Record<string, string | string[] | undefined>): {
  status: PublicationStatusFilter;
  category: PublicationCategory | null;
  q: string;
} {
  const status = String(params.status ?? "").toUpperCase();
  return {
    status: status === "PUBLISHED" || status === "DRAFT" ? status : "ALL",
    category: isPublicationCategory(params.category) ? params.category : null,
    q: String(params.q ?? "").replace(/\s+/g, " ").trim().slice(0, 100),
  };
}

/** Records for the admin list, newest change first. */
export async function getAdminPublications(filter: {
  status: PublicationStatusFilter;
  category: PublicationCategory | null;
  q?: string;
}): Promise<AdminPublicationRow[]> {
  const rows = await prisma.publication.findMany({
    where: {
      ...(filter.status === "ALL" ? {} : { isPublished: filter.status === "PUBLISHED" }),
      ...(filter.category ? { category: filter.category } : {}),
      ...(filter.q ? { title: { contains: filter.q } } : {}),
    },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      category: true,
      date: true,
      isPublished: true,
      fileId: true,
      externalUrl: true,
      domain: true,
      cover: { select: { path: true, mimeType: true } },
      updatedAt: true,
    },
  });

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: isPublicationCategory(row.category) ? row.category : null,
    date: row.date,
    isPublished: row.isPublished,
    hasFile: row.fileId !== null,
    hasLink: Boolean(row.externalUrl),
    domain: row.domain,
    cover: row.cover?.mimeType.startsWith("image/") ? row.cover.path : null,
    updatedAt: row.updatedAt,
  }));
}

/** How many records there are in total, published and draft. */
export async function getPublicationCounts(): Promise<Record<PublicationStatusFilter, number>> {
  const [all, published] = await Promise.all([
    prisma.publication.count(),
    prisma.publication.count({ where: { isPublished: true } }),
  ]);
  return { ALL: all, PUBLISHED: published, DRAFT: all - published };
}

/** How many publications of each type there are (types with none are left out). */
export async function getPublicationTypeCounts(): Promise<Partial<Record<PublicationCategory, number>>> {
  const rows = await prisma.publication.groupBy({ by: ["category"], _count: { _all: true } });
  const counts: Partial<Record<PublicationCategory, number>> = {};
  for (const row of rows) if (isPublicationCategory(row.category)) counts[row.category] = row._count._all;
  return counts;
}

export type AdminPublication = {
  id: number;
  title: string;
  slug: string;
  category: string;
  summary: string;
  date: string;
  authors: string;
  highlights: string;
  domain: string;
  topic: string;
  edition: string;
  coverId: number | null;
  fileId: number | null;
  externalUrl: string;
  isPublished: boolean;
  publishedAt: Date | null;
  updatedAt: Date;
};

/** One record for the edit form (empty strings for empty fields). */
export async function getAdminPublication(id: number): Promise<AdminPublication | null> {
  const row = await prisma.publication.findUnique({ where: { id } });
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    summary: row.summary ?? "",
    date: row.date ?? "",
    authors: row.authors ?? "",
    highlights: row.highlights ?? "",
    domain: row.domain ?? "",
    topic: row.topic ?? "",
    edition: row.edition ?? "",
    coverId: row.coverId,
    fileId: row.fileId,
    externalUrl: row.externalUrl ?? "",
    isPublished: row.isPublished,
    publishedAt: row.publishedAt,
    updatedAt: row.updatedAt,
  };
}
