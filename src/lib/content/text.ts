/*
 * Reading stored text blocks (SiteContent) inside components. Plain helpers
 * with no database access, so both Server and Client Components can use
 * them: a page loads a ContentMap with getSiteContent() and passes it down.
 */

/** Text blocks from SiteContent, keyed by their full key. */
export type ContentMap = Readonly<Record<string, string>>;

/**
 * One text block from a ContentMap. A missing key gives an empty string (and
 * a warning in the log) instead of breaking the page.
 */
export function contentText(content: ContentMap, key: string): string {
  const value = content[key];
  if (value === undefined) {
    console.warn(`[content] Missing SiteContent key "${key}". Run npm run db:seed or add it in the admin.`);
    return "";
  }
  return value;
}

/** A text block that holds a JSON array of strings (e.g. closing statements). */
export function contentList(content: ContentMap, key: string): string[] {
  const raw = contentText(content, key);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    console.warn(`[content] SiteContent key "${key}" is not a JSON list of text.`);
    return [];
  }
}

/** Shorthand: const t = textGetter(content); t("about.hero.label"). */
export function textGetter(content: ContentMap) {
  return (key: string) => contentText(content, key);
}
