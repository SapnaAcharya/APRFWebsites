export const PUBLICATION_LAYOUT_KEY = "publications.page-layouts";
export const PUBLICATION_LAYOUTS = {
  overview: ["hero", "intro", "map", "categories"],
  "aprf-bulletin": ["hero", "intro", "archive", "latest", "highlights"],
  "opinions-and-views": ["hero", "intro", "library", "featured", "domains"],
  perspectives: ["hero", "intro", "library", "domains", "structure"],
  blogs: ["hero", "intro", "library"],
  "policy-briefs": ["hero", "intro", "library"],
  "policy-recommendations": ["hero", "intro", "library", "domains", "framework"],
  "research-articles": ["hero", "intro", "library"],
  "research-journals": ["hero", "intro", "library"],
  "research-reports": ["hero", "intro", "library"],
  "review-papers": ["hero", "intro", "library", "domains", "process"],
  "study-reports-and-blogs": ["hero", "intro", "library", "formats", "domains"],
} as const;
/** Same order as Policy Briefs (banner, about, collection, footer): extra sections start hidden and can be shown again in Admin. */
const EXTRAS_HIDDEN_BY_DEFAULT: Record<string, string[]> = { "aprf-bulletin": ["latest", "highlights"], "policy-recommendations": ["domains", "framework"], "opinions-and-views": ["featured", "domains"], perspectives: ["domains", "structure"], "review-papers": ["domains", "process"], "study-reports-and-blogs": ["formats", "domains"] };
export type PublicationPageId = keyof typeof PUBLICATION_LAYOUTS;
export type PublicationLayout = { pages: Record<PublicationPageId, { order: string[]; hidden: string[]; motion: "standard" | "reveal" | "still" }> };
export const DEFAULT_PUBLICATION_LAYOUT: PublicationLayout = { pages: Object.fromEntries(Object.entries(PUBLICATION_LAYOUTS).map(([page, sections]) => [page, { order: [...sections], hidden: EXTRAS_HIDDEN_BY_DEFAULT[page] ?? [], motion: "standard" }])) as unknown as PublicationLayout["pages"] };
export const PUBLICATION_SECTION_LABELS: Record<string, string> = { hero: "Banner", intro: "Introduction", map: "Library map", categories: "Publication categories", latest: "Latest bulletin", archive: "Bulletin archive", highlights: "Highlights", featured: "Featured perspectives", domains: "Research domains", structure: "Perspective paper structure", library: "Publication library", framework: "Recommendation framework", process: "Review process", formats: "Publication formats" };
