import "server-only";

import type { Prisma } from "@prisma/client";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";

/*
 * What the admin can edit, and how it is read and saved. Admin reads are
 * never cached: editors always see the current database values.
 */

// ---------------------------------------------------------------------------
// Text blocks (SiteContent): homepage "home.*", site details "site.*",
// About pages "about.*"
// ---------------------------------------------------------------------------

export const HOME_PREFIX = "home.";

type SectionDef = { id: string; title: string; parts: string[]; help?: string };

/** Section headings for the homepage editor, by the key's second part. */
const HOME_SECTIONS: SectionDef[] = [
  { id: "hero", title: "Hero (top of the page)", parts: ["hero"] },
  { id: "about", title: "About preview", parts: ["about"] },
  { id: "how-we-work", title: "How APRF works", parts: ["howWeWork"] },
  { id: "foundation", title: "Pillars section", parts: ["foundation"] },
  { id: "research", title: "Research domains section", parts: ["research"] },
  { id: "vision-mission", title: "Vision and mission", parts: ["visionMission", "vision", "mission"] },
  { id: "collaborate", title: "Collaboration (end of the page)", parts: ["collaborate"] },
];

const SITE_SECTIONS: SectionDef[] = [
  {
    id: "site-contact",
    title: "Contact details",
    parts: ["contact"],
    help: "Shown in the top bar, the footer and on the Contact page.",
  },
  {
    id: "site-brand",
    title: "Organisation wording",
    parts: ["brand"],
    help: "The tagline is shown in the top bar and the footer; the rest in the footer.",
  },
];

const ABOUT_SECTIONS: SectionDef[] = [
  { id: "text-hero", title: "About page: banner", parts: ["hero"] },
  { id: "text-intro", title: "About page: who we are", parts: ["intro"] },
  {
    id: "text-mission-road",
    title: "About page: mission and vision",
    parts: ["missionRoad"],
    help: "The mission and vision statements themselves are edited under Homepage → Vision and mission.",
  },
  { id: "text-pillars", title: "About page: pillars heading", parts: ["pillars"] },
  { id: "text-values", title: "About page: values heading", parts: ["values"] },
  { id: "text-objectives", title: "About page: objectives heading", parts: ["objectives"] },
  { id: "text-people", title: "About page: our people", parts: ["people"] },
  { id: "text-finale", title: "About page: closing", parts: ["finale"] },
  {
    id: "text-vision-page",
    title: "Vision page (/about/vision)",
    parts: ["visionPage"],
    help: "The vision statement itself is edited under Homepage → Vision and mission.",
  },
  {
    id: "text-mission-page",
    title: "Mission page (/about/mission)",
    parts: ["missionPage"],
    help: "The mission statement itself is edited under Homepage → Vision and mission. The three commitments also label the road on the About page.",
  },
  { id: "text-pillars-page", title: "Core pillars page (/about/core-pillars)", parts: ["pillarsPage"] },
  { id: "text-values-page", title: "Values page (/about/values)", parts: ["valuesPage"] },
  { id: "text-objectives-page", title: "Objectives page (/about/objectives)", parts: ["objectivesPage"] },
];

/** The groups of text blocks the admin edits, one per editor screen. */
export const TEXT_GROUPS = {
  home: { prefix: HOME_PREFIX, sections: HOME_SECTIONS, otherTitle: "Other homepage text" },
  site: { prefix: "site.", sections: SITE_SECTIONS, otherTitle: "Other site details" },
  about: { prefix: "about.", sections: ABOUT_SECTIONS, otherTitle: "Other About text" },
} as const;

export type TextGroup = keyof typeof TEXT_GROUPS;

/** Keys the save action accepts: only these groups' prefixes. */
export const isEditableTextKey = (key: string) =>
  Object.values(TEXT_GROUPS).some((g) => key.startsWith(g.prefix));

/** Extra checks for some keys (on top of "not empty" and the length limit). */
export const TEXT_FORMATS: Record<string, "email" | "phone" | "website"> = {
  "site.contact.email": "email",
  "site.contact.phone": "phone",
  "site.contact.website": "website",
};

/** Keys that must stay on one line (shown in small places). */
export const isSingleLineKey = (key: string) => key.startsWith("site.");

/** Help shown under particular fields. */
const FIELD_HELP: Record<string, string> = {
  "home.vision": "APRF's official vision. Also shown on the About page and /about/vision.",
  "home.mission": "APRF's official mission. Also shown on the About page and /about/mission.",
  "site.contact.phone": "Written as visitors should see it. The call link uses its digits.",
  "site.contact.email": "Also used for the email link.",
  "site.contact.website": "For example www.aprfnepal.org (https:// is added for the link).",
  "about.intro.fullText": "Leave an empty line between paragraphs.",
};

export type TextField = {
  key: string;
  label: string;
  value: string;
  kind: "text" | "textarea" | "lines";
  help?: string;
};

export type TextSection = { id: string; title: string; help?: string; fields: TextField[] };

/** A stored value that is a JSON list of strings, or null. */
export function parseList(value: string | null): string[] | null {
  if (!value) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) && parsed.every((x) => typeof x === "string") ? parsed : null;
  } catch {
    return null;
  }
}

