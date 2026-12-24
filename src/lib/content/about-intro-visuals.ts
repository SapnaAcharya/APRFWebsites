export const ABOUT_INTRO_VISUALS_KEY = "about.intro.visuals";
export const ABOUT_INTRO_ICONS = ["evidence", "innovation", "sustainability", "research", "consulting", "dialogue", "decisionMaker", "community", "institution"] as const;
export type AboutIntroIcon = (typeof ABOUT_INTRO_ICONS)[number];
export type AboutIntroItem = { text: string; icon: AboutIntroIcon; mediaId: number | null; image: string | null };
export type AboutIntroZone = { id: string; label: string; items: AboutIntroItem[] };
export type AboutIntroVisualSettings = {
  configured: boolean; zones: AboutIntroZone[]; motion: "draw" | "flow" | "still"; palette: "domain" | "green" | "blue" | "gold";
  showBridge: boolean; showNepalMap: boolean; mapCaption: string;
};
export const DEFAULT_ABOUT_INTRO_VISUALS: AboutIntroVisualSettings = {
  configured: false, motion: "draw", palette: "domain", showBridge: true, showNepalMap: false, mapCaption: "Rooted in Nepal, working beyond",
  zones: [
    { id: "drives", label: "What drives us", items: [
      { text: "Evidence", icon: "evidence", mediaId: null, image: null },
      { text: "Innovation", icon: "innovation", mediaId: null, image: null },
      { text: "Sustainability", icon: "sustainability", mediaId: null, image: null },
    ] },
    { id: "work", label: "How we work", items: [
      { text: "Applied research", icon: "research", mediaId: null, image: null },
      { text: "Expert consulting", icon: "consulting", mediaId: null, image: null },
      { text: "Policy dialogues", icon: "dialogue", mediaId: null, image: null },
    ] },
    { id: "empower", label: "Who we empower", items: [
      { text: "Decision-makers", icon: "decisionMaker", mediaId: null, image: null },
      { text: "Community leaders", icon: "community", mediaId: null, image: null },
      { text: "Institutions", icon: "institution", mediaId: null, image: null },
    ] },
  ],
};
export const ABOUT_INTRO_MOTION_LABELS = {
  draw: "Draw and reveal once",
  flow: "Draw, then keep the evidence flowing",
  still: "Show a still illustration",
} as const;
export const ABOUT_INTRO_PALETTE_LABELS = {
  domain: "Keep the research and policy colors",
  green: "APRF green",
  blue: "Research blue",
  gold: "Warm gold",
} as const;
