export const ABOUT_STORY_VISUALS_KEY = "about.story.visuals";
export const FINALE_ACTIONS = [
  { id: "research", href: "/policy-research", visible: true },
  { id: "publications", href: "/publications", visible: true },
  { id: "contact", href: "/contact", visible: true },
] as const;
export type AboutStoryVisualSettings = {
  configured: boolean;
  mission: { motion: "journey" | "still"; palette: "landscape" | "green" | "blue" | "gold"; showSunrise: boolean; showMountains: boolean; showTerraces: boolean; showTrees: boolean; showMilestones: boolean; showWalker: boolean; showFlag: boolean; showStartGate: boolean };
  finale: { motion: "arrival" | "still"; palette: "forest" | "green" | "blue" | "gold"; showStars: boolean; showSun: boolean; showMountains: boolean; showRoad: boolean; actions: { id: "research" | "publications" | "contact"; href: string; visible: boolean }[] };
  people: { motion: "scroll" | "still"; artwork: Record<"board" | "team" | "work", { mediaId: number | null; image: string | null }> };
};
export const DEFAULT_ABOUT_STORY_VISUALS: AboutStoryVisualSettings = {
  configured: false,
  mission: { motion: "journey", palette: "landscape", showSunrise: true, showMountains: true, showTerraces: true, showTrees: true, showMilestones: true, showWalker: true, showFlag: true, showStartGate: true },
  finale: { motion: "arrival", palette: "forest", showStars: true, showSun: true, showMountains: true, showRoad: true, actions: [...FINALE_ACTIONS] },
  people: { motion: "scroll", artwork: { board: { mediaId: null, image: null }, team: { mediaId: null, image: null }, work: { mediaId: null, image: null } } },
};
