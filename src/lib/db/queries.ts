import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import {
  displayNumber,
  type AboutObjective,
  type AboutPillar,
  type AboutValue,
} from "@/lib/content/about";
import { textGetter, type ContentMap } from "@/lib/content/text";
import {
  IMAGE_SLOTS,
  IMAGE_SLOT_PREFIX,
  ANIMATION_PREFIX,
  animationContentKey,
  animationsFor,
  defaultAnimation,
  slotContentKey,
  type ImageSlotId,
  type SlotImage,
} from "@/lib/media/slots";

/*
 * Every database read used by the public pages lives here. Pages call these
 * functions; components never talk to the database directly.
 *
 * Caching: each function is cached with "use cache" for as long as possible
 * (cacheLife "max"), so pages stay static and fast and the database is not
 * read on every visit. Each result carries a tag. When the admin dashboard
 * saves a change, it calls updateTag() with the matching tag (see
 * CACHE_TAGS) so the affected pages refresh straight away.
 */

export const CACHE_TAGS = {
  siteContent: "site-content",
  homeSteps: "home-steps",
  corePillars: "core-pillars",
  institutionalValues: "institutional-values",
  objectives: "objectives",
  media: "media",
  researchDomains: "research-domains",
  projects: "projects",
  events: "events",
  teamMembers: "team-members",
  navigation: "navigation",
  pageSeo: "page-seo",
} as const;

/** Fallback colour class for rows saved without one. */
const DEFAULT_COLOR = "blue";

export { contentList, contentText, type ContentMap } from "@/lib/content/text";

/** All text blocks whose key starts with `prefix`, e.g. "home.". */
export async function getSiteContent(prefix: string): Promise<ContentMap> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent);

  const rows = await prisma.siteContent.findMany({
    where: { key: { startsWith: prefix } },
    select: { key: true, content: true },
  });

  return Object.fromEntries(rows.map((row) => [row.key, row.content]));
}

/** Contact details and organisation wording shown on every page. */
export type SiteDetails = {
  name: string;
  tagline: string;
  description: string;
  copyright: string;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  website: string;
  websiteHref: string;
};

/** Office hours and map position for the Contact page (SiteContent "contact.*"); each is null until set in the admin. */
export async function getContactLocation(): Promise<{ hours: string | null; latitude: number | null; longitude: number | null }> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent);

  const rows = await prisma.siteContent.findMany({ where: { key: { startsWith: "contact." } }, select: { key: true, content: true } });
  const get = (key: string) => rows.find((r) => r.key === key)?.content.trim() || null;
  const lat = Number(get("contact.map.latitude"));
  const lng = Number(get("contact.map.longitude"));
  const hasMap = get("contact.map.latitude") !== null && Number.isFinite(lat) && Number.isFinite(lng);
  return { hours: get("contact.hours"), latitude: hasMap ? lat : null, longitude: hasMap ? lng : null };
}

/** Site details (SiteContent "site.*") with ready-made link targets. */
export async function getSiteDetails(): Promise<SiteDetails> {
  const t = textGetter(await getSiteContent("site."));
  const phone = t("site.contact.phone");
  const email = t("site.contact.email");
  const website = t("site.contact.website");

  return {
    name: t("site.brand.name"),
    tagline: t("site.brand.tagline"),
    description: t("site.brand.description"),
    copyright: t("site.brand.copyright"),
    address: t("site.contact.address"),
    phone,
    phoneHref: `tel:${phone.replace(/[^\d+]/g, "")}`,
    email,
    emailHref: `mailto:${email}`,
    website,
    websiteHref: /^https?:\/\//i.test(website) ? website : `https://${website}`,
  };
}

/**
 * Wording for the About pages ("about.*"), plus the official vision and
 * mission statements, which are stored once (home.vision, home.mission)
 * and shown on the homepage and the About pages alike.
 */
export async function getAboutText(): Promise<ContentMap> {
  const [about, home] = await Promise.all([getSiteContent("about."), getSiteContent("home.")]);
  return { ...about, "home.vision": home["home.vision"] ?? "", "home.mission": home["home.mission"] ?? "" };
}

export type HomeStep = { key: string; title: string; image?: { src: string; alt: string } };

/** Homepage "How APRF works" steps, in order. Hidden steps are left out. */
export async function getHomeSteps(): Promise<HomeStep[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.homeSteps);

  const steps = await prisma.homeStep.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    select: { key: true, title: true },
  });
  // optional photo per step (Admin → Homepage → How APRF works), stored as home.step.image.<key>
  const rows = await prisma.siteContent.findMany({
    where: { key: { startsWith: "home.step.image." } },
    select: { key: true, content: true },
  });
  const ids = rows.map((r) => Number(r.content)).filter(Number.isInteger);
  const media = new Map((await prisma.media.findMany({ where: { id: { in: ids } } })).map((m) => [m.id, m]));
  const byKey = new Map(rows.map((r) => [r.key.replace("home.step.image.", ""), media.get(Number(r.content))]));
  return steps.map((s) => {
    const m = byKey.get(s.key);
    return m ? { ...s, image: { src: m.path, alt: m.altText ?? "" } } : s;
  });
}

