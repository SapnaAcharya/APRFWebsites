import "server-only";

import { prisma } from "@/app/lib/prisma";
import { PUBLICATION_DOMAINS, type PublicationDomain } from "@/data/publications";
import { resolveArea } from "@/lib/db/research-areas";
import {
  POLICY_DOMAIN_SLUGS,
  builtInArea,
  type PolicyArea,
  type PolicyDomainSlug,
} from "@/components/policy-research/areaRegistry";

/*
 * Research areas for the admin (uncached): Admin → Research areas, and the
 * research-area lists of the publication and project forms.
 */

export const domainSlugOf = (domain: PublicationDomain) => domain.toLowerCase() as PolicyDomainSlug;

export const DOMAIN_NAMES: Record<PolicyDomainSlug, string> = {
  economic: "Economic Policy Research",
  social: "Social Policy Research",
  environmental: "Environmental Policy Research",
};

const AREA_SELECT = {
  id: true, slug: true, title: true, description: true, summary: true, focus: true, icon: true, artKey: true,
  image: { select: { path: true, altText: true } },
  isActive: true, sortOrder: true, domainId: true, domain: { select: { slug: true } },
} as const;

export type AdminResearchArea = PolicyArea & {
  domain: PolicyDomainSlug;
  artKey: string | null;
  isActive: boolean;
  /** one of the 11 original areas (hand-drawn illustrations; can be hidden, not deleted) */
  isOriginal: boolean;
  /** which fields still show the original wording from code */
  usesOriginal: { description: boolean; summary: boolean; focus: boolean };
};

type Row = {
  id: number; slug: string; title: string; description: string | null; summary: string | null; focus: string | null;
  icon: string | null; artKey: string | null; isActive: boolean; domain: { slug: string };
  image: { path: string; altText: string | null } | null;
};

function toAdmin(row: Row, position: number): AdminResearchArea {
  const domain = row.domain.slug as PolicyDomainSlug;
  const original = builtInArea(domain, row.artKey);
  return {
    ...resolveArea(domain, row, position),
    domain,
    artKey: row.artKey,
    isActive: row.isActive,
    isOriginal: Boolean(original),
    usesOriginal: {
      description: Boolean(original) && row.description === null,
      summary: Boolean(original?.summary) && row.summary === null,
      focus: Boolean(original?.focus.length) && row.focus === null,
    },
  };
}

/** Every area of each domain, shown and hidden, in order. */
export async function getAdminResearchAreas(): Promise<Record<PolicyDomainSlug, AdminResearchArea[]>> {
  const rows = await prisma.researchArea.findMany({
    where: { domain: { slug: { in: [...POLICY_DOMAIN_SLUGS] } } },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: AREA_SELECT,
  });
  const out = { economic: [], social: [], environmental: [] } as Record<PolicyDomainSlug, AdminResearchArea[]>;
  for (const row of rows) {
    const list = out[row.domain.slug as PolicyDomainSlug];
    list.push(toAdmin(row, list.length));
  }
  return out;
}

export async function getAdminResearchArea(id: number): Promise<AdminResearchArea | null> {
  const row = await prisma.researchArea.findUnique({ where: { id }, select: AREA_SELECT });
  if (!row || !(POLICY_DOMAIN_SLUGS as readonly string[]).includes(row.domain.slug)) return null;
  // its number: place among the domain's areas
  const before = await prisma.researchArea.count({ where: { domainId: row.domainId, sortOrder: { lt: row.sortOrder } } });
  return toAdmin(row, before);
}

/**
 * Research area titles of each domain for the publication and project
 * forms: the shown areas, plus `keep` (a record's current area) when it is
 * hidden, so editing the record does not drop it.
 */
export async function getResearchAreaTitles(keep?: string | null): Promise<Record<PublicationDomain, string[]>> {
  const rows = await prisma.researchArea.findMany({
    where: { domain: { slug: { in: [...POLICY_DOMAIN_SLUGS] } }, OR: [{ isActive: true }, ...(keep ? [{ title: keep }] : [])] },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: { title: true, domain: { select: { slug: true } } },
  });
  return Object.fromEntries(
    PUBLICATION_DOMAINS.map((domain) => [domain, rows.filter((r) => r.domain.slug === domainSlugOf(domain)).map((r) => r.title)]),
  ) as Record<PublicationDomain, string[]>;
}

/** Whether `title` is a research area (shown or hidden) of the domain. */
export async function isResearchAreaOf(domain: PublicationDomain, title: string): Promise<boolean> {
  const found = await prisma.researchArea.findFirst({
    where: { title, domain: { slug: domainSlugOf(domain) } },
    select: { id: true },
  });
  return Boolean(found);
}

/** How many publications and projects are filed under each area: "economic|Fiscal Federalism" → count. */
export async function getResearchAreaUsage(): Promise<Map<string, number>> {
  const [pubs, projects] = await Promise.all([
    prisma.publication.groupBy({ by: ["domain", "topic"], where: { topic: { not: null } }, _count: { _all: true } }),
    prisma.project.groupBy({ by: ["domain", "topic"], where: { topic: { not: null } }, _count: { _all: true } }),
  ]);
  const usage = new Map<string, number>();
  for (const row of [...pubs, ...projects]) {
    if (!row.domain || !row.topic) continue;
    const key = `${row.domain.toLowerCase()}|${row.topic}`;
    usage.set(key, (usage.get(key) ?? 0) + row._count._all);
  }
  return usage;
}
