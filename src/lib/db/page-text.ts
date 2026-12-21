import "server-only";

import { getSiteContent } from "@/lib/db/queries";
import { applyText } from "@/lib/content/page-text";

/**
 * A page area's wording: the defaults from src/content/pages/ with any
 * edits saved in the admin applied on top. Cached with the other
 * SiteContent reads, so pages stay static and refresh when an edit is saved.
 */
export async function getPageText<T>(prefix: string, defaults: T): Promise<T> {
  return applyText(defaults, await getSiteContent(`${prefix}.`), prefix);
}
