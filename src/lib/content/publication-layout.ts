export const PUBLICATION_LAYOUT_KEY = "publications.page-layouts";
export const PUBLICATION_LAYOUTS = {
  overview: ["hero", "intro", "map", "categories"],
  "aprf-bulletin": ["hero", "intro", "latest", "archive", "highlights"],
  "opinions-and-views": ["hero", "intro", "featured", "domains", "library"],
  perspectives: ["hero", "intro", "domains", "structure", "library"],
  "policy-briefs": ["hero", "intro", "library"],
  "policy-recommendations": ["hero", "intro", "domains", "framework", "library"],
  "research-articles": ["hero", "intro", "library"],
  "research-journals": ["hero", "intro", "library"],
  "research-reports": ["hero", "intro", "library"],
  "review-papers": ["hero", "intro", "domains", "process", "library"],
  "study-reports-and-blogs": ["hero", "intro", "formats", "domains", "library"],
} as const;
export type PublicationPageId = keyof typeof PUBLICATION_LAYOUTS;
export type PublicationLayout = { pages: Record<PublicationPageId, { order: string[]; hidden: string[]; motion: "standard" | "reveal" | "still" }> };
export const DEFAULT_PUBLICATION_LAYOUT: PublicationLayout = { pages: Object.fromEntries(Object.entries(PUBLICATION_LAYOUTS).map(([page, sections]) => [page, { order: [...sections], hidden: [], motion: "standard" }])) as unknown as PublicationLayout["pages"] };
export const PUBLICATION_SECTION_LABELS: Record<string, string> = { hero: "Banner", intro: "Introduction", map: "Library map", categories: "Publication categories", latest: "Latest bulletin", archive: "Bulletin archive", highlights: "Highlights", featured: "Featured perspectives", domains: "Research domains", structure: "Perspective paper structure", library: "Publication library", framework: "Recommendation framework", process: "Review process", formats: "Publication formats" };
