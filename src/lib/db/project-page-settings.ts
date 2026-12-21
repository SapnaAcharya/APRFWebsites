import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { DEFAULT_PROJECT_PAGE_SETTINGS, PROJECT_PAGE_SECTIONS, PROJECT_PAGE_SETTINGS_KEY, type ProjectPageId, type ProjectPageSettings } from "@/lib/content/project-page-settings";
export async function getProjectPageSettings(): Promise<ProjectPageSettings> {
  "use cache";
  cacheLife("max"); cacheTag(CACHE_TAGS.siteContent, CACHE_TAGS.projects);
  const row = await prisma.siteContent.findUnique({ where: { key: PROJECT_PAGE_SETTINGS_KEY }, select: { content: true } });
  try {
    const value = row ? JSON.parse(row.content) as { pages?: Record<string, unknown> } : null;
    if (!value?.pages) return DEFAULT_PROJECT_PAGE_SETTINGS;
    const pages = { ...DEFAULT_PROJECT_PAGE_SETTINGS.pages };
    for (const page of Object.keys(PROJECT_PAGE_SECTIONS) as ProjectPageId[]) {
      const raw = value.pages[page] as { order?: unknown; hidden?: unknown; motion?: unknown } | undefined;
      const sections = PROJECT_PAGE_SECTIONS[page] as readonly string[];
      const order = Array.isArray(raw?.order) ? raw.order.filter((key): key is string => typeof key === "string" && sections.includes(key)) : [];
      pages[page] = { order: [...new Set([...order, ...sections])], hidden: Array.isArray(raw?.hidden) ? raw.hidden.filter((key): key is string => typeof key === "string" && sections.includes(key)) : [], motion: raw?.motion === "reveal" || raw?.motion === "still" ? raw.motion : "standard" };
    }
    return { pages };
  } catch { return DEFAULT_PROJECT_PAGE_SETTINGS; }
}
