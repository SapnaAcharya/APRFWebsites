"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { PEOPLE_CATEGORIES } from "@/lib/admin/people";
import type { SaveState } from "./content-actions";

const oneLine = (value: FormDataEntryValue | null) => String(value ?? "").replace(/\s+/g, " ").trim();
const multiline = (value: FormDataEntryValue | null) => String(value ?? "").replace(/\r\n?/g, "\n").trim();
const slugify = (value: string) => value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 120).replace(/-+$/g, "");

export async function savePerson(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const rawId = oneLine(formData.get("id"));
  const id = rawId ? Number(rawId) : null;
  if (rawId && (!Number.isInteger(id) || (id ?? 0) < 1)) return { error: "Unknown profile." };
  const name = oneLine(formData.get("name"));
  const designation = oneLine(formData.get("designation"));
  const category = oneLine(formData.get("category"));
  if (!name || name.length > 160) return { error: "Enter a name of up to 160 characters." };
  if (!designation || designation.length > 180) return { error: "Enter a role or designation of up to 180 characters." };
  if (!PEOPLE_CATEGORIES.includes(category as (typeof PEOPLE_CATEGORIES)[number])) return { error: "Choose Advisory Board or Team of Experts." };
  const slug = slugify(oneLine(formData.get("slug")) || name);
  if (!slug) return { error: "Enter a valid profile address." };
  const biography = multiline(formData.get("biography"));
  const expertise = multiline(formData.get("expertise"));
  if (biography.length > 8000 || expertise.length > 1000) return { error: "Biography or expertise text is too long." };
  const orderText = oneLine(formData.get("sortOrder"));
  const sortOrder = orderText ? Number(orderText) : 0;
  if (!Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 10000) return { error: "Display order must be a whole number from 0 to 10,000." };
  const imageIdText = oneLine(formData.get("imageId"));
  let image: string | null = null;
  const keepImage = imageIdText === "keep";
  if (imageIdText && !keepImage) {
    const imageId = Number(imageIdText);
    if (!Number.isInteger(imageId) || imageId < 1) return { error: "Choose a valid image." };
    const media = await prisma.media.findUnique({ where: { id: imageId }, select: { path: true, mimeType: true } });
    if (!media || !media.mimeType.startsWith("image/")) return { error: "The selected image is unavailable. Reload and choose another." };
    image = media.path;
  }
  const conflict = await prisma.teamMember.findUnique({ where: { slug }, select: { id: true } });
  if (conflict && conflict.id !== id) return { error: "That profile address is already in use." };
  const current = id ? await prisma.teamMember.findUnique({ where: { id } }) : null;
  if (id && !current) return { error: "This profile no longer exists. Reload the page." };
  // "keep": the current portrait, which is not in the Media Manager
  if (keepImage) image = current?.image ?? null;
  const data = { name, slug, designation, category, biography: biography || null, expertise: expertise || null, image, sortOrder, isActive: formData.get("isActive") === "on" };
  const row = id
    ? await prisma.teamMember.update({ where: { id }, data })
    : await prisma.teamMember.create({ data });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: id ? "UPDATE" : "CREATE", entity: "TeamMember", entityId: String(row.id), details: `${row.isActive ? "Active" : "Hidden"}: ${row.name}`, ipAddress });
  updateTag(CACHE_TAGS.teamMembers);
  refresh();
  return { ok: true, message: row.isActive ? "Saved. This profile is visible on the website." : "Saved and hidden from the website." };
}

export async function deletePerson(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) return;
  const person = await prisma.teamMember.findUnique({ where: { id }, select: { name: true } });
  if (!person) return;
  await prisma.teamMember.delete({ where: { id } });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "DELETE", entity: "TeamMember", entityId: String(id), details: `Deleted ${person.name}`, ipAddress });
  updateTag(CACHE_TAGS.teamMembers);
  refresh();
}
