import type { ContentMap } from "./text";

/*
 * Page wording with defaults in code and edits in the database.
 *
 * Each page area keeps its current wording as a plain object of strings
 * (the default, in src/content/pages/). Anything an admin saves is stored in
 * SiteContent under "<prefix>.<path>" (e.g. "page.events.upcomingHero.label")
 * and replaces that one string. Nothing needs seeding, a page can never go
 * blank, and deleting a saved row restores the default.
 *
 * Only strings are text. Values under the keys in NOT_TEXT (icons, images,
 * links, positions) are code and are never read from the database.
 */

const NOT_TEXT = new Set(["icon", "Icon", "image", "imagePosition", "href", "id", "key", "className"]);

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Returns `defaults` with every string replaced by its saved version, if any. */
export function applyText<T>(defaults: T, saved: ContentMap, prefix: string): T {
  const walk = (value: unknown, path: string): unknown => {
    if (typeof value === "string") return saved[path] ?? value;
    if (Array.isArray(value)) return value.map((v, i) => walk(v, `${path}.${i}`));
    if (isPlainObject(value)) {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(value)) out[k] = NOT_TEXT.has(k) ? v : walk(v, `${path}.${k}`);
      return out;
    }
    return value;
  };
  return walk(defaults, prefix) as T;
}

export type DefaultText = { key: string; path: string[]; value: string };

/** Every editable string in `defaults`, with its full key and default value. */
export function listText(defaults: unknown, prefix: string): DefaultText[] {
  const out: DefaultText[] = [];
  const walk = (value: unknown, path: string[]) => {
    if (typeof value === "string") out.push({ key: [prefix, ...path].join("."), path, value });
    else if (Array.isArray(value)) value.forEach((v, i) => walk(v, [...path, String(i)]));
    else if (isPlainObject(value))
      for (const [k, v] of Object.entries(value)) if (!NOT_TEXT.has(k)) walk(v, [...path, k]);
  };
  walk(defaults, []);
  return out;
}

/** "workflow.stages.2.produces" → "Workflow › Stages 3 › Produces" (for the admin). */
export function labelForPath(path: string[]): string {
  return path
    .map((part) =>
      /^\d+$/.test(part)
        ? `#${Number(part) + 1}`
        : part.replace(/([a-z])([A-Z0-9])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()),
    )
    .join(" › ")
    .replace(/ › #/g, " #");
}
