import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { isPublicationDomain, type PublicationDomain } from "@/data/publications";

/*
 * Public reads of the projects added in Admin › Projects. Only published
 * projects are returned. Cached like the other public reads; the admin
 * actions call updateTag(CACHE_TAGS.projects) when a project changes.
 * Dates are calendar days, returned as "YYYY-MM-DD".
 */

export type ProjectStatus = "ONGOING" | "COMPLETED";

export const projectPath = (slug: string) => `/projects/${slug}`;

export type ProjectImage = { path: string; alt: string; width: number | null; height: number | null };

export type PublicProject = {
  id: number;
  slug: string;
  href: string;
  title: string;
  summary: string | null;
  domain: PublicationDomain | null;
  topic: string | null;
  status: ProjectStatus;
  /** 1–5: the "How we work" stage an ongoing project has reached. */
  stage: number | null;
  startDate: string | null;
  endDate: string | null;
  cover: ProjectImage | null;
};

export type ProjectResourceLink = { label: string; href: string; isFile: boolean; size: number | null };

export type PublicProjectDetail = PublicProject & {
  description: string;
  objectives: string | null;
  partners: string[];
  photos: ProjectImage[];
  resources: ProjectResourceLink[];
};

const mediaSelect = { path: true, altText: true, width: true, height: true, mimeType: true } as const;
type MediaRow = { path: string; altText: string | null; width: number | null; height: number | null; mimeType: string };

const image = (m: MediaRow | null): ProjectImage | null =>
  m && m.mimeType.startsWith("image/") ? { path: m.path, alt: m.altText ?? "", width: m.width, height: m.height } : null;

const day = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : null);

const cardSelect = {
  id: true,
  slug: true,
  title: true,
  summary: true,
  domain: true,
  topic: true,
  status: true,
  stage: true,
  startDate: true,
  endDate: true,
  cover: { select: mediaSelect },
} as const;

type CardRow = {
  id: number;
  slug: string;
  title: string;
  summary: string | null;
  domain: string | null;
  topic: string | null;
  status: string;
  stage: number | null;
  startDate: Date | null;
  endDate: Date | null;
  cover: MediaRow | null;
};

function toCard(row: CardRow): PublicProject {
  const status: ProjectStatus = row.status === "COMPLETED" ? "COMPLETED" : "ONGOING";
  return {
    id: row.id,
    slug: row.slug,
    href: projectPath(row.slug),
    title: row.title,
    summary: row.summary,
    domain: isPublicationDomain(row.domain) ? row.domain : null,
    topic: row.topic,
    status,
    stage: status === "ONGOING" && row.stage && row.stage >= 1 && row.stage <= 5 ? row.stage : null,
    startDate: day(row.startDate),
    endDate: day(row.endDate),
    cover: image(row.cover),
  };
}

/** Published projects with this status, newest start first (undated last). */
export async function getProjects(status: ProjectStatus): Promise<PublicProject[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.projects, CACHE_TAGS.media);

  const rows = await prisma.project.findMany({
    where: { isPublished: true, status },
    orderBy: [{ startDate: "desc" }, { updatedAt: "desc" }],
    select: cardSelect,
  });
  return rows.map(toCard);
}

/** One published project with its photos and documents, or null. */
export async function getProjectBySlug(slug: string): Promise<PublicProjectDetail | null> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.projects, CACHE_TAGS.media);

  const row = await prisma.project.findFirst({
    where: { slug, isPublished: true },
    select: {
      ...cardSelect,
      description: true,
      objectives: true,
      partners: true,
      photos: { orderBy: { sortOrder: "asc" }, select: { media: { select: mediaSelect } } },
      resources: {
        orderBy: { sortOrder: "asc" },
        select: { label: true, url: true, file: { select: { path: true, size: true, mimeType: true } } },
      },
    },
  });
  if (!row) return null;

  return {
    ...toCard(row),
    description: row.description,
    objectives: row.objectives,
    partners: (row.partners ?? "")
      .split("\n")
      .map((p) => p.trim())
      .filter(Boolean),
    photos: row.photos.map((p) => image(p.media)).filter((p): p is ProjectImage => p !== null),
    resources: row.resources.flatMap((r): ProjectResourceLink[] => {
      if (r.file && r.file.mimeType === "application/pdf") {
        return [{ label: r.label, href: r.file.path, isFile: true, size: r.file.size }];
      }
      return r.url ? [{ label: r.label, href: r.url, isFile: false, size: null }] : [];
    }),
  };
}

/** Addresses of every published project, for prerendering their pages. */
export async function getPublishedProjectSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.projects);

  const rows = await prisma.project.findMany({ where: { isPublished: true }, select: { slug: true } });
  return rows.map((row) => row.slug);
}
