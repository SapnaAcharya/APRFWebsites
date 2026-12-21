import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { policyResearchText } from "@/content/pages/policy-research";
import {
  DEFAULT_FOCUS,
  DEFAULT_LINKS,
  DEFAULT_OVERLAY,
  HERO_TEXT_FIELDS,
  checkHeroLink,
  heroKey,
  isHeroOverlay,
  parseFocus,
  type HeroDomain,
  type HeroSettings,
  type HeroTextField,
} from "@/lib/hero-settings";

/**
 * Banner settings of one domain hero (SiteContent "hero.research.<domain>.*"):
 * focal point, overlay and button links, with the defaults for anything not
 * saved or not valid. Cached like the other SiteContent reads;
 * saveHeroSettings() calls updateTag(siteContent). The hero's wording and
 * photo are read by the page as before (getPageText, getImageSlots).
 */
export async function getHeroSettings(domain: HeroDomain): Promise<HeroSettings> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent);

  const rows = await prisma.siteContent.findMany({
    where: { key: { startsWith: `hero.research.${domain}.` } },
    select: { key: true, content: true },
  });
  const get = (key: string) => rows.find((r) => r.key === key)?.content.trim() ?? null;
  const overlay = get(heroKey(domain, "overlay"));
  const link = (setting: "primaryHref" | "secondaryHref", fallback: string) => {
    const saved = get(heroKey(domain, setting));
    return (saved && checkHeroLink(saved)) || fallback;
  };

  return {
    focus: parseFocus(get(heroKey(domain, "focus"))) ?? DEFAULT_FOCUS[domain],
    overlay: isHeroOverlay(overlay) ? overlay : DEFAULT_OVERLAY,
    links: {
      primary: link("primaryHref", DEFAULT_LINKS[domain].primary),
      secondary: link("secondaryHref", DEFAULT_LINKS[domain].secondary),
    },
  };
}

/** Today's wording of a domain hero (the defaults in src/content/pages/policy-research.ts). */
export function heroTextDefaults(domain: HeroDomain): Record<HeroTextField, string> {
  const hero = policyResearchText[domain].hero;
  return Object.fromEntries(HERO_TEXT_FIELDS.map(({ field }) => [field, hero[field]])) as Record<HeroTextField, string>;
}
