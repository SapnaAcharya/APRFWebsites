export const HOME_RESEARCH_VISUALS_KEY = "home.research.visuals";
export const HOME_RESEARCH_DOMAIN_SLUGS = ["economic", "social", "environmental"] as const;
export type HomeResearchDomainSlug = (typeof HOME_RESEARCH_DOMAIN_SLUGS)[number];
export const HOME_RESEARCH_CARD_MOTIONS = ["rise", "fade", "still"] as const;
export type HomeResearchCardMotion = (typeof HOME_RESEARCH_CARD_MOTIONS)[number];
export const HOME_RESEARCH_DIAGRAM_MOTIONS = ["draw", "fade", "still"] as const;
export type HomeResearchDiagramMotion = (typeof HOME_RESEARCH_DIAGRAM_MOTIONS)[number];
export const HOME_RESEARCH_PALETTES = ["domain", "green", "blue", "gold"] as const;
export type HomeResearchPalette = (typeof HOME_RESEARCH_PALETTES)[number];

export type HomeResearchVisualSettings = {
  order: HomeResearchDomainSlug[];
  cardMotion: HomeResearchCardMotion;
  showCardIcons: boolean;
  diagramVisible: boolean;
  diagramMotion: HomeResearchDiagramMotion;
  diagramPalette: HomeResearchPalette;
  showConnectors: boolean;
  showParticles: boolean;
  showHub: boolean;
  artwork: Record<HomeResearchDomainSlug, { mediaId: number | null; image: string | null }>;
};

export const DEFAULT_HOME_RESEARCH_VISUALS: HomeResearchVisualSettings = {
  order: [...HOME_RESEARCH_DOMAIN_SLUGS],
  cardMotion: "rise",
  showCardIcons: true,
  diagramVisible: true,
  diagramMotion: "draw",
  diagramPalette: "domain",
  showConnectors: true,
  showParticles: true,
  showHub: true,
  artwork: {
    economic: { mediaId: null, image: null },
    social: { mediaId: null, image: null },
    environmental: { mediaId: null, image: null },
  },
};

export const HOME_RESEARCH_CARD_MOTION_LABELS: Record<HomeResearchCardMotion, string> = {
  rise: "Rise into view",
  fade: "Fade into view",
  still: "No entrance animation",
};
export const HOME_RESEARCH_DIAGRAM_MOTION_LABELS: Record<HomeResearchDiagramMotion, string> = {
  draw: "Draw lines and icons",
  fade: "Fade into view",
  still: "No animation",
};
export const HOME_RESEARCH_PALETTE_LABELS: Record<HomeResearchPalette, string> = {
  domain: "Keep each domain color",
  green: "APRF green",
  blue: "Research blue",
  gold: "Warm gold",
};
