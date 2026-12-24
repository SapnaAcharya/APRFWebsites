/*
 * Admin-managed structure of a publication page (Admin → Publications):
 * where the banner buttons and the empty-state button go, the links shown
 * under the "About" cards, and the cards themselves (one to six, each with a
 * title, text and an optional Media library photo). Wording of the rest of
 * the page stays in Page wording. Until the admin first saves, the page uses
 * its default wording and the defaults below, so nothing changes.
 * Stored in SiteContent as "publications.page-settings.<page>".
 */
export const PUBLICATION_PAGE_SETTINGS_PREFIX = "publications.page-settings.";
export const publicationPageSettingsKey = (page: string) => `${PUBLICATION_PAGE_SETTINGS_PREFIX}${page}`;

/** Pages that have these settings so far. */
export const PUBLICATION_SETTINGS_PAGES = ["blogs"] as const;
export type PublicationSettingsPage = (typeof PUBLICATION_SETTINGS_PAGES)[number];
export const isPublicationSettingsPage = (v: unknown): v is PublicationSettingsPage =>
  typeof v === "string" && (PUBLICATION_SETTINGS_PAGES as readonly string[]).includes(v);

export const MAX_PAGE_CARDS = 6;
export const MAX_PAGE_LINKS = 6;

export type PageLink = { name: string; href: string };
export type PageCard = { title: string; description: string; mediaId: number | null; image: string | null };
export type PublicationPageSettings = {
  /** false until the admin first saves: cards then come from the page wording */
  configured: boolean;
  heroPrimaryHref: string;
  heroSecondaryHref: string;
  contactHref: string;
  domainLinks: PageLink[];
  cards: PageCard[];
};

export const DEFAULT_DOMAIN_LINKS: PageLink[] = [
  { name: "Economic", href: "/policy-research/economic" },
  { name: "Social", href: "/policy-research/social" },
  { name: "Environmental", href: "/policy-research/environmental" },
];

export const DEFAULT_PAGE_SETTINGS: Record<PublicationSettingsPage, PublicationPageSettings> = {
  blogs: {
    configured: false,
    heroPrimaryHref: "#blog-library",
    heroSecondaryHref: "/contact",
    contactHref: "/contact",
    domainLinks: DEFAULT_DOMAIN_LINKS,
    cards: [],
  },
};

/** A page (/about), a section (#list), a web address (https://…) or mailto:… */
export const LINK_PATTERN = /^(\/(?!\/)[^\s]*|#[\w-]+|https?:\/\/[^\s]+|mailto:[^\s@]+@[^\s@]+)$/;