export type HomeResearchDomain = {
  slug: string;
  /** Research area titles, used as the card's topics when none are written. */
  areaTitles: string[];
  title: string;
  description: string;
  image: string | null;
};

/** Homepage research cards, in display order. */
export async function getHomeResearchDomains(): Promise<HomeResearchDomain[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.researchDomains);

  const rows = await prisma.researchDomain.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
    include: {
      areas: { where: { isActive: true }, orderBy: { sortOrder: "asc" }, select: { title: true } },
    },
  });

  return rows.map((row) => ({
    slug: row.slug,
    areaTitles: row.areas.map((a) => a.title),
    title: row.title,
    description: row.description,
    image: row.image,
  }));
}

export type CorePillar = {
  key: string;
  title: string;
  subtitle: string | null;
  homeTagline: string | null;
  description: string;
  detail: string | null;
  focusPoints: string[];
  color: string | null;
};

/** Core pillars, in order. Hidden pillars are left out. */
export async function getCorePillars(): Promise<CorePillar[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.corePillars);

  const rows = await prisma.corePillar.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  return rows.map((row) => ({
    key: row.key,
    title: row.title,
    subtitle: row.subtitle,
    homeTagline: row.homeTagline,
    description: row.description,
    detail: row.detail,
    focusPoints: parseStringList(row.focusPoints),
    color: row.color,
  }));
}

/** Core pillars in the shape the About page components use. */
export async function getAboutPillars(): Promise<AboutPillar[]> {
  const pillars = await getCorePillars();
  return pillars.map((p, i) => ({
    id: p.key,
    number: displayNumber(i),
    title: p.title,
    subtitle: p.subtitle ?? "",
    description: p.description,
    detail: p.detail ?? p.description,
    focus: p.focusPoints,
    color: p.color ?? DEFAULT_COLOR,
  }));
}

/** Institutional values, in order. Hidden values are left out. */
export async function getInstitutionalValues(): Promise<AboutValue[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.institutionalValues);

  const rows = await prisma.institutionalValue.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  return rows.map((row, i) => {
    const commitments = parseStringList(row.commitments);
    return {
      id: row.key,
      number: displayNumber(i),
      title: row.title,
      subtitle: row.subtitle ?? "",
      description: row.description,
      ...(commitments.length > 0 ? { commitments } : {}),
      color: row.color ?? DEFAULT_COLOR,
    };
  });
}

/** Key objectives, in order. Hidden objectives are left out. */
export async function getObjectives(): Promise<AboutObjective[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.objectives);

  const rows = await prisma.objective.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  return rows.map((row, i) => ({
    id: row.key,
    number: displayNumber(i),
    title: row.title,
    description: row.description,
    detail: row.detail ?? row.description,
    color: row.color ?? DEFAULT_COLOR,
  }));
}

/** Active board or expert profiles shown on the public About subpages. */
export async function getActiveTeamMembers(category: "ADVISORY_BOARD" | "EXPERT") {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.teamMembers, CACHE_TAGS.media);
  return prisma.teamMember.findMany({
    where: { category, isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: { id: true, name: true, designation: true, biography: true, image: true, expertise: true },
  });
}

/**
 * The image chosen for every image place on the site (see IMAGE_SLOTS), or
 * its default photo. A choice whose upload no longer exists falls back to
 * the default too.
 */
export async function getImageSlots(): Promise<Record<ImageSlotId, SlotImage>> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.media);

  const rows = await prisma.siteContent.findMany({
    where: { key: { startsWith: IMAGE_SLOT_PREFIX } },
    select: { key: true, content: true },
  });
  const animationRows = await prisma.siteContent.findMany({
    where: { key: { startsWith: ANIMATION_PREFIX } },
    select: { key: true, content: true },
  });
  const savedAnimation = new Map(animationRows.map((row) => [row.key, row.content]));
  const chosen = new Map(rows.map((row) => [row.key, Number(row.content)]));
  const ids = [...chosen.values()].filter(Number.isInteger);
  const media = new Map(
    (await prisma.media.findMany({ where: { id: { in: ids } } })).map((m) => [m.id, m]),
  );

  const result = {} as Record<ImageSlotId, SlotImage>;
  for (const slot of Object.keys(IMAGE_SLOTS) as ImageSlotId[]) {
    const item = media.get(chosen.get(slotContentKey(slot)) ?? NaN);
    // the saved animation counts only if this place still offers it
    const saved = savedAnimation.get(animationContentKey(slot));
    const offered = animationsFor(slot);
    const animation = offered && saved && (offered as readonly string[]).includes(saved) ? (saved as (typeof offered)[number]) : defaultAnimation(slot);
    result[slot] = item
      ? { src: item.path, alt: item.altText, width: item.width, height: item.height, customised: true, animation }
      : { src: IMAGE_SLOTS[slot].defaultSrc ?? "", alt: null, width: null, height: null, customised: false, animation };
  }
  return result;
}

function parseStringList(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}
