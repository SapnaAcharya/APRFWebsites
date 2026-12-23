"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { EVENTS_TAG } from "@/lib/db/events";
import { MAX_URL } from "@/lib/admin/publications";
import {
  MAX_PHOTOS,
  MAX_RESOURCES,
  MAX_RESOURCE_LABEL,
  isAttachmentOwner,
  type AttachmentOwner,
} from "@/lib/admin/attachments";
import type { SaveState } from "./content-actions";

/*
 * Photos and resources of events and projects (the forms send
 * owner = "event" | "project" and the record's id). The website refreshes
 * only if the record is published.
 */

type ResourceData = { label: string; fileId: number | null; url: string | null; sortOrder: number };

/** The database calls for each kind of record. */
const owners = {
  event: {
    entity: "Event",
    tag: EVENTS_TAG,
    published: (id: number) => prisma.event.findUnique({ where: { id }, select: { isPublished: true } }),
    photoIds: async (id: number) =>
      (await prisma.eventPhoto.findMany({ where: { eventId: id }, orderBy: { sortOrder: "asc" }, select: { mediaId: true } })).map(
        (p) => p.mediaId,
      ),
    setPhotos: (id: number, ids: number[]) =>
      prisma.$transaction([
        prisma.eventPhoto.deleteMany({ where: { eventId: id } }),
        prisma.eventPhoto.createMany({ data: ids.map((mediaId, sortOrder) => ({ eventId: id, mediaId, sortOrder })) }),
      ]),
    resourceIds: async (id: number) =>
      (await prisma.eventResource.findMany({ where: { eventId: id }, orderBy: { sortOrder: "asc" }, select: { id: true } })).map(
        (r) => r.id,
      ),
    addResource: (id: number, data: ResourceData) => prisma.eventResource.create({ data: { eventId: id, ...data } }),
    findResource: async (resourceId: number) => {
      const r = await prisma.eventResource.findUnique({ where: { id: resourceId }, select: { label: true, eventId: true } });
      return r ? { label: r.label, ownerId: r.eventId } : null;
    },
    deleteResource: (resourceId: number) => prisma.eventResource.delete({ where: { id: resourceId } }),
    orderResources: (ids: number[]) =>
      prisma.$transaction(ids.map((id, sortOrder) => prisma.eventResource.update({ where: { id }, data: { sortOrder } }))),
  },
  project: {
    entity: "Project",
    tag: CACHE_TAGS.projects,
    published: (id: number) => prisma.project.findUnique({ where: { id }, select: { isPublished: true } }),
    photoIds: async (id: number) =>
      (
        await prisma.projectPhoto.findMany({ where: { projectId: id }, orderBy: { sortOrder: "asc" }, select: { mediaId: true } })
      ).map((p) => p.mediaId),
    setPhotos: (id: number, ids: number[]) =>
      prisma.$transaction([
        prisma.projectPhoto.deleteMany({ where: { projectId: id } }),
        prisma.projectPhoto.createMany({ data: ids.map((mediaId, sortOrder) => ({ projectId: id, mediaId, sortOrder })) }),
      ]),
    resourceIds: async (id: number) =>
      (
        await prisma.projectResource.findMany({ where: { projectId: id }, orderBy: { sortOrder: "asc" }, select: { id: true } })
      ).map((r) => r.id),
    addResource: (id: number, data: ResourceData) => prisma.projectResource.create({ data: { projectId: id, ...data } }),
    findResource: async (resourceId: number) => {
      const r = await prisma.projectResource.findUnique({ where: { id: resourceId }, select: { label: true, projectId: true } });
      return r ? { label: r.label, ownerId: r.projectId } : null;
    },
    deleteResource: (resourceId: number) => prisma.projectResource.delete({ where: { id: resourceId } }),
    orderResources: (ids: number[]) =>
      prisma.$transaction(ids.map((id, sortOrder) => prisma.projectResource.update({ where: { id }, data: { sortOrder } }))),
  },
} satisfies Record<AttachmentOwner, unknown>;

const oneLine = (value: FormDataEntryValue | null) => String(value ?? "").replace(/\s+/g, " ").trim();

function readOwner(formData: FormData): { owner: (typeof owners)[AttachmentOwner]; id: number } | null {
  const kind = formData.get("owner");
  const id = Number(formData.get("id"));
  if (!isAttachmentOwner(kind) || !Number.isInteger(id)) return null;
  return { owner: owners[kind], id };
}

async function audit(adminId: number, entity: string, id: number, details: string) {
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId, action: "UPDATE", entity, entityId: String(id), details, ipAddress });
}

function afterChange(tag: string, published: boolean) {
  if (published) updateTag(tag);
  refresh();
}

