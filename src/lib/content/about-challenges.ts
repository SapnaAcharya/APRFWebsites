export const ABOUT_CHALLENGES_KEY = "about.challenges.visuals";
export const ABOUT_CHALLENGE_AREAS = ["economic", "social", "environmental"] as const;
export type AboutChallengeAreaId = (typeof ABOUT_CHALLENGE_AREAS)[number];
export type AboutChallengeSettings = {
  configured: boolean;
  motion: "meet" | "pulse" | "still";
  palette: "domains" | "green" | "blue" | "gold";
  areas: { id: AboutChallengeAreaId; label: string; visible: boolean }[];
  showNepalRing: boolean;
  showBeyondRing: boolean;
  showCore: boolean;
  nepalLabel: string;
  beyondLabel: string;
  coreLabel: string;
};
export const DEFAULT_ABOUT_CHALLENGES: AboutChallengeSettings = {
  configured: false, motion: "meet", palette: "domains", showNepalRing: true, showBeyondRing: true, showCore: true,
  nepalLabel: "Nepal", beyondLabel: "and beyond", coreLabel: "APRF",
  areas: [
    { id: "economic", label: "Economic", visible: true },
    { id: "social", label: "Social", visible: true },
    { id: "environmental", label: "Environmental", visible: true },
  ],
};
export const ABOUT_CHALLENGE_MOTIONS = { meet: "Circles meet once", pulse: "Meet and gently pulse", still: "Still diagram" } as const;
export const ABOUT_CHALLENGE_PALETTES = { domains: "Research domain colors", green: "APRF green", blue: "Research blue", gold: "Warm gold" } as const;
