import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { policyResearchText } from "@/content/pages/policy-research";
import {
  INFLUENCE_PREFIX,
  fullOrder,
  influenceIds,
  influenceKey,
  influenceTextFields,
  parseIds,
  type InfluenceDomain,
  type InfluenceId,
  type InfluenceStructure,
  type InfluenceTextField,
} from "@/lib/influence-graphic";

/**
 * The stored structure of a domain's "policies influence" graphic
 * (SiteContent "graphic.research.<domain>.influence.*"): order, hidden items,
 * descriptions and replacement pictures, with defaults for anything not saved
 * or not valid. A picture whose Media row is gone (or is not an image) falls
 * back to the drawing. Cached; saveInfluenceGraphic() calls updateTag(siteContent),
 * and Media changes update the media tag.
 */
export async function getInfluenceGraphic(domain: InfluenceDomain): Promise<InfluenceStructure> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.media);

  const rows = await prisma.siteContent.findMany({
    where: { key: { startsWith: INFLUENCE_PREFIX(domain) } },
    select: { key: true, content: true },
  });
  const get = (key: string) => rows.find((r) => r.key === key)?.content.trim() ?? null;

  const imageIds = new Map<InfluenceId, number>();
  const ids = influenceIds(domain);
  for (const id of ids) {
    const n = Number(get(influenceKey(domain, `${id}.image`)));
    if (Number.isInteger(n) && n > 0) imageIds.set(id, n);
  }
  const media = imageIds.size
    ? await prisma.media.findMany({ where: { id: { in: [...imageIds.values()] } }, select: { id: true, path: true, altText: true, mimeType: true } })
    : [];

  const structure: InfluenceStructure = {
    order: fullOrder(domain, parseIds(domain, get(influenceKey(domain, "order")))),
    hidden: parseIds(domain, get(influenceKey(domain, "hidden"))),
    descriptions: {},
    images: {},
  };
  // never hide every item: the graphic would be empty
  if (structure.hidden.length >= ids.length) structure.hidden = [];
  for (const id of ids) {
    const description = get(influenceKey(domain, `${id}.description`));
    if (description) structure.descriptions[id] = description;
    const m = media.find((row) => row.id === imageIds.get(id));
    if (m && m.mimeType.startsWith("image/")) structure.images[id] = { id: m.id, src: m.path, alt: m.altText ?? "" };
  }
  return structure;
}

/** Today's wording of the section (defaults in src/content/pages/policy-research.ts). */
export function influenceTextDefaults(domain: InfluenceDomain): Partial<Record<InfluenceTextField, string>> & { items: Partial<Record<InfluenceId, string>> } {
  const overview: Record<string, unknown> = policyResearchText[domain].overview;
  return {
    ...(Object.fromEntries(influenceTextFields(domain).map(({ field }) => [field, String(overview[field])])) as Partial<Record<InfluenceTextField, string>>),
    items: { ...(overview.influenceItems as Partial<Record<InfluenceId, string>>) },
  };
}
