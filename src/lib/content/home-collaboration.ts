export const HOME_COLLABORATION_VISUALS_KEY = "home.collaborate.visuals";
export const HOME_COLLABORATION_ICONS = ["research", "consulting", "dialogue", "policy", "partner"] as const;
export type HomeCollaborationIcon = (typeof HOME_COLLABORATION_ICONS)[number];
export type HomeCollaborationWay = { key: string; icon: HomeCollaborationIcon; mediaId: number | null; image: string | null; label: string; text: string; outcome: string; cta: string; goesTo: string };
export type HomeCollaborationSettings = { configured: boolean; ways: HomeCollaborationWay[]; motion: "story" | "still"; palette: "green" | "blue" | "gold"; autoCycle: boolean; showRidges: boolean; showConnector: boolean; showTraveller: boolean; showRipple: boolean; showOutcome: boolean };
export const DEFAULT_HOME_COLLABORATION_SETTINGS: HomeCollaborationSettings = {
  configured: false, motion: "story", palette: "green", autoCycle: true, showRidges: true, showConnector: true, showTraveller: true, showRipple: true, showOutcome: true,
  ways: [
    { key: "research", icon: "research", mediaId: null, image: null, label: "Commission research", text: "Work with APRF on applied research that brings evidence to your policy question.", outcome: "Evidence", cta: "Discuss a research project", goesTo: "/contact" },
    { key: "consulting", icon: "consulting", mediaId: null, image: null, label: "Policy consulting", text: "Draw on APRF's high-level expert consulting for a policy challenge you face.", outcome: "Expert advice", cta: "Request consulting", goesTo: "/contact" },
    { key: "dialogue", icon: "dialogue", mediaId: null, image: null, label: "Join a dialogue", text: "Take part in APRF's collaborative policy dialogues and share your perspective.", outcome: "Shared ideas", cta: "Join the conversation", goesTo: "/contact" },
    { key: "partner", icon: "partner", mediaId: null, image: null, label: "Partner with us", text: "Build a lasting partnership towards impactful, sustainable policy.", outcome: "Lasting impact", cta: "Become a partner", goesTo: "/contact" },
  ],
};