/** A group's text blocks arranged into its sections, in page order. */
export async function getTextSections(group: TextGroup): Promise<TextSection[]> {
  const def = TEXT_GROUPS[group];
  const rows = await prisma.siteContent.findMany({
    where: { key: { startsWith: def.prefix } },
    orderBy: { id: "asc" },
  });

  const toField = (row: (typeof rows)[number]): TextField => {
    const list = parseList(row.content);
    const long = row.content.length > 90 || row.content.includes("\n");
    return {
      key: row.key,
      label: row.title ?? row.key,
      value: list ? list.join("\n") : row.content,
      kind: list ? "lines" : long && !isSingleLineKey(row.key) ? "textarea" : "text",
      help: FIELD_HELP[row.key],
    };
  };

  const sections: TextSection[] = def.sections.map((s) => ({
    id: s.id,
    title: s.title,
    help: s.help,
    fields: rows.filter((r) => s.parts.includes(r.key.split(".")[1])).map(toField),
  }));
  const known = new Set(sections.flatMap((s) => s.fields.map((f) => f.key)));
  const other = rows.filter((r) => !known.has(r.key)).map(toField);
  if (other.length) sections.push({ id: `${group}-other`, title: def.otherTitle, fields: other });
  return sections.filter((s) => s.fields.length > 0);
}

/** Homepage text blocks grouped into sections, in page order. */
export const getHomeTextSections = () => getTextSections("home");

// ---------------------------------------------------------------------------
// Lists: home steps, core pillars, institutional values, key objectives
// ---------------------------------------------------------------------------

export type FieldKind = "text" | "textarea" | "lines";

export type FieldDef = {
  name: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  /** Most characters (text) or most lines (lines). */
  max: number;
  help?: string;
};

export type CollectionKey = "steps" | "pillars" | "values" | "objectives";

export type CollectionDef = {
  key: CollectionKey;
  title: string;
  itemLabel: string;
  description: string;
  entity: string;
  tag: string;
  fields: FieldDef[];
};

export const COLLECTIONS: Record<CollectionKey, CollectionDef> = {
  steps: {
    key: "steps",
    title: "How APRF works: steps",
    itemLabel: "Step",
    description: "The steps shown in order on the homepage.",
    entity: "HomeStep",
    tag: CACHE_TAGS.homeSteps,
    fields: [{ name: "title", label: "Step", kind: "text", required: true, max: 120 }],
  },
  pillars: {
    key: "pillars",
    title: "Core pillars",
    itemLabel: "Pillar",
    description: "Shown on the homepage tree, the About page and /about/core-pillars.",
    entity: "CorePillar",
    tag: CACHE_TAGS.corePillars,
    fields: [
      { name: "title", label: "Name", kind: "text", required: true, max: 80 },
      { name: "subtitle", label: "Subtitle", kind: "text", max: 200 },
      { name: "homeTagline", label: "Homepage tree label", kind: "text", max: 60, help: 'The part of the homepage tree, e.g. "The roots".' },
      { name: "description", label: "Short description", kind: "textarea", required: true, max: 1000 },
      { name: "detail", label: "Full description", kind: "textarea", max: 3000, help: "Shown in the pillar's pop-up on /about/core-pillars." },
      { name: "focusPoints", label: "Our focus (one per line)", kind: "lines", max: 10 },
    ],
  },
  values: {
    key: "values",
    title: "Institutional values",
    itemLabel: "Value",
    description: "Shown on the About page and /about/values.",
    entity: "InstitutionalValue",
    tag: CACHE_TAGS.institutionalValues,
    fields: [
      { name: "title", label: "Name", kind: "text", required: true, max: 80 },
      { name: "subtitle", label: "Subtitle", kind: "text", max: 200 },
      { name: "description", label: "Description", kind: "textarea", required: true, max: 2000 },
      { name: "commitments", label: "Our commitments (one per line, optional)", kind: "lines", max: 10 },
    ],
  },
  objectives: {
    key: "objectives",
    title: "Key objectives",
    itemLabel: "Objective",
    description: "Shown on the About page and /about/objectives.",
    entity: "Objective",
    tag: CACHE_TAGS.objectives,
    fields: [
      { name: "title", label: "Name", kind: "text", required: true, max: 120 },
      { name: "description", label: "Short line", kind: "text", required: true, max: 200 },
      { name: "detail", label: "Full description", kind: "textarea", max: 3000 },
    ],
  },
};

export function isCollectionKey(value: unknown): value is CollectionKey {
  return typeof value === "string" && Object.hasOwn(COLLECTIONS, value);
}

/** One list item as the editor sees it: field values as editable text. */
export type CollectionItem = {
  id: number;
  key: string;
  isActive: boolean;
  values: Record<string, string>;
};

type Row = { id: number; key: string; isActive: boolean; sortOrder: number } & Record<string, unknown>;

