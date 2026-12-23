import "server-only";

import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { PAGE_SEO_DEFAULTS } from "@/content/seo";

type SavedSeo = {
  title: string | null;
  description: string | null;
  image: { path: string; width: number | null; height: number | null; alt: string | null } | null;
};

/** Every page's saved search and sharing details (Admin → Search and sharing), by path. */
async function getSavedSeo(): Promise<Record<string, SavedSeo>> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.pageSeo, CACHE_TAGS.media);

  const rows = await prisma.pageSeo.findMany({
    select: {
      path: true,
      title: true,
      description: true,
      image: { select: { path: true, width: true, height: true, altText: true } },
    },
  });
  return Object.fromEntries(
    rows.map((r) => [
      r.path,
      {
        title: r.title,
        description: r.description,
        image: r.image ? { path: r.image.path, width: r.image.width, height: r.image.height, alt: r.image.altText } : null,
      },
    ]),
  );
}

/**
 * A page's metadata: its saved title, description and share image, or the
 * defaults in src/content/seo.ts. `fill` replaces tokens such as {count}
 * in the description.
 */
export async function pageMetadata(path: string, fill: Record<string, string> = {}): Promise<Metadata> {
  const fallback = PAGE_SEO_DEFAULTS.find((p) => p.path === path);
  const saved = (await getSavedSeo())[path];
  const title = saved?.title || fallback?.title;
  let description = saved?.description || fallback?.description;
  for (const [token, value] of Object.entries(fill)) description = description?.replaceAll(`{${token}}`, value);

  const metadata: Metadata = {};
  if (title) metadata.title = path === "/" ? { absolute: title } : title;
  if (description) metadata.description = description;
  if (saved?.image) {
    metadata.openGraph = {
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images: [
        {
          url: saved.image.path,
          ...(saved.image.width ? { width: saved.image.width } : {}),
          ...(saved.image.height ? { height: saved.image.height } : {}),
          ...(saved.image.alt ? { alt: saved.image.alt } : {}),
        },
      ],
    };
  }
  return metadata;
}
