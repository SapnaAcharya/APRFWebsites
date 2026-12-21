/*
 * The "policies influence" graphic: step 1 of a domain page's research
 * perspective, a few items flowing into one outcome.
 *   Economic: PerspectiveStory.tsx ("Economic policies influence", 4 items)
 *   Social:   SocialPerspective.tsx ("Social policies influence", 3 items;
 *             also the wording of its step 2 "street" and step 3 link)
 *   Environmental: EnvironmentalRoles.tsx ("Environmental policies play a
 *             role in", 3 items; also the wording of its step 2 "valley"
 *             and step 3 link)
 * Managed in Admin → Policy Research → <Domain> Policy graphical content.
 * Stored in SiteContent; a value at its default has no row:
 *
 *   page.research.<domain>.overview.<field>                  wording (see influenceTextFields)
 *   page.research.<domain>.overview.influenceItems.<id>      item titles (Page wording keys)
 *   graphic.research.<domain>.influence.order                "id,id,…" (every id of the domain)
 *   graphic.research.<domain>.influence.hidden               "id,…" items not shown
 *   graphic.research.<domain>.influence.<id>.description     optional line under the title
 *   graphic.research.<domain>.influence.<id>.image           Media id replacing the drawing
 *
 * Only content is stored: the drawings, dotted lines, layout and motion stay
 * in the components. Shared by the pages, the admin form and the server
 * action, so it holds no server-only code.
 */

/** Each domain's items, by stable id, in their original order. */
export const INFLUENCE_ITEMS = {
  economic: ["resources", "industries", "employment", "innovation"],
  social: ["access", "opportunity", "participate"],
  environmental: ["challenges", "resources", "sustainability"],
} as const;

export type InfluenceDomain = keyof typeof INFLUENCE_ITEMS;
export const INFLUENCE_DOMAINS = Object.keys(INFLUENCE_ITEMS) as InfluenceDomain[];
export const isInfluenceDomain = (value: unknown): value is InfluenceDomain =>
  typeof value === "string" && Object.hasOwn(INFLUENCE_ITEMS, value);
export const INFLUENCE_DOMAIN_NAMES: Record<InfluenceDomain, string> = { economic: "Economic", social: "Social", environmental: "Environmental" };

export type InfluenceIdOf<D extends InfluenceDomain> = (typeof INFLUENCE_ITEMS)[D][number];
export type InfluenceId = InfluenceIdOf<InfluenceDomain>;

/** The domain's item ids, in their original order. */
export const influenceIds = (domain: InfluenceDomain): readonly InfluenceId[] => INFLUENCE_ITEMS[domain];

export const isInfluenceId = (domain: InfluenceDomain, value: unknown): value is InfluenceId =>
  typeof value === "string" && (influenceIds(domain) as readonly string[]).includes(value);

type TextField = { field: string; label: string; max: number; multiline: boolean; help?: string; group: "section" | "areas" };

/** Wording fields of every domain's graphic (keys under page.research.<domain>.overview). */
const COMMON_FIELDS = [
  { field: "label", label: "Section label", max: 60, multiline: false, group: "section" },
  { field: "heading", label: "Section heading", max: 160, multiline: false, group: "section", help: "Put *stars* around words to show them in green." },
  { field: "step1", label: "Numbered heading", max: 120, multiline: false, group: "section" },
  { field: "goalLead", label: "Outcome label", max: 40, multiline: false, group: "section" },
  { field: "goal", label: "Outcome title", max: 80, multiline: false, group: "section" },
  { field: "intro", label: "Explanatory paragraph", max: 600, multiline: true, group: "section" },
] as const satisfies readonly TextField[];

/** Social and Environmental: the wording of step 2 (the research areas
    street or valley) and step 3. */
