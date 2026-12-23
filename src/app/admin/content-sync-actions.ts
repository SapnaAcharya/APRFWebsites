"use server";

import { refresh, updateTag } from "next/cache";
import { requireSuperAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { fillMissingContent } from "@/lib/admin/content-sync";
import type { SaveState } from "./content-actions";

/** Settings: stores every missing piece of website text, menu link and search entry in the database. */
export async function storeAllContent(): Promise<SaveState> {
  const admin = await requireSuperAdmin();
  const added = await fillMissingContent();
  const total = added.text + added.menuLinks + added.seo;
  if (total === 0) return { ok: true, message: "Everything is already stored in the database." };

  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "CREATE",
    entity: "SiteContent",
    entityId: "all",
    details: `Stored website content in the database: ${added.text} texts, ${added.menuLinks} menu links, ${added.seo} search entries`,
    ipAddress,
  });
  updateTag(CACHE_TAGS.siteContent);
  updateTag(CACHE_TAGS.navigation);
  updateTag(CACHE_TAGS.pageSeo);
  refresh();
  return { ok: true, message: `Stored ${added.text} texts, ${added.menuLinks} menu links and ${added.seo} search entries.` };
}
