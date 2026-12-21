import "server-only";

import { constants } from "node:fs";
import { access } from "node:fs/promises";
import { prisma } from "@/app/lib/prisma";
import { parseStoredEventDate } from "@/lib/content/events";
import { uploadDir } from "@/lib/media/storage";
import {
  PUBLICATION_CATEGORIES,
  PUBLICATION_DOMAINS,
  categoryLabels,
  categoryPaths,
  formatPublicationDate,
  type PublicationCategory,
  type PublicationDomain,
} from "@/data/publications";
import { getMenus } from "@/lib/db/navigation";
import { getEventProgramme } from "@/lib/db/events";
import { getProjects } from "@/lib/db/projects";
import { getPublishedPublications } from "@/lib/db/publications";
import { getActiveTeamMembers, getSiteDetails } from "@/lib/db/queries";
import { getPolicyAreas } from "@/lib/db/research-areas";
import { PAGE_SEO_DEFAULTS } from "@/content/seo";
import { POLICY_DOMAIN_SLUGS, type PolicyDomainSlug } from "@/components/policy-research/areaRegistry";

const DAY = 24 * 60 * 60 * 1000;
const TREND_WEEKS = 8;

type UploadStorageStatus = "available" | "not-created" | "unavailable";

async function checkUploadStorage(): Promise<UploadStorageStatus> {
  try {
    await access(uploadDir(), constants.R_OK | constants.W_OK);
    return "available";
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : null;
    return code === "ENOENT" ? "not-created" : "unavailable";
  }
}

export type Trend = { weekly: number[]; last30: number };

/* Per-week counts (oldest first) and the last-30-days total, from creation dates. */
function toTrend(rows: { createdAt: Date | string }[], now: number): Trend {
  const weekly = Array<number>(TREND_WEEKS).fill(0);
  let last30 = 0;
  for (const { createdAt } of rows) {
    const age = now - (createdAt instanceof Date ? createdAt.getTime() : parseStoredEventDate(createdAt));
    const week = Math.floor(age / (7 * DAY));
    if (week >= 0 && week < TREND_WEEKS) weekly[TREND_WEEKS - 1 - week]++;
    if (age <= 30 * DAY) last30++;
  }
  return { weekly, last30 };
}

/* Messages, uploads, admins and the change log. Never cached: always current. */
export async function getDashboardData() {
  const now = Date.now();
  const since = new Date(now - TREND_WEEKS * 7 * DAY);
  const created = { where: { createdAt: { gte: since } }, select: { createdAt: true } } as const;
  const [databaseCheck, uploadStorage, media, admins, messagesNew, messages, activity, signedInToday, tPublications, tProjects, tEvents, tMessages] = await Promise.all([
    prisma.$queryRaw<{ connected: number }[]>`SELECT 1 AS connected`,
    checkUploadStorage(),
    prisma.media.aggregate({ where: { source: "UPLOAD" }, _count: { _all: true }, _sum: { size: true } }),
    prisma.admin.count({ where: { isActive: true } }),
    prisma.contactMessage.count({ where: { status: "NEW" } }),
    prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, subject: true, inquiryType: true, status: true, createdAt: true },
    }),
    prisma.auditLog.findMany({
      where: { action: { notIn: ["LOGIN", "LOGOUT"] } },
      orderBy: { createdAt: "desc" },
      take: 8,
      select: { id: true, action: true, entity: true, details: true, createdAt: true, admin: { select: { name: true } } },
    }),
    prisma.admin.count({ where: { isActive: true, lastLoginAt: { gte: new Date(now - DAY) } } }),
    prisma.publication.findMany({ ...created, where: { ...created.where, isPublished: true } }),
    prisma.project.findMany({ ...created, where: { ...created.where, isPublished: true } }),
    prisma.event.findMany({ where: { isPublished: true }, select: { createdAt: true } }),
    prisma.contactMessage.findMany(created),
  ]);
  /* optional: ADMIN_STORAGE_QUOTA_MB shows the uploads folder as a share of that size */
  const quotaMb = Number(process.env.ADMIN_STORAGE_QUOTA_MB);
  return {
    signedInToday,
    databaseConnected: databaseCheck.length > 0,
    uploadStorageStatus: uploadStorage === "not-created" && media._count._all > 0 ? "unavailable" : uploadStorage,
    storageQuotaBytes: quotaMb > 0 ? quotaMb * 1024 * 1024 : null,
    trends: {
      publications: toTrend(tPublications, now),
      projects: toTrend(tProjects, now),
      events: toTrend(tEvents, now),
      messages: toTrend(tMessages, now),
    } satisfies Record<string, Trend>,
    media: { files: media._count._all, bytes: media._sum.size ?? 0 },
    admins,
    messagesNew,
    messages,
    activity,
  };
}

/* ------------------------------------------------------------------ */
/* What visitors see now. Reads the very same (cached) functions the    */
/* public pages use, so every figure matches the live website.          */
/* ------------------------------------------------------------------ */

/* The publication pages: one per listing page in categoryPaths (so a page that
   several categories share, like Study Reports and Blogs, counts once). Blogs'
   own page always shows "Coming soon" and has no category. */
const PUBLICATION_PAGES: { path: string; categories: PublicationCategory[] }[] = Object.entries(
  PUBLICATION_CATEGORIES.reduce<Record<string, PublicationCategory[]>>((pages, category) => {
    (pages[categoryPaths[category]] ??= []).push(category);
    return pages;
  }, {}),
).map(([path, categories]) => ({ path, categories }));

