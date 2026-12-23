export const ABOUT_OBJECTIVES_VISUALS_KEY = "about.objectives.visuals";
export const OBJECTIVE_SCENE_IDS = ["policy-research", "market-research", "consulting-services", "capacity-development", "policy-discourse", "research-publications", "collaboration-partnerships"] as const;
export type ObjectiveSceneId = (typeof OBJECTIVE_SCENE_IDS)[number];
export type AboutObjectivesVisualSettings = {
  configured: boolean;
  motion: "reveal" | "flow" | "still";
  palette: "brand" | "green" | "blue" | "gold";
  showOrbit: boolean;
  showSpokes: boolean;
  showHub: boolean;
  artwork: Record<string, { scene: ObjectiveSceneId; mediaId: number | null; image: string | null; href: string }>;
};
export const DEFAULT_ABOUT_OBJECTIVES_VISUALS: AboutObjectivesVisualSettings = {
  configured: false, motion: "flow", palette: "brand", showOrbit: true, showSpokes: true, showHub: true, artwork: {},
};
export const DEFAULT_OBJECTIVE_LINKS: Record<string, string> = {
  "policy-research": "/policy-research", "market-research": "/policy-research/economic", "consulting-services": "/contact",
  "capacity-development": "/contact", "policy-discourse": "/about/objectives", "research-publications": "/publications",
  "collaboration-partnerships": "/contact",
};
export const ABOUT_OBJECTIVE_MOTIONS = { reveal: "Reveal once", flow: "Reveal with flowing connections", still: "Still diagram" } as const;
export const ABOUT_OBJECTIVE_PALETTES = { brand: "APRF brand", green: "APRF green", blue: "Research blue", gold: "Warm gold" } as const;
