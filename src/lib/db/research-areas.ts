import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  BUILT_IN_AREAS,
  DEFAULT_AREA_ICON,
  POLICY_DOMAIN_SLUGS,
  builtInArea,
  isAreaIconKey,
  type PolicyArea,
  type PolicyDomainSlug,
} from "@/components/policy-research/areaRegistry";

/** A JSON array of strings, or null when missing or malformed. */
export function parseFocus(value: string | null): string[] | null {
  if (!value) return null;
  try {
    const list: unknown = JSON.parse(value);
    return Array.isArray(list) && list.every((x) => typeof x === "string") ? list : null;
  } catch {
    return null;
  }
}

type AreaRow = {
  id: number;
  slug: string;
  title: string;
  description: string | null;
  summary: string | null;
  focus: string | null;
  icon: string | null;
  artKey: string | null;
  image: { path: string; altText: string | null } | null;
};

/** A database row with the original wording filled in where it was left empty. */
export function resolveArea(domain: PolicyDomainSlug, row: AreaRow, position: number): PolicyArea {
  const original = builtInArea(domain, row.artKey);
  const key = original?.artKey ?? (row.slug.startsWith(`${domain}-`) ? row.slug.slice(domain.length + 1) : row.slug);
  const icon = isAreaIconKey(row.icon) ? row.icon : (original?.icon ?? DEFAULT_AREA_ICON);
  const focusTexts = parseFocus(row.focus) ?? original?.focus.map((f) => f.text) ?? [];
  return {
    id: row.id,
    key,
    anchor: `${domain}-area-${key}`,
    number: String(position + 1).padStart(2, "0"),
    title: row.title,
    description: row.description ?? original?.description ?? "",
    summary: row.summary ?? original?.summary ?? null,
    // each focus point keeps the original icon of its place, else the area's icon
    focus: focusTexts.map((text, i) => ({ text, icon: original?.focus[i]?.icon ?? icon })),
    icon,
    artIndex: original ? original.index : null,
    image: row.image,
  };
}

/**
 * The visible research areas of each Policy Research domain, in order.
 * Refreshed when Admin → Research areas saves (CACHE_TAGS.researchDomains).
 */
export async function getPolicyAreas(): Promise<Record<PolicyDomainSlug, PolicyArea[]>> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.researchDomains);

  const rows = await prisma.researchArea.findMany({
    where: { isActive: true, domain: { slug: { in: [...POLICY_DOMAIN_SLUGS] } } },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true, slug: true, title: true, description: true, summary: true, focus: true, icon: true, artKey: true,
      image: { select: { path: true, altText: true } },
      domain: { select: { slug: true } },
    },
  });

  const out = { economic: [], social: [], environmental: [] } as Record<PolicyDomainSlug, PolicyArea[]>;
  for (const row of rows) {
    const domain = row.domain.slug as PolicyDomainSlug;
    out[domain].push(resolveArea(domain, row, out[domain].length));
  }
  // a domain always keeps one visible area (Admin → Research areas), so an
  // empty domain means the research areas were never seeded
  for (const domain of POLICY_DOMAIN_SLUGS) if (!out[domain].length) out[domain] = fallbackAreas(domain);
  return out;
}

/** Built-in areas as PolicyArea, for a database without research areas (not seeded). */
export function fallbackAreas(domain: PolicyDomainSlug): PolicyArea[] {
  return BUILT_IN_AREAS[domain].map((a, i) =>
    resolveArea(domain, { id: -1 - i, slug: `${domain}-${a.artKey}`, title: a.title, description: null, summary: null, focus: null, icon: null, artKey: a.artKey, image: null }, i),
  );
}
