export const PROJECT_PAGE_SETTINGS_KEY = "projects.page-settings";
export const PROJECT_PAGE_SECTIONS = {
  landing: ["hero", "intro", "categories"],
  ongoing: ["hero", "projects", "workflow", "intro"],
  completed: ["hero", "projects", "workflow", "intro"],
} as const;
export type ProjectPageId = keyof typeof PROJECT_PAGE_SECTIONS;
export type ProjectPageSection = (typeof PROJECT_PAGE_SECTIONS)[ProjectPageId][number];
export type ProjectPageSettings = { pages: Record<ProjectPageId, { order: string[]; hidden: string[]; motion: "standard" | "reveal" | "still" }> };
export const DEFAULT_PROJECT_PAGE_SETTINGS: ProjectPageSettings = { pages: { landing: { order: [...PROJECT_PAGE_SECTIONS.landing], hidden: [], motion: "standard" }, ongoing: { order: [...PROJECT_PAGE_SECTIONS.ongoing], hidden: [], motion: "standard" }, completed: { order: [...PROJECT_PAGE_SECTIONS.completed], hidden: [], motion: "standard" } } };