const AREAS_STEP_FIELDS = [
  {
    field: "step2",
    label: "Step 2 heading",
    max: 120,
    multiline: false,
    group: "areas",
    help: "{Count} or {count} becomes the number of research areas.",
  },
  {
    field: "areasText",
    label: "Step 2 paragraph",
    max: 600,
    multiline: true,
    group: "areas",
    help: "{count} becomes the number of areas. Name the areas here if you add or remove one in Research areas.",
  },
  { field: "step3", label: "Step 3 link text", max: 120, multiline: false, group: "areas" },
] as const satisfies readonly TextField[];

export const INFLUENCE_TEXT_FIELDS = COMMON_FIELDS;
export type InfluenceTextField = (typeof COMMON_FIELDS)[number]["field"] | (typeof AREAS_STEP_FIELDS)[number]["field"];

/** The wording fields a domain's form edits and its action saves. */
export function influenceTextFields(domain: InfluenceDomain): readonly (TextField & { field: InfluenceTextField })[] {
  return domain === "economic" ? COMMON_FIELDS : [...COMMON_FIELDS, ...AREAS_STEP_FIELDS];
}

export const MAX_ITEM_TITLE = 80;
export const MAX_ITEM_DESCRIPTION = 200;

export const influenceTextKey = (domain: InfluenceDomain, field: InfluenceTextField) => `page.research.${domain}.overview.${field}`;
export const influenceTitleKey = (domain: InfluenceDomain, id: InfluenceId) => `page.research.${domain}.overview.influenceItems.${id}`;
export const INFLUENCE_PREFIX = (domain: InfluenceDomain) => `graphic.research.${domain}.influence.`;
export const influenceKey = (domain: InfluenceDomain, part: "order" | "hidden" | `${InfluenceId}.description` | `${InfluenceId}.image`) =>
  `${INFLUENCE_PREFIX(domain)}${part}`;

/** One item as the graphic shows it. */
export type InfluenceItem<Id extends InfluenceId = InfluenceId> = {
  id: Id;
  title: string;
  description?: string;
  /** a photo or picture replacing the drawing */
  image?: { src: string; alt: string };
};

/** The stored structure: order, hidden items, descriptions and images. */
export type InfluenceStructure = {
  order: InfluenceId[];
  hidden: InfluenceId[];
  descriptions: Partial<Record<InfluenceId, string>>;
  images: Partial<Record<InfluenceId, { id: number; src: string; alt: string }>>;
};

/** The structure with nothing saved: every item, in its original order. */
export const defaultInfluence = (domain: InfluenceDomain): InfluenceStructure => ({
  order: [...influenceIds(domain)],
  hidden: [],
  descriptions: {},
  images: {},
});

/** "a,b,c" → the domain's valid ids in it, each once. */
export function parseIds(domain: InfluenceDomain, value: string | null | undefined): InfluenceId[] {
  const out: InfluenceId[] = [];
  for (const part of (value ?? "").split(",")) {
    const id = part.trim();
    if (isInfluenceId(domain, id) && !out.includes(id)) out.push(id);
  }
  return out;
}

/** A full order: the stored one if it names every item once, else the default. */
export function fullOrder(domain: InfluenceDomain, ids: InfluenceId[]): InfluenceId[] {
  return ids.length === influenceIds(domain).length ? ids : [...influenceIds(domain)];
}

export const isDefaultOrder = (domain: InfluenceDomain, ids: InfluenceId[]) => ids.join(",") === influenceIds(domain).join(",");

/** The shown items, in order, with their titles from the page wording. */
export function shownItems<D extends InfluenceDomain>(
  structure: InfluenceStructure,
  titles: Record<InfluenceIdOf<D>, string>,
): InfluenceItem<InfluenceIdOf<D>>[] {
  return (structure.order as InfluenceIdOf<D>[])
    .filter((id) => !structure.hidden.includes(id))
    .map((id) => {
      const image = structure.images[id];
      const description = structure.descriptions[id];
      return {
        id,
        title: titles[id],
        ...(description ? { description } : {}),
        ...(image ? { image: { src: image.src, alt: image.alt } } : {}),
      };
    });
}
