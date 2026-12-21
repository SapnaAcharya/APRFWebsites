export const HOME_ABOUT_GLANCE_KEY = "home.about.glance";
export const HOME_ABOUT_GLANCE_MOTIONS = ["draw", "flow", "still"] as const;
export type HomeAboutGlanceMotion = (typeof HOME_ABOUT_GLANCE_MOTIONS)[number];
export const HOME_ABOUT_GLANCE_PALETTES = ["domain", "green", "blue", "gold"] as const;
export type HomeAboutGlancePalette = (typeof HOME_ABOUT_GLANCE_PALETTES)[number];
export type HomeAboutGlanceSettings = {
  configured: boolean; challenges: string[]; empowers: string[]; motion: HomeAboutGlanceMotion; palette: HomeAboutGlancePalette;
  showConnections: boolean; showHub: boolean; showPeopleIcons: boolean;
};
export const DEFAULT_HOME_ABOUT_GLANCE: HomeAboutGlanceSettings = {
  configured: false,
  challenges: ["Economic", "Social", "Environmental"],
  empowers: ["Decision-makers", "Community leaders", "Institutions"],
  motion: "flow", palette: "domain", showConnections: true, showHub: true, showPeopleIcons: true,
};
export const HOME_ABOUT_GLANCE_MOTION_LABELS: Record<HomeAboutGlanceMotion, string> = {
  draw: "Draw the diagram once",
  flow: "Draw the diagram and keep evidence flowing",
  still: "Show a still diagram",
};
export const HOME_ABOUT_GLANCE_PALETTE_LABELS: Record<HomeAboutGlancePalette, string> = {
  domain: "Keep domain colors",
  green: "APRF green",
  blue: "Research blue",
  gold: "Warm gold",
};
