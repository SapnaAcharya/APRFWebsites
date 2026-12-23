"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  HOME_BLOCKS,
  HOME_HIDDEN_KEY,
  HOME_ORDER_KEY,
  HOME_SECTIONS,
  isHomeBlockId,
} from "@/lib/content/home-sections";
import type { SaveState } from "./content-actions";

/** Admin → Homepage → Show, hide and order sections. */
export async function saveHomeSections(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const shown = new Set(formData.getAll("show").map(String));
  const hidden = HOME_SECTIONS.filter((s) => !shown.has(s.id)).map((s) => s.id);
  if (hidden.length === HOME_SECTIONS.length) return { error: "Keep at least one section on the homepage." };

  // the order of the movable blocks, as listed in the form; each exactly once
  const order = [...new Set(formData.getAll("order").map(String).filter(isHomeBlockId))];
  if (order.length !== HOME_BLOCKS.length) return { error: "The order of the sections could not be read. Reload the page and try again." };

  const values = { [HOME_HIDDEN_KEY]: JSON.stringify(hidden), [HOME_ORDER_KEY]: JSON.stringify(order) };
  const current = await prisma.siteContent.findMany({ where: { key: { in: Object.keys(values) } }, select: { key: true, content: true } });
  const stored = new Map(current.map((r) => [r.key, r.content]));
  const hiddenChanged = stored.get(HOME_HIDDEN_KEY) !== values[HOME_HIDDEN_KEY] && !(hidden.length === 0 && !stored.has(HOME_HIDDEN_KEY));
  const orderChanged =
    stored.get(HOME_ORDER_KEY) !== values[HOME_ORDER_KEY] && !(!stored.has(HOME_ORDER_KEY) && order.join() === HOME_BLOCKS.join());
  if (!hiddenChanged && !orderChanged) return { ok: true, message: "No changes to save." };

  const titles: Record<string, string> = { [HOME_HIDDEN_KEY]: "Homepage sections hidden", [HOME_ORDER_KEY]: "Homepage section order" };
  await prisma.$transaction(
    Object.entries(values).map(([key, content]) =>
      prisma.siteContent.upsert({ where: { key }, create: { key, title: titles[key], content }, update: { content } }),
    ),
  );

  const name = (id: string) => HOME_SECTIONS.find((s) => s.id === id)?.name ?? id;
  const details = [
    ...(hiddenChanged ? [hidden.length ? `Homepage sections hidden: ${hidden.map(name).join(", ")}` : "All homepage sections shown"] : []),
    ...(orderChanged ? [`Homepage order: ${order.map(name).join(" → ")}`] : []),
  ].join(". ");
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: HOME_ORDER_KEY, details, ipAddress });
  updateTag(CACHE_TAGS.siteContent);
  refresh();
  return { ok: true, message: "Saved. The homepage is updated." };
}