async function findRows(c: CollectionKey): Promise<Row[]> {
  const orderBy = [{ sortOrder: "asc" as const }, { id: "asc" as const }];
  switch (c) {
    case "steps":
      return prisma.homeStep.findMany({ orderBy });
    case "pillars":
      return prisma.corePillar.findMany({ orderBy });
    case "values":
      return prisma.institutionalValue.findMany({ orderBy });
    case "objectives":
      return prisma.objective.findMany({ orderBy });
  }
}

export async function findRow(c: CollectionKey, id: number): Promise<Row | null> {
  switch (c) {
    case "steps":
      return prisma.homeStep.findUnique({ where: { id } });
    case "pillars":
      return prisma.corePillar.findUnique({ where: { id } });
    case "values":
      return prisma.institutionalValue.findUnique({ where: { id } });
    case "objectives":
      return prisma.objective.findUnique({ where: { id } });
  }
}

export type RowUpdate = Record<string, string | boolean | number | null>;

export async function updateRow(c: CollectionKey, id: number, data: RowUpdate): Promise<void> {
  switch (c) {
    case "steps":
      await prisma.homeStep.update({ where: { id }, data: data as Prisma.HomeStepUpdateInput });
      return;
    case "pillars":
      await prisma.corePillar.update({ where: { id }, data: data as Prisma.CorePillarUpdateInput });
      return;
    case "values":
      await prisma.institutionalValue.update({ where: { id }, data: data as Prisma.InstitutionalValueUpdateInput });
      return;
    case "objectives":
      await prisma.objective.update({ where: { id }, data: data as Prisma.ObjectiveUpdateInput });
      return;
  }
}

/** Creates a collection row at the end of its ordered list. */
export async function createRow(c: CollectionKey, data: RowUpdate): Promise<{ id: number; key: string }> {
  const sortOrder = (await findRows(c)).length + 1;
  switch (c) {
    case "steps": {
      const row = await prisma.homeStep.create({ data: { key: String(data.key), title: String(data.title), sortOrder, isActive: true } });
      return { id: row.id, key: row.key };
    }
    case "pillars": {
      const row = await prisma.corePillar.create({
        data: {
          key: String(data.key), title: String(data.title), subtitle: data.subtitle as string | null,
          homeTagline: data.homeTagline as string | null, description: String(data.description),
          detail: data.detail as string | null, focusPoints: data.focusPoints as string | null,
          sortOrder, isActive: true,
        },
      });
      return { id: row.id, key: row.key };
    }
    case "values": {
      const row = await prisma.institutionalValue.create({
        data: {
          key: String(data.key), title: String(data.title), subtitle: data.subtitle as string | null,
          description: String(data.description), commitments: data.commitments as string | null,
          sortOrder, isActive: true,
        },
      });
      return { id: row.id, key: row.key };
    }
    case "objectives": {
      const row = await prisma.objective.create({
        data: {
          key: String(data.key), title: String(data.title), description: String(data.description),
          detail: data.detail as string | null, sortOrder, isActive: true,
        },
      });
      return { id: row.id, key: row.key };
    }
  }
}

/** Deletes a collection row and compacts the visible ordering. */
export async function deleteRow(c: CollectionKey, id: number): Promise<Row | null> {
  const row = await findRow(c, id);
  if (!row) return null;
  switch (c) {
    case "steps": await prisma.homeStep.delete({ where: { id } }); break;
    case "pillars": await prisma.corePillar.delete({ where: { id } }); break;
    case "values": await prisma.institutionalValue.delete({ where: { id } }); break;
    case "objectives": await prisma.objective.delete({ where: { id } }); break;
  }
  const remaining = await findRows(c);
  for (const [index, item] of remaining.entries()) {
    if (item.sortOrder !== index + 1) await updateRow(c, item.id, { sortOrder: index + 1 });
  }
  return row;
}

/** Stored value → text for the editor (lists become one item per line). */
export function toEditable(field: FieldDef, stored: unknown): string {
  if (stored === null || stored === undefined) return "";
  const text = String(stored);
  return field.kind === "lines" ? (parseList(text) ?? []).join("\n") : text;
}

export async function getCollectionItems(c: CollectionKey): Promise<CollectionItem[]> {
  const def = COLLECTIONS[c];
  const rows = await findRows(c);
  return rows.map((row) => ({
    id: row.id,
    key: row.key,
    isActive: row.isActive,
    values: Object.fromEntries(def.fields.map((f) => [f.name, toEditable(f, row[f.name])])),
  }));
}

/** Moves an item one place up or down and renumbers the list 1, 2, 3... */
export async function moveRow(c: CollectionKey, id: number, direction: "up" | "down"): Promise<boolean> {
  const rows = await findRows(c);
  const i = rows.findIndex((r) => r.id === id);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= rows.length) return false;

  [rows[i], rows[j]] = [rows[j], rows[i]];
  // Only rows whose number changes are written (usually two).
  for (const [index, row] of rows.entries()) {
    if (row.sortOrder !== index + 1) await updateRow(c, row.id, { sortOrder: index + 1 });
  }
  return true;
}

/** Site details (contact details and organisation wording) arranged into sections. */
export const getSiteTextSections = () => getTextSections("site");
