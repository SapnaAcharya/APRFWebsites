import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { policyResearchText } from "@/content/pages/policy-research";
import {
  FORCE_IDS,
  FORCE_TEXT_FIELDS,
  FORCES_PREFIX,
  MIN_SHOWN_FORCES,
  forceKey,
  isForceIcon,
  parseForceIds,
  type ForceDomain,
  type ForceId,
  type ForceStructure,
  type ForceTextField,
} from "@/lib/forces-graphic";

/**
 * The stored structure of a domain's "interconnected policy decisions"
 * graphic (SiteContent "graphic.research.<domain>.forces.*"): order, hidden
 * nodes, descriptions and icons, with defaults for anything not saved or not
 * valid. Cached; saveForcesGraphic() calls updateTag(siteContent).
 */
export async function getForcesGraphic(domain: ForceDomain): Promise<ForceStructure> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent);

  const rows = await prisma.siteContent.findMany({
    where: { key: { startsWith: FORCES_PREFIX(domain) } },
    select: { key: true, content: true },
  });
  const get = (key: string) => rows.find((r) => r.key === key)?.content.trim() ?? null;

  const order = parseForceIds(get(forceKey(domain, "order")));
  const hidden = parseForceIds(get(forceKey(domain, "hidden")));
  const structure: ForceStructure = {
    order: order.length === FORCE_IDS.length ? order : [...FORCE_IDS],
    // never fewer than MIN_SHOWN_FORCES on the ring
    hidden: FORCE_IDS.length - hidden.length >= MIN_SHOWN_FORCES ? hidden : [],
    descriptions: {},
    icons: {},
  };
  for (const id of FORCE_IDS) {
    const description = get(forceKey(domain, `${id}.description`));
    if (description) structure.descriptions[id] = description;
    const icon = get(forceKey(domain, `${id}.icon`));
    if (isForceIcon(icon)) structure.icons[id] = icon;
  }
  return structure;
}

/** Today's wording of the section (defaults in src/content/pages/policy-research.ts). */
export function forceTextDefaults(domain: ForceDomain): Record<ForceTextField, string> & { items: Record<ForceId, string> } {
  const overview = policyResearchText[domain].overview;
  return {
    ...(Object.fromEntries(FORCE_TEXT_FIELDS.map(({ field }) => [field, overview[field]])) as Record<ForceTextField, string>),
    items: { ...overview.forceItems },
  };
}