/** Replaces the photos with the images ticked, in the order they were uploaded. */
export async function savePhotos(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const target = readOwner(formData);
  if (!target) return { error: "Unknown record." };
  const { owner, id } = target;
  const record = await owner.published(id);
  if (!record) return { error: "This record no longer exists. Reload the page." };

  const ids = [...new Set(formData.getAll("photo").map(Number))];
  if (ids.some((n) => !Number.isInteger(n))) return { error: "Choose the photos from the list." };
  if (ids.length > MAX_PHOTOS) return { error: `Choose at most ${MAX_PHOTOS} photos.` };
  const images = await prisma.media.findMany({
    where: { id: { in: ids } },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    select: { id: true, mimeType: true },
  });
  if (images.length !== ids.length) return { error: "A chosen photo no longer exists. Reload the page." };
  if (images.some((m) => !m.mimeType.startsWith("image/"))) return { error: "Photos must be images." };
  const ordered = images.map((m) => m.id);

  const before = await owner.photoIds(id);
  if (before.length === ordered.length && before.every((m, i) => m === ordered[i])) {
    return { ok: true, message: "No changes to save." };
  }

  await owner.setPhotos(id, ordered);
  await audit(admin.id, owner.entity, id, `Photos: ${ordered.length}`);
  afterChange(owner.tag, record.isPublished);
  return { ok: true, message: record.isPublished ? "Saved. The website is updated." : "Saved." };
}

export async function addResource(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const target = readOwner(formData);
  if (!target) return { error: "Unknown record." };
  const { owner, id } = target;
  const record = await owner.published(id);
  if (!record) return { error: "This record no longer exists. Reload the page." };
  const existing = await owner.resourceIds(id);
  if (existing.length >= MAX_RESOURCES) return { error: `At most ${MAX_RESOURCES} resources.` };

  const label = oneLine(formData.get("label"));
  if (!label) return { error: "Enter what the resource is, e.g. “Presentation slides”." };
  if (label.length > MAX_RESOURCE_LABEL) return { error: `The label is too long (most ${MAX_RESOURCE_LABEL} characters).` };

  const fileRaw = String(formData.get("fileId") ?? "");
  const url = oneLine(formData.get("url"));
  if ((fileRaw ? 1 : 0) + (url ? 1 : 0) !== 1) return { error: "Choose a PDF or enter a link (one of the two)." };

  let fileId: number | null = null;
  if (fileRaw) {
    fileId = Number(fileRaw);
    const file = Number.isInteger(fileId)
      ? await prisma.media.findUnique({ where: { id: fileId }, select: { mimeType: true } })
      : null;
    if (!file) return { error: "The chosen PDF no longer exists. Reload the page." };
    if (file.mimeType !== "application/pdf") return { error: "The file must be a PDF." };
  } else {
    let ok = false;
    try {
      ok = new URL(url).protocol === "https:" && url.length <= MAX_URL;
    } catch {}
    if (!ok) return { error: "Enter the link as a full https:// address." };
  }

  await owner.addResource(id, { label, fileId, url: fileId ? null : url, sortOrder: existing.length });
  await audit(admin.id, owner.entity, id, `Resource added: ${label}`);
  afterChange(owner.tag, record.isPublished);
  return { ok: true, message: record.isPublished ? "Added. The website is updated." : "Added." };
}

export async function removeResource(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const kind = formData.get("owner");
  const resourceId = Number(formData.get("resourceId"));
  if (!isAttachmentOwner(kind) || !Number.isInteger(resourceId)) return;
  const owner = owners[kind];

  const resource = await owner.findResource(resourceId);
  if (!resource) return;
  const record = await owner.published(resource.ownerId);

  await owner.deleteResource(resourceId);
  await audit(admin.id, owner.entity, resource.ownerId, `Resource removed: ${resource.label}`);
  afterChange(owner.tag, Boolean(record?.isPublished));
}

/** Moves a resource one place up or down. */
export async function moveResource(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const kind = formData.get("owner");
  const resourceId = Number(formData.get("resourceId"));
  const step = formData.get("direction") === "up" ? -1 : 1;
  if (!isAttachmentOwner(kind) || !Number.isInteger(resourceId)) return;
  const owner = owners[kind];

  const resource = await owner.findResource(resourceId);
  if (!resource) return;
  const ids = await owner.resourceIds(resource.ownerId);
  const from = ids.indexOf(resourceId);
  const to = from + step;
  if (from < 0 || to < 0 || to >= ids.length) return;
  [ids[from], ids[to]] = [ids[to], ids[from]];

  await owner.orderResources(ids);
  await audit(admin.id, owner.entity, resource.ownerId, "Resources reordered");
  const record = await owner.published(resource.ownerId);
  afterChange(owner.tag, Boolean(record?.isPublished));
}
