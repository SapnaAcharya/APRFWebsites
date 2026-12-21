import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import { DEFAULT_MENUS, MENU_IDS, type MenuId, type MenuLink } from "@/content/navigation";

/**
 * The site's menus: the saved links of each menu (Admin → Menus), visible
 * ones only, in order, with one level of sub-links. A menu with no saved
 * links uses its default from src/content/navigation.ts.
 */
export async function getMenus(): Promise<Record<MenuId, MenuLink[]>> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.navigation);

  const rows = await prisma.navLink.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: { id: true, menu: true, label: true, href: true, parentId: true, isVisible: true },
  });

  const menus = {} as Record<MenuId, MenuLink[]>;
  for (const menu of MENU_IDS) {
    const own = rows.filter((r) => r.menu === menu);
    if (own.length === 0) {
      menus[menu] = DEFAULT_MENUS[menu];
      continue;
    }
    menus[menu] = own
      .filter((r) => r.parentId === null && r.isVisible)
      .map((r) => {
        const children = own
          .filter((c) => c.parentId === r.id && c.isVisible)
          .map((c) => ({ label: c.label, href: c.href }));
        return { label: r.label, href: r.href, ...(children.length ? { children } : {}) };
      });
  }
  return menus;
}