/* The policy domains come from the Policy Research registry (one page and one
   publication/project tag each). Their names are the menu's, when it has them. */
type DomainPage = { slug: PolicyDomainSlug; label: string; name: PublicationDomain };

function domainPages(menus: Awaited<ReturnType<typeof getMenus>>): DomainPage[] {
  const menuLabel = (href: string) =>
    menus.HEADER.flatMap((l) => l.children ?? []).find((c) => c.href === href)?.label;
  return POLICY_DOMAIN_SLUGS.flatMap((slug) => {
    const name = PUBLICATION_DOMAINS.find((d) => d.toLowerCase() === slug);
    return name ? [{ slug, name, label: menuLabel(`/policy-research/${slug}`) ?? `${name} Policy Research` }] : [];
  });
}

/** A public list with nothing in it, and the admin page that fills it. */
export type EmptyList = { label: string; edit: string };

export async function getWebsiteOverview() {
  const [experts, board, areas, ongoing, completed, publications, programme, site, drafts, menus] = await Promise.all([
    getActiveTeamMembers("EXPERT"),
    getActiveTeamMembers("ADVISORY_BOARD"),
    getPolicyAreas(),
    getProjects("ONGOING"),
    getProjects("COMPLETED"),
    getPublishedPublications(),
    getEventProgramme(),
    getSiteDetails(),
    Promise.all([
      prisma.publication.count({ where: { isPublished: false } }),
      prisma.project.count({ where: { isPublished: false } }),
      prisma.event.count({ where: { isPublished: false } }),
      prisma.researchArea.count({ where: { domain: { slug: { in: [...POLICY_DOMAIN_SLUGS] } } } }),
    ]),
    getMenus(),
  ]);
  const DOMAIN_PAGES = domainPages(menus);
  const [pubDrafts, projDrafts, eventDrafts, areaRows] = drafts;

  /* lists the admin fills that show nothing on the website */
  const lists: (EmptyList & { count: number })[] = [
    { label: "Team of Experts", edit: "/admin/people", count: experts.length },
    { label: "Advisory Board", edit: "/admin/people", count: board.length },
    ...DOMAIN_PAGES.map(({ slug, label }) => ({ label, edit: "/admin/research-areas", count: areas[slug].length })),
    { label: "Ongoing Projects", edit: "/admin/projects", count: ongoing.length },
    { label: "Completed Projects", edit: "/admin/projects", count: completed.length },
    { label: "Upcoming Events", edit: "/admin/events", count: programme.upcoming.length },
    { label: "Past Events", edit: "/admin/events", count: programme.past.length },
  ];
  const empty: EmptyList[] = lists.filter((l) => l.count === 0).map(({ label, edit }) => ({ label, edit }));

  /* publication pages with no real publications (they show samples or "Coming soon") */
  const publicationPagesWithout = PUBLICATION_PAGES.filter(
    ({ categories }) => !publications.some((p) => !p.sample && categories.includes(p.category)),
  ).length;

  /* the research portfolio: what each domain has on the website */
  const domains = DOMAIN_PAGES.map(({ slug, label, name }) => {
    return {
      slug,
      label,
      name,
      view: `/policy-research/${slug}`,
      areas: areas[slug].length,
      publications: publications.filter((p) => !p.sample && p.domain === name).length,
      ongoing: ongoing.filter((p) => p.domain === name).length,
      completed: completed.filter((p) => p.domain === name).length,
    };
  });
  const untagged = {
    publications: publications.filter((p) => !p.sample && !p.domain).length,
    projects: [...ongoing, ...completed].filter((p) => !p.domain).length,
  };

  /* the newest real publications on the website (samples are left out) */
  const latest = publications
    .filter((p) => !p.sample)
    .slice(0, 4)
    .map((p) => ({
      title: p.title,
      type: categoryLabels[p.category],
      date: p.date ? formatPublicationDate(p.date) : null,
      summary: p.summary ?? null,
      cover: p.cover ?? null,
      href: p.href ?? null,
      file: p.fileType ? p.link : null,
      fileType: p.fileType ?? null,
    }));

  return {
    domains,
    latest,
    untagged,
    empty,
    publicationPagesWithout,
    /* no research areas saved yet: the Policy Research pages show their built-in lists */
    builtInAreas: areaRows === 0,
    site,
    drafts: { publications: pubDrafts, projects: projDrafts, events: eventDrafts },
    totals: {
      publications: publications.filter((p) => !p.sample).length,
      samples: publications.filter((p) => p.sample).length,
      projects: ongoing.length + completed.length,
      ongoing: ongoing.length,
      completed: completed.length,
      upcoming: programme.upcoming.length,
      past: programme.past.length,
      people: experts.length + board.length,
      pages: PAGE_SEO_DEFAULTS.length,
      areas: domains.reduce((n, d) => n + d.areas, 0),
    },
  };
}



/** "5 minutes ago", "yesterday", "3 Dec". */
export function timeAgo(date: Date, now = new Date()): string {
  const s = Math.round((now.getTime() - date.getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} minute${m === 1 ? "" : "s"} ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hour${h === 1 ? "" : "s"} ago`;
  const d = Math.round(h / 24);
  if (d === 1) return "yesterday";
  if (d < 7) return `${d} days ago`;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Kathmandu" });
}

export type DashboardData = Awaited<ReturnType<typeof getDashboardData>>;
export type WebsiteOverview = Awaited<ReturnType<typeof getWebsiteOverview>>;
