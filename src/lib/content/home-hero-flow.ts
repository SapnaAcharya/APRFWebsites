export const HOME_HERO_FLOW_KEY = "home.hero.flow";

export const HOME_HERO_FLOW_STAGES = ["evidence", "policy", "impact"] as const;
export type HomeHeroFlowStageId = (typeof HOME_HERO_FLOW_STAGES)[number];

export const HOME_HERO_FLOW_MOTIONS = ["draw", "fade", "rise", "float", "still"] as const;
export type HomeHeroFlowMotion = (typeof HOME_HERO_FLOW_MOTIONS)[number];

export const HOME_HERO_FLOW_PALETTES = ["green", "blue", "gold"] as const;
export type HomeHeroFlowPalette = (typeof HOME_HERO_FLOW_PALETTES)[number];

export type HomeHeroFlowStage = {
  id: HomeHeroFlowStageId;
  title: string;
  caption: string;
  supportingText: string;
  mediaId: number | null;
  image: string | null;
  order: number;
};

export type HomeHeroFlowSettings = {
  title: string;
  description: string;
  motion: HomeHeroFlowMotion;
  palette: HomeHeroFlowPalette;
  showIcons: boolean;
  showConnectors: boolean;
  showTravelingDot: boolean;
  stages: HomeHeroFlowStage[];
  location: HomeHeroLocationSettings;
};

export type HomeHeroLocationSettings = {
  visible: boolean;
  showMap: boolean;
  showPin: boolean;
  motion: "pulse" | "still";
  palette: HomeHeroFlowPalette;
};

export const DEFAULT_HOME_HERO_FLOW: HomeHeroFlowSettings = {
  title: "From evidence to impact",
  description: "Research: Uncovering Ground Realities, Policy: Shaping Actionable Solutions and Impact: Creating Measurable Change.",
  motion: "draw",
  palette: "green",
  showIcons: true,
  showConnectors: true,
  showTravelingDot: true,
  location: { visible: true, showMap: true, showPin: true, motion: "pulse", palette: "green" },
  stages: [
    { id: "evidence", title: "Research", caption: "Uncovering Ground Realities", supportingText: "", mediaId: null, image: null, order: 0 },
    { id: "policy", title: "Policy", caption: "Shaping Actionable Solutions", supportingText: "", mediaId: null, image: null, order: 1 },
    { id: "impact", title: "Impact", caption: "Creating Measurable Change", supportingText: "", mediaId: null, image: null, order: 2 },
  ],
};

export const HOME_HERO_FLOW_MOTION_LABELS: Record<HomeHeroFlowMotion, string> = {
  draw: "Draw the icons and flow",
  fade: "Fade in",
  rise: "Rise in",
  float: "Gentle float",
  still: "No animation",
};

export const HOME_HERO_FLOW_PALETTE_LABELS: Record<HomeHeroFlowPalette, string> = {
  green: "APRF green",
  blue: "Research blue",
  gold: "Warm gold",
};
