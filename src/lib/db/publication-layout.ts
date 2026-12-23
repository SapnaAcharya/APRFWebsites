import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { DEFAULT_PUBLICATION_LAYOUT, PUBLICATION_LAYOUTS, PUBLICATION_LAYOUT_KEY, type PublicationLayout, type PublicationPageId } from "@/lib/content/publication-layout";
export async function getPublicationLayout(): Promise<PublicationLayout> {
  "use cache"; cacheLife("max"); cacheTag(CACHE_TAGS.siteContent);
  const row = await prisma.siteContent.findUnique({ where: { key: PUBLICATION_LAYOUT_KEY }, select: { content: true } });
  try {
    const raw = row ? JSON.parse(row.content) as { pages?: Record<string, unknown> } : null;
    if (!raw?.pages) return DEFAULT_PUBLICATION_LAYOUT;
    const pages = { ...DEFAULT_PUBLICATION_LAYOUT.pages };
    for (const page of Object.keys(PUBLICATION_LAYOUTS) as PublicationPageId[]) {
      const config = raw.pages[page] as { order?: unknown; hidden?: unknown; motion?: unknown } | undefined;
      const sectionNames: readonly string[] = PUBLICATION_LAYOUTS[page];
      const order = Array.isArray(config?.order) ? config.order.filter((v): v is string => typeof v === "string" && sectionNames.includes(v)) : [];
      pages[page] = { order: [...new Set([...order, ...sectionNames])], hidden: Array.isArray(config?.hidden) ? config.hidden.filter((v): v is string => typeof v === "string" && sectionNames.includes(v)) : [], motion: config?.motion === "reveal" || config?.motion === "still" ? config.motion : "standard" };
    }
    return { pages };
  } catch { return DEFAULT_PUBLICATION_LAYOUT; }
}
