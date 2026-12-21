/*
 * The "Interconnected policy decisions" graphic (step 2 of the Economic
 * Policy page's research perspective, PerspectiveStory.tsx): six forces on a
 * ring around one centre, beside "The bigger picture" text. Managed in
 * Admin → Policy Research → Economic Policy graphical content. Stored in
 * SiteContent; a value at its default has no row:
 *
 *   page.research.economic.overview.<field>              wording: step2Number, step2,
 *                                                        centreLead, centre, eyebrow,
 *                                                        bigHeading, bigText1, bigText2
 *   page.research.economic.overview.forceItems.<id>      node titles (Page wording keys)
 *   graphic.research.economic.forces.order               "id,id,…" (all six ids)
 *   graphic.research.economic.forces.hidden              "id,…" nodes not shown
 *   graphic.research.economic.forces.<id>.description    optional description
 *   graphic.research.economic.forces.<id>.icon           a name from FORCE_ICONS
 *
 * Only content is stored: node positions (evenly spaced on the ring, so six
 * nodes sit exactly where they always have), lines, ring and motion stay in
 * the component. Shared by the page, the admin form and the server action,
 * so it holds no server-only code.
 */

export const FORCE_IDS = ["finance", "industry", "trade", "labour", "technology", "government"] as const;
export type ForceId = (typeof FORCE_IDS)[number];
export const isForceId = (value: unknown): value is ForceId =>
  typeof value === "string" && (FORCE_IDS as readonly string[]).includes(value);

export const FORCE_DOMAINS = ["economic"] as const;
export type ForceDomain = (typeof FORCE_DOMAINS)[number];
export const isForceDomain = (value: unknown): value is ForceDomain =>
  typeof value === "string" && (FORCE_DOMAINS as readonly string[]).includes(value);

/** The approved icons (lucide names, drawn by the component). The first six are today's. */
export const FORCE_ICONS = {
  landmark: "Landmark (public finance)",
  factory: "Factory",
  ship: "Ship (trade)",
  users: "People",
  cpu: "Chip (technology)",
  network: "Network",
  banknote: "Banknote",
  coins: "Coins",
  building: "Building",
  briefcase: "Briefcase",
  globe: "Globe",
  "trending-up": "Rising chart",
  scale: "Scales",
  handshake: "Handshake",
  lightbulb: "Light bulb",
  zap: "Energy",
} as const;
export type ForceIcon = keyof typeof FORCE_ICONS;
export const FORCE_ICON_NAMES = Object.keys(FORCE_ICONS) as ForceIcon[];
export const isForceIcon = (value: unknown): value is ForceIcon =>
  typeof value === "string" && Object.hasOwn(FORCE_ICONS, value);

/** Each node's icon today (also the default). */
export const DEFAULT_ICONS: Record<ForceId, ForceIcon> = {
  finance: "landmark",
  industry: "factory",
  trade: "ship",
  labour: "users",
  technology: "cpu",
  government: "network",
};

/** Fewest nodes shown: the ring needs at least three to read as a ring. */
export const MIN_SHOWN_FORCES = 3;

/** The section's wording fields (keys under page.research.<domain>.overview). */
export const FORCE_TEXT_FIELDS = [
  { field: "step2Number", label: "Section number", max: 3, multiline: false, group: "section" },
  { field: "step2", label: "Section heading", max: 120, multiline: false, group: "section" },
  { field: "centreLead", label: "Central label", max: 40, multiline: false, group: "centre" },
  { field: "centre", label: "Central title", max: 80, multiline: false, group: "centre" },
  { field: "eyebrow", label: "Eyebrow", max: 60, multiline: false, group: "text" },
  { field: "bigHeading", label: "Heading", max: 200, multiline: false, group: "text" },
  {
    field: "bigText1",
    label: "Main description",
    max: 800,
    multiline: true,
    group: "text",
    help: "As visitors read it, each node lights up when the paragraph reaches its title, so keep the node titles in this text.",
  },
  { field: "bigText2", label: "Supporting description", max: 800, multiline: true, group: "text" },
] as const;
export type ForceTextField = (typeof FORCE_TEXT_FIELDS)[number]["field"];

export const MAX_FORCE_TITLE = 80;
export const MAX_FORCE_DESCRIPTION = 200;

export const forceTextKey = (domain: ForceDomain, field: ForceTextField) => `page.research.${domain}.overview.${field}`;
export const forceTitleKey = (domain: ForceDomain, id: ForceId) => `page.research.${domain}.overview.forceItems.${id}`;
export const FORCES_PREFIX = (domain: ForceDomain) => `graphic.research.${domain}.forces.`;
export const forceKey = (domain: ForceDomain, part: "order" | "hidden" | `${ForceId}.description` | `${ForceId}.icon`) =>
  `${FORCES_PREFIX(domain)}${part}`;

/** One node as the graphic shows it. */
export type ForceItem = { id: ForceId; title: string; icon: ForceIcon; description?: string };

/** The stored structure: order, hidden nodes, descriptions and icons. */
export type ForceStructure = {
  order: ForceId[];
  hidden: ForceId[];
  descriptions: Partial<Record<ForceId, string>>;
  icons: Partial<Record<ForceId, ForceIcon>>;
};

export const DEFAULT_FORCE_STRUCTURE: ForceStructure = { order: [...FORCE_IDS], hidden: [], descriptions: {}, icons: {} };

/** "a,b,c" → the valid ids in it, each once. */
export function parseForceIds(value: string | null | undefined): ForceId[] {
  const out: ForceId[] = [];
  for (const part of (value ?? "").split(",")) {
    const id = part.trim();
    if (isForceId(id) && !out.includes(id)) out.push(id);
  }
  return out;
}

export const isDefaultForceOrder = (ids: ForceId[]) => ids.join(",") === FORCE_IDS.join(",");

/** The shown nodes, in order, with their titles from the page wording. */
export function shownForces(structure: ForceStructure, titles: Record<ForceId, string>): ForceItem[] {
  return structure.order
    .filter((id) => !structure.hidden.includes(id))
    .map((id) => {
      const description = structure.descriptions[id];
      return { id, title: titles[id], icon: structure.icons[id] ?? DEFAULT_ICONS[id], ...(description ? { description } : {}) };
    });
}
