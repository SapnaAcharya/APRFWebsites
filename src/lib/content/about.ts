/*
 * Shapes of the About content (core pillars, institutional values, key
 * objectives) as the page components use them. They are loaded from the
 * database by src/lib/db/queries.ts.
 *
 * - id:     the row's key, e.g. "evidence". It picks the item's icon, colour
 *           classes and links in code, so keep keys stable.
 * - number: display order as "01", "02", ... (worked out from sortOrder).
 */

export type AboutPillar = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  focus: string[];
  color: string;
};

export type AboutValue = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  /** Present only when the value has commitments listed. */
  commitments?: string[];
  color: string;
};

export type AboutObjective = {
  id: string;
  number: string;
  title: string;
  /** Short line shown in lists. */
  description: string;
  /** Full description. */
  detail: string;
  color: string;
};

/** 1 → "01" */
export function displayNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}
