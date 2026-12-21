/*
 * The homepage sections an admin can show, hide and reorder (Admin →
 * Homepage → Show, hide and order sections). The top of the page (hero) is
 * always first and always shown. "How APRF works" sits inside the About
 * block, so it moves with it but can be hidden on its own.
 *
 * Stored as SiteContent:
 *   "layout.home.hidden" – JSON list of hidden section ids
 *   "layout.home.order"  – JSON list of the movable blocks, in page order
 * No row, or an empty list, means every section is shown in the original order.
 */

export const HOME_HIDDEN_KEY = "layout.home.hidden";
export const HOME_ORDER_KEY = "layout.home.order";

export const HOME_SECTIONS = [
  { id: "about", name: "About APRF", detail: "Heading, photo, About text and the challenges graphic" },
  { id: "howWeWork", name: "How APRF works", detail: "The steps under the About text" },
  { id: "foundation", name: "Core pillars tree", detail: "The growing tree with APRF's core pillars" },
  { id: "research", name: "Research domains", detail: "The three research domain cards" },
  { id: "visionMission", name: "Vision & mission", detail: "The climb with the mission and vision" },
  { id: "collaborate", name: "Collaborate", detail: "Ways to work with APRF and the contact button" },
] as const;

export type HomeSectionId = (typeof HOME_SECTIONS)[number]["id"];

/** The blocks that can be moved, in the original order ("about" carries "How APRF works"). */
export const HOME_BLOCKS = ["about", "foundation", "research", "visionMission", "collaborate"] as const;
export type HomeBlockId = (typeof HOME_BLOCKS)[number];

const IDS = new Set<string>(HOME_SECTIONS.map((s) => s.id));
export const isHomeSectionId = (v: unknown): v is HomeSectionId => typeof v === "string" && IDS.has(v);
const BLOCKS = new Set<string>(HOME_BLOCKS);
export const isHomeBlockId = (v: unknown): v is HomeBlockId => typeof v === "string" && BLOCKS.has(v);

const parseJsonList = (value: string | null | undefined): unknown[] => {
  try {
    const list: unknown = JSON.parse(value ?? "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
};

/** The hidden section ids stored in `value` (unknown or broken values are ignored). */
export function parseHiddenSections(value: string | null | undefined): Set<HomeSectionId> {
  return new Set(parseJsonList(value).filter(isHomeSectionId));
}

/**
 * The blocks in their saved order. Unknown ids are dropped and blocks missing
 * from the saved list (e.g. added later) keep their original place.
 */
export function parseBlockOrder(value: string | null | undefined): HomeBlockId[] {
  const saved = [...new Set(parseJsonList(value).filter(isHomeBlockId))];
  const out: HomeBlockId[] = [...saved];
  HOME_BLOCKS.forEach((block, i) => {
    if (out.includes(block)) return;
    // put it after the block that comes before it originally
    const before = HOME_BLOCKS.slice(0, i).reverse().find((b) => out.includes(b));
    out.splice(before ? out.indexOf(before) + 1 : 0, 0, block);
  });
  return out;
}
