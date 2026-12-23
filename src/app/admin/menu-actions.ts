"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { DEFAULT_MENUS, MENU_IDS, type MenuId } from "@/content/navigation";
import type { SaveState } from "./content-actions";

/*
 * Admin → Menus: the header menu and the footer's two link columns
 * (NavLink rows). A menu is first copied from its links written in code
 * ("Edit this menu"); from then on the site reads it from the database.
 * "Use the original menu" deletes the saved links, so the code version is
 * used again. Header links may have one level of sub-links.
 */

const MAX_LABEL = 80;
const MAX_HREF = 300;
const MAX_LINKS = 40;

const isMenuId = (v: unknown): v is MenuId => typeof v === "string" && (MENU_IDS as readonly string[]).includes(v);
const oneLine = (v: FormDataEntryValue | null) => String(v ?? "").replace(/\s+/g, " ").trim();

function readId(formData: FormData, name = "id"): number | null {
  const id = Number(formData.get(name));
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** A page of this site ("/about", "/about#team", "#top") or a full web, email or phone link. */
function checkHref(href: string): string | null {
  if (!href) return "Enter where the link goes, for example /about.";
  if (href.length > MAX_HREF) return `The link is too long (most ${MAX_HREF} characters).`;
  if (/^\/(?!\/)/.test(href) || href.startsWith("#")) return null;
  if (/^(https?:\/\/[^\s]+|mailto:[^\s]+|tel:[+\d][\d\s-]*)$/i.test(href)) return null;
  return "Use a page of this site starting with / (for example /about), or a full link starting with https://.";
}

function checkLabel(label: string): string | null {
  if (!label) return "Enter the link's text.";
  if (label.length > MAX_LABEL) return `The text is too long (most ${MAX_LABEL} characters).`;
  return null;
}

async function audit(adminId: number, action: "CREATE" | "UPDATE" | "DELETE", id: number | string, details: string) {
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId, action, entity: "NavLink", entityId: String(id), details, ipAddress });
}

function afterChange() {
  updateTag(CACHE_TAGS.navigation);
  refresh();
}

/** Copies a menu's links written in code into the database, so they can be edited. */
export async function startMenu(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const menu = formData.get("menu");
  if (!isMenuId(menu)) return;
  if ((await prisma.navLink.count({ where: { menu } })) > 0) return;

  await prisma.$transaction(async (tx) => {
    for (const [i, link] of DEFAULT_MENUS[menu].entries()) {
      const parent = await tx.navLink.create({ data: { menu, label: link.label, href: link.href, sortOrder: i + 1 } });
      for (const [j, child] of (link.children ?? []).entries()) {
        await tx.navLink.create({ data: { menu, label: child.label, href: child.href, parentId: parent.id, sortOrder: j + 1 } });
      }
    }
  });
  await audit(admin.id, "CREATE", menu, `Started editing ${menu} from the original links`);
  afterChange();
}

/** Deletes a menu's saved links: the site shows its links written in code again. */
export async function resetMenu(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const menu = formData.get("menu");
  if (!isMenuId(menu)) return;
  // children first, then the top-level links
  await prisma.navLink.deleteMany({ where: { menu, parentId: { not: null } } });
  await prisma.navLink.deleteMany({ where: { menu } });
  await audit(admin.id, "DELETE", menu, `Restored the original ${menu} links`);
  afterChange();
}

/** Adds a link at the end of a menu, or of a header link's sub-links. */
export async function addMenuLink(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const menu = formData.get("menu");
  if (!isMenuId(menu)) return { error: "Unknown menu." };
  const label = oneLine(formData.get("label"));
  const href = oneLine(formData.get("href"));
  const error = checkLabel(label) ?? checkHref(href);
  if (error) return { error };

  const parentId = readId(formData, "parentId");
  if (parentId !== null) {
    const parent = await prisma.navLink.findUnique({ where: { id: parentId }, select: { menu: true, parentId: true } });
    if (!parent || parent.menu !== menu || parent.parentId !== null) return { error: "That link cannot have sub-links." };
  }
  if ((await prisma.navLink.count({ where: { menu } })) === 0) return { error: "Choose “Edit this menu” first." };
  if ((await prisma.navLink.count({ where: { menu } })) >= MAX_LINKS) return { error: `A menu can have at most ${MAX_LINKS} links.` };

  const last = await prisma.navLink.findFirst({ where: { menu, parentId }, orderBy: { sortOrder: "desc" }, select: { sortOrder: true } });
  const created = await prisma.navLink.create({
    data: { menu, label, href, parentId, sortOrder: (last?.sortOrder ?? 0) + 1 },
  });
  await audit(admin.id, "CREATE", created.id, `Added "${label}" (${href}) to ${menu}`);
  afterChange();
  return { ok: true, message: `“${label}” added.` };
}

/** Saves a link's text and target. */
export async function saveMenuLink(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return { error: "Unknown link." };
  const label = oneLine(formData.get("label"));
  const href = oneLine(formData.get("href"));
  const error = checkLabel(label) ?? checkHref(href);
  if (error) return { error };
  const link = await prisma.navLink.findUnique({ where: { id }, select: { id: true } });
  if (!link) return { error: "This link no longer exists." };

  await prisma.navLink.update({ where: { id }, data: { label, href } });
  await audit(admin.id, "UPDATE", id, `Saved "${label}" (${href})`);
  afterChange();
  return { ok: true, message: "Saved." };
}

export async function setMenuLinkVisible(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return;
  const isVisible = formData.get("show") === "1";
  const link = await prisma.navLink.findUnique({ where: { id }, select: { label: true } });
  if (!link) return;
  await prisma.navLink.update({ where: { id }, data: { isVisible } });
  await audit(admin.id, "UPDATE", id, `${isVisible ? "Showed" : "Hid"} "${link.label}"`);
  afterChange();
}

/** Moves a link one place up or down among its siblings. */
export async function moveMenuLink(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return;
  const link = await prisma.navLink.findUnique({ where: { id }, select: { menu: true, parentId: true, label: true } });
  if (!link) return;
  const step = formData.get("direction") === "up" ? -1 : 1;
  const ids = (
    await prisma.navLink.findMany({
      where: { menu: link.menu, parentId: link.parentId },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: { id: true },
    })
  ).map((l) => l.id);
  const from = ids.indexOf(id);
  const to = from + step;
  if (from < 0 || to < 0 || to >= ids.length) return;
  [ids[from], ids[to]] = [ids[to], ids[from]];
  await prisma.$transaction(ids.map((linkId, i) => prisma.navLink.update({ where: { id: linkId }, data: { sortOrder: i + 1 } })));
  await audit(admin.id, "UPDATE", id, `Moved "${link.label}" ${step < 0 ? "up" : "down"}`);
  afterChange();
}

/** Deletes a link and its sub-links. The last link of a menu cannot be deleted (hide it, or restore the original menu). */
export async function deleteMenuLink(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return;
  const link = await prisma.navLink.findUnique({ where: { id }, select: { menu: true, label: true, parentId: true } });
  if (!link) return;
  if (link.parentId === null && (await prisma.navLink.count({ where: { menu: link.menu, parentId: null } })) <= 1) return;
  await prisma.navLink.delete({ where: { id } });
  await audit(admin.id, "DELETE", id, `Deleted "${link.label}" from ${link.menu}`);
  afterChange();
}
