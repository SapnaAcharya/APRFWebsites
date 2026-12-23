"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { PAGE_SEO_PATHS } from "@/content/seo";
import type { SaveState } from "./content-actions";

/*
 * Settings → Search & sharing: one page's title, description and share image
 * (PageSeo, by path). An empty field means "use the page's default".
 */

const MAX_TITLE = 70;
const MAX_DESCRIPTION = 300;

const oneLine = (v: FormDataEntryValue | null) => String(v ?? "").replace(/\s+/g, " ").trim();

export async function savePageSeo(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const path = String(formData.get("path") ?? "");
  if (!PAGE_SEO_PATHS.has(path)) return { error: "Unknown page." };

  const title = oneLine(formData.get("title"));
  const description = oneLine(formData.get("description"));
  if (title.length > MAX_TITLE) return { error: `The title is too long (most ${MAX_TITLE} characters; search engines cut longer ones).` };
  if (description.length > MAX_DESCRIPTION) return { error: `The description is too long (most ${MAX_DESCRIPTION} characters).` };

  const rawImage = String(formData.get("imageId") ?? "");
  let imageId: number | null = null;
  if (rawImage) {
    const id = Number(rawImage);
    const media = Number.isInteger(id) ? await prisma.media.findUnique({ where: { id }, select: { mimeType: true } }) : null;
    if (!media || !media.mimeType.startsWith("image/")) return { error: "Choose an image from the Media library." };
    imageId = id;
  }

  // the row is kept even when empty: an empty field means "use the default"
  const data = { title: title || null, description: description || null, imageId };
  await prisma.pageSeo.upsert({ where: { path }, create: { path, ...data }, update: data });

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "PageSeo", entityId: path, details: `Saved search and sharing details of ${path}`, ipAddress });
  updateTag(CACHE_TAGS.pageSeo);
  refresh();
  return { ok: true, message: "Saved." };
}
