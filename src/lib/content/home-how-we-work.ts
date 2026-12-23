export const HOME_HOW_WE_WORK_VISUALS_KEY = "home.howWeWork.visuals";
export const HOME_HOW_WE_WORK_MOTIONS = ["draw", "fade", "still"] as const;
export type HomeHowWeWorkMotion = (typeof HOME_HOW_WE_WORK_MOTIONS)[number];
export const HOME_HOW_WE_WORK_PALETTES = ["green", "blue", "gold"] as const;
export type HomeHowWeWorkPalette = (typeof HOME_HOW_WE_WORK_PALETTES)[number];
export const HOME_HOW_WE_WORK_BACKGROUNDS = ["soft", "medium", "none"] as const;
export type HomeHowWeWorkBackground = (typeof HOME_HOW_WE_WORK_BACKGROUNDS)[number];

export type HomeHowWeWorkVisualSettings = {
  motion: HomeHowWeWorkMotion;
  palette: HomeHowWeWorkPalette;
  background: HomeHowWeWorkBackground;
  showIcons: boolean;
  showNumbers: boolean;
  showConnector: boolean;
  showPulse: boolean;
  highlightFinalStep: boolean;
};

export const DEFAULT_HOME_HOW_WE_WORK_VISUALS: HomeHowWeWorkVisualSettings = {
  motion: "draw",
  palette: "green",
  background: "soft",
  showIcons: true,
  showNumbers: true,
  showConnector: true,
  showPulse: true,
  highlightFinalStep: true,
};

export const HOME_HOW_WE_WORK_MOTION_LABELS: Record<HomeHowWeWorkMotion, string> = {
  draw: "Draw the connector and reveal steps",
  fade: "Fade the steps into view",
  still: "No animation",
};
export const HOME_HOW_WE_WORK_PALETTE_LABELS: Record<HomeHowWeWorkPalette, string> = {
  green: "APRF green",
  blue: "Research blue",
  gold: "Warm gold",
};
