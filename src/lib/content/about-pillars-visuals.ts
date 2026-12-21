export const ABOUT_PILLARS_VISUALS_KEY = "about.pillars.visuals";
export const ABOUT_PILLAR_ICON_IDS = ["evidence", "innovation", "sustainability"] as const;
export type AboutPillarIconId = (typeof ABOUT_PILLAR_ICON_IDS)[number];
export type AboutPillarsVisualSettings = {
  configured: boolean;
  motion: "cascade" | "rise" | "still";
  palette: "stone" | "green" | "blue" | "gold";
  showRoof: boolean;
  showBase: boolean;
  showSymbols: boolean;
  roofLabel: string;
  icons: Record<string, AboutPillarIconId>;
};
export const DEFAULT_ABOUT_PILLARS_VISUALS: AboutPillarsVisualSettings = {
  configured: false, motion: "cascade", palette: "stone", showRoof: true, showBase: true, showSymbols: true,
  roofLabel: "APRF", icons: {},
};
export const ABOUT_PILLAR_MOTIONS = { cascade: "Columns rise in sequence", rise: "Columns rise together", still: "Still illustration" } as const;
export const ABOUT_PILLAR_PALETTES = { stone: "Stone and APRF green", green: "APRF green", blue: "Research blue", gold: "Warm gold" } as const;
