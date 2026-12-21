import "server-only";

import { prisma } from "@/app/lib/prisma";
import { MENU_IDS, type MenuId } from "@/content/navigation";

export type AdminMenuLink = {
  id: number;
  label: string;
  href: string;
  isVisible: boolean;
  children: AdminMenuLink[];
};

/**
 * Every menu's saved links for Admin → Menus, hidden ones included, in order.
 * `saved` is false for a menu that still uses its links written in code.
 */
export async function getAdminMenus(): Promise<Record<MenuId, { saved: boolean; links: AdminMenuLink[] }>> {
  const rows = await prisma.navLink.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: { id: true, menu: true, label: true, href: true, parentId: true, isVisible: true },
  });
  const out = {} as Record<MenuId, { saved: boolean; links: AdminMenuLink[] }>;
  for (const menu of MENU_IDS) {
    const own = rows.filter((r) => r.menu === menu);
    const link = (r: (typeof own)[number]): AdminMenuLink => ({
      id: r.id,
      label: r.label,
      href: r.href,
      isVisible: r.isVisible,
      children: own.filter((c) => c.parentId === r.id).map(link),
    });
    out[menu] = { saved: own.length > 0, links: own.filter((r) => r.parentId === null).map(link) };
  }
  return out;
}
