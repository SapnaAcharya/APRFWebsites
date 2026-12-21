import "server-only";

import { prisma } from "@/app/lib/prisma";
import { DEFAULT_MENUS, MENU_IDS } from "@/content/navigation";
import { PAGE_SEO_DEFAULTS } from "@/content/seo";
import { HOME_BLOCKS, HOME_HIDDEN_KEY, HOME_ORDER_KEY } from "@/lib/content/home-sections";
import { PAGE_TEXT_GROUPS, pageTextDefaults, pageTextLabel, type PageTextGroupId } from "./page-text";

/*
 * Stores all of the website's wording, menus and search details in the
 * database, so every piece is an admin-edited row. The values written in code
 * stay only as a safety net (shown if a row is ever missing).
 *
 * Filling never overwrites: it only adds rows that are missing, so text the
 * admins have already changed is kept.
 */

export type ContentCoverage = {
  text: { stored: number; total: number };
  menus: { stored: number; total: number };
  seo: { stored: number; total: number };
  complete: boolean;
};

const GROUP_IDS = Object.keys(PAGE_TEXT_GROUPS) as PageTextGroupId[];

function allPageText() {
  return GROUP_IDS.flatMap((group) => [...pageTextDefaults(group).values()].map((d) => ({ group, d })));
}

export async function getContentCoverage(): Promise<ContentCoverage> {
  const texts = allPageText();
  const [textRows, menuRows, seoRows] = await Promise.all([
    prisma.siteContent.findMany({ where: { key: { startsWith: "page." } }, select: { key: true } }),
    prisma.navLink.groupBy({ by: ["menu"], _count: { _all: true } }),
    prisma.pageSeo.findMany({ select: { path: true } }),
  ]);
  const storedKeys = new Set(textRows.map((r) => r.key));
  const menusWithRows = new Set(menuRows.map((r) => r.menu));
  const seoPaths = new Set(seoRows.map((r) => r.path));

  const text = { stored: texts.filter(({ d }) => storedKeys.has(d.key)).length, total: texts.length };
  const menus = { stored: MENU_IDS.filter((m) => menusWithRows.has(m)).length, total: MENU_IDS.length };
  const seo = { stored: PAGE_SEO_DEFAULTS.filter((p) => seoPaths.has(p.path)).length, total: PAGE_SEO_DEFAULTS.length };
  return { text, menus, seo, complete: text.stored === text.total && menus.stored === menus.total && seo.stored === seo.total };
}

/** Adds every missing row. Returns how many rows of each kind were added. */
export async function fillMissingContent(): Promise<{ text: number; menuLinks: number; seo: number }> {
  const texts = allPageText();
  const existing = new Set(
    (await prisma.siteContent.findMany({ where: { key: { startsWith: "page." } }, select: { key: true } })).map((r) => r.key),
  );
  const missingText = texts.filter(({ d }) => !existing.has(d.key));

  const menusWithRows = new Set((await prisma.navLink.groupBy({ by: ["menu"] })).map((r) => r.menu));
  const seoPaths = new Set((await prisma.pageSeo.findMany({ select: { path: true } })).map((r) => r.path));
  const missingSeo = PAGE_SEO_DEFAULTS.filter((p) => !seoPaths.has(p.path));
  // the homepage's settings: shown sections and their order
  const layoutDefaults: Record<string, { title: string; content: string }> = {
    [HOME_HIDDEN_KEY]: { title: "Homepage sections hidden", content: "[]" },
    [HOME_ORDER_KEY]: { title: "Homepage section order", content: JSON.stringify(HOME_BLOCKS) },
  };
  const haveLayout = new Set(
    (await prisma.siteContent.findMany({ where: { key: { in: Object.keys(layoutDefaults) } }, select: { key: true } })).map((r) => r.key),
  );
  const missingLayout = Object.entries(layoutDefaults).filter(([key]) => !haveLayout.has(key));

  let menuLinks = 0;
  await prisma.$transaction(async (tx) => {
    for (const { group, d } of missingText) {
      await tx.siteContent.create({ data: { key: d.key, title: pageTextLabel(group, d), content: d.value } });
    }
    for (const menu of MENU_IDS) {
      if (menusWithRows.has(menu)) continue;
      for (const [i, link] of DEFAULT_MENUS[menu].entries()) {
        const parent = await tx.navLink.create({ data: { menu, label: link.label, href: link.href, sortOrder: i + 1 } });
        menuLinks++;
        for (const [j, child] of (link.children ?? []).entries()) {
          await tx.navLink.create({ data: { menu, label: child.label, href: child.href, parentId: parent.id, sortOrder: j + 1 } });
          menuLinks++;
        }
      }
    }
    for (const [key, d] of missingLayout) await tx.siteContent.create({ data: { key, ...d } });
    for (const page of missingSeo) {
      await tx.pageSeo.create({ data: { path: page.path, title: page.title, description: page.description ?? null } });
    }
  });

  return { text: missingText.length, menuLinks, seo: missingSeo.length };
}
