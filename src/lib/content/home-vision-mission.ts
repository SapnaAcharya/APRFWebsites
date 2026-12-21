export const HOME_VISION_MISSION_VISUALS_KEY = "home.visionMission.visuals";
export const HOME_VM_ICONS = ["evidence", "innovation", "research", "growth", "nepal", "globe", "summit"] as const;
export type HomeVmIcon = (typeof HOME_VM_ICONS)[number];
export const HOME_VM_MOTIONS = ["scroll", "still"] as const;
export type HomeVmMotion = (typeof HOME_VM_MOTIONS)[number];
export const HOME_VM_PALETTES = ["green", "blue", "gold"] as const;
export type HomeVmPalette = (typeof HOME_VM_PALETTES)[number];
export type HomeVmArtwork = { icon: HomeVmIcon; mediaId: number | null; image: string | null };
export type HomeVisionMissionVisuals = {
  motion: HomeVmMotion; palette: HomeVmPalette; background: "soft" | "medium" | "none";
  showRidges: boolean; showPeak: boolean; showTrail: boolean; showFlag: boolean; showVisionRings: boolean; showLabels: boolean;
  missionArtwork: HomeVmArtwork[]; visionArtwork: HomeVmArtwork[];
};
export const DEFAULT_HOME_VISION_MISSION_VISUALS: HomeVisionMissionVisuals = {
  motion: "scroll", palette: "green", background: "soft", showRidges: true, showPeak: true, showTrail: true, showFlag: true, showVisionRings: true, showLabels: true,
  missionArtwork: ["evidence", "innovation", "growth", "nepal", "research", "globe"].map((icon) => ({ icon: icon as HomeVmIcon, mediaId: null, image: null })),
  visionArtwork: ["summit", "innovation", "growth", "globe", "research", "nepal"].map((icon) => ({ icon: icon as HomeVmIcon, mediaId: null, image: null })),
};
export const HOME_VM_MOTION_LABELS: Record<HomeVmMotion, string> = { scroll: "Climb as visitors scroll", still: "Show the completed climb" };
export const HOME_VM_PALETTE_LABELS: Record<HomeVmPalette, string> = { green: "APRF green", blue: "Research blue", gold: "Warm gold" };
