export const ABOUT_VALUES_VISUALS_KEY = "about.values.visuals";
export const VALUE_SCENE_IDS = ["integrity", "excellence", "collaboration", "non-partisanship", "global-perspective"] as const;
export type ValueSceneId = (typeof VALUE_SCENE_IDS)[number];
export type AboutValuesVisualSettings = { configured: boolean; motion: "settle" | "snap" | "still"; palette: "forest" | "green" | "blue" | "gold"; showDial: boolean; showTicks: boolean; showNeedle: boolean; showCenter: boolean; centerLabel: string; artwork: Record<string, { scene: ValueSceneId; mediaId: number | null; image: string | null }> };
export const DEFAULT_ABOUT_VALUES_VISUALS: AboutValuesVisualSettings = { configured: false, motion: "settle", palette: "forest", showDial: true, showTicks: true, showNeedle: true, showCenter: true, centerLabel: "APRF", artwork: {} };
export const ABOUT_VALUE_MOTIONS = { settle: "Needle settles with spring motion", snap: "Needle turns smoothly", still: "Still compass" } as const;
export const ABOUT_VALUE_PALETTES = { forest: "APRF forest", green: "APRF green", blue: "Research blue", gold: "Warm gold" } as const;
