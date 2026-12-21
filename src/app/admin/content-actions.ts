"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  COLLECTIONS,
  createRow,
  deleteRow,
  TEXT_FORMATS,
  findRow,
  isEditableTextKey,
  isSingleLineKey,
  isCollectionKey,
  moveRow,
  parseList,
  toEditable,
  updateRow,
  type RowUpdate,
} from "@/lib/admin/content";
import { stepImageKey } from "@/lib/admin/step-images";

export type SaveState = { ok?: boolean; message?: string; error?: string } | undefined;

const MAX_TEXT_BLOCK = 5000;
const MAX_LIST_ITEMS = 20;
const MAX_LIST_ITEM_LENGTH = 300;
const STEP_KEYS = ["research", "consulting", "dialogue", "policy", "partner"] as const;

/** Normalises line endings and trims each line's trailing spaces. */
const clean = (value: FormDataEntryValue | null) =>
  String(value ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();

const toLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

// ---------------------------------------------------------------------------
// Text blocks: homepage, site details, About pages
// ---------------------------------------------------------------------------

const FORMAT_CHECKS: Record<string, { test: (v: string) => boolean; message: string }> = {
  email: {
    test: (v) => /^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(v),
    message: "must be an email address, e.g. info@example.org",
  },
  phone: {
    // digits, spaces, + ( ) - – . ; at least 6 digits
    test: (v) => /^\+?[\d\s()\-–.]+$/.test(v) && v.replace(/\D/g, "").length >= 6,
    message: "must be a phone number (digits, spaces, + ( ) - –)",
  },
  website: {
    test: (v) => /^(https?:\/\/)?([a-z\d-]+\.)+[a-z]{2,}(\/[^\s<>"']*)?$/i.test(v),
    message: "must be a website address, e.g. www.example.org",
  },
};

export async function saveText(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const submitted = [...formData.keys()].filter(isEditableTextKey);
  if (submitted.length === 0) return { error: "Nothing to save." };

  const rows = await prisma.siteContent.findMany({ where: { key: { in: submitted } } });
  const changes: { key: string; content: string }[] = [];

  for (const row of rows) {
    const text = clean(formData.get(row.key));
    const label = row.title ?? row.key;
    if (!text) return { error: `"${label}" cannot be empty.` };
    if (text.length > MAX_TEXT_BLOCK) return { error: `"${label}" is too long (most ${MAX_TEXT_BLOCK} characters).` };
    if (isSingleLineKey(row.key) && text.includes("\n")) return { error: `"${label}" must be on one line.` };
    const format = TEXT_FORMATS[row.key];
    if (format && !FORMAT_CHECKS[format].test(text)) return { error: `"${label}" ${FORMAT_CHECKS[format].message}.` };

    let content = text;
    if (parseList(row.content)) {
      const lines = toLines(text);
      if (lines.length > MAX_LIST_ITEMS) return { error: `"${label}" has too many lines (most ${MAX_LIST_ITEMS}).` };
      if (lines.some((l) => l.length > MAX_LIST_ITEM_LENGTH)) return { error: `A line in "${label}" is too long.` };
      content = JSON.stringify(lines);
    }
    if (content !== row.content) changes.push({ key: row.key, content });
  }

  if (changes.length === 0) return { ok: true, message: "No changes to save." };

  for (const change of changes) {
    await prisma.siteContent.update({ where: { key: change.key }, data: { content: change.content } });
  }

  const { ipAddress } = await getClientInfo();
  for (const change of changes) {
    await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: change.key, ipAddress });
  }

  updateTag(CACHE_TAGS.siteContent);
  return { ok: true, message: `Saved ${changes.length} change${changes.length === 1 ? "" : "s"}. The website is updated.` };
}

// ---------------------------------------------------------------------------
// List items (steps, pillars, values, objectives)
// ---------------------------------------------------------------------------

/** Adds a homepage/About collection item. Its key is stable after creation. */
export async function createCollectionItem(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const collection = formData.get("collection");
  if (!isCollectionKey(collection)) return { error: "Unknown collection." };

  const def = COLLECTIONS[collection];
  const values: Record<string, string | null> = {};
  for (const field of def.fields) {
    const text = clean(formData.get(field.name));
    if (field.required && !text) return { error: `\"${field.label}\" cannot be empty.` };
    if (field.kind === "lines") {
      const lines = toLines(text);
      if (lines.length > field.max) return { error: `\"${field.label}\" has too many lines (most ${field.max}).` };
      if (lines.some((line) => line.length > MAX_LIST_ITEM_LENGTH)) return { error: `A line in \"${field.label}\" is too long.` };
      values[field.name] = lines.length ? JSON.stringify(lines) : null;
    } else {
      if (text.length > field.max) return { error: `\"${field.label}\" is too long (most ${field.max} characters).` };
      if (field.kind === "text" && text.includes("\n")) return { error: `\"${field.label}\" must be on one line.` };
      values[field.name] = text || null;
    }
  }

  const title = values.title;
  if (!title) return { error: "Enter a title first." };
  let key: string;
  if (collection === "steps") {
    const submittedKey = String(formData.get("key") ?? "");
    if (!(STEP_KEYS as readonly string[]).includes(submittedKey)) return { error: "Choose an icon for this step." };
    key = submittedKey;
  } else {
    const base = title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70) || "item";
    key = base;
    for (let suffix = 2; await findRowByKey(collection, key); suffix++) key = `${base}-${suffix}`;
  }

  if (collection === "steps" && await findRowByKey(collection, key)) return { error: "That step icon is already in use. Edit the existing step or choose another icon." };
  const created = await createRow(collection, { ...values, key });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "CREATE", entity: def.entity, entityId: created.key, details: `Added ${def.itemLabel.toLowerCase()}: ${title}`, ipAddress });
  updateTag(def.tag);
  refresh();
  return { ok: true, message: `Added. The ${def.itemLabel.toLowerCase()} is now in the list.` };
}

async function findRowByKey(collection: keyof typeof COLLECTIONS, key: string) {
  switch (collection) {
    case "steps": return prisma.homeStep.findUnique({ where: { key }, select: { id: true } });
    case "pillars": return prisma.corePillar.findUnique({ where: { key }, select: { id: true } });
    case "values": return prisma.institutionalValue.findUnique({ where: { key }, select: { id: true } });
    case "objectives": return prisma.objective.findUnique({ where: { key }, select: { id: true } });
  }
}

/** Deletes an item from an ordered homepage/About list. */
export async function deleteCollectionItem(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const collection = formData.get("collection");
  const id = Number(formData.get("id"));
  if (!isCollectionKey(collection) || !Number.isInteger(id) || id < 1) return;
  const def = COLLECTIONS[collection];
  const row = await deleteRow(collection, id);
  if (!row) return;
  if (collection === "steps") {
    await prisma.siteContent.deleteMany({ where: { key: stepImageKey(row.key) } });
    updateTag(CACHE_TAGS.siteContent);
  }

  await logAudit({ adminId: admin.id, action: "DELETE", entity: def.entity, entityId: row.key, details: `Deleted ${def.itemLabel.toLowerCase()}`, ipAddress: (await getClientInfo()).ipAddress });
  updateTag(def.tag);
  refresh();
}

export async function saveCollectionItem(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const collection = formData.get("collection");
  const id = Number(formData.get("id"));
  if (!isCollectionKey(collection) || !Number.isInteger(id)) return { error: "Unknown item." };

  const def = COLLECTIONS[collection];
  const row = await findRow(collection, id);
  if (!row) return { error: "This item no longer exists. Reload the page." };

  const data: RowUpdate = {};
  const changed: string[] = [];

  let nextStepKey: string | null = null;
  if (collection === "steps") {
    nextStepKey = String(formData.get("key") ?? "");
    if (!(STEP_KEYS as readonly string[]).includes(nextStepKey)) return { error: "Choose one of the listed step icons." };
    if (nextStepKey !== row.key) {
      const existing = await prisma.homeStep.findUnique({ where: { key: nextStepKey }, select: { id: true } });
      if (existing && existing.id !== id) return { error: "That built-in icon is already assigned to another step." };
      data.key = nextStepKey;
      changed.push("icon");
    }
  }

  for (const field of def.fields) {
    const text = clean(formData.get(field.name));

    if (field.required && !text) return { error: `"${field.label}" cannot be empty.` };

    let stored: string | null;
    if (field.kind === "lines") {
      const lines = toLines(text);
      if (lines.length > field.max) return { error: `"${field.label}" has too many lines (most ${field.max}).` };
      if (lines.some((l) => l.length > MAX_LIST_ITEM_LENGTH)) return { error: `A line in "${field.label}" is too long.` };
      stored = lines.length ? JSON.stringify(lines) : null;
    } else {
      if (text.length > field.max) return { error: `"${field.label}" is too long (most ${field.max} characters).` };
      if (field.kind === "text" && text.includes("\n")) return { error: `"${field.label}" must be on one line.` };
      stored = text || null;
    }

    if (toEditable(field, stored) !== toEditable(field, row[field.name])) {
      data[field.name] = stored;
      changed.push(field.name);
    }
  }

  const isActive = formData.get("isActive") === "on";
  if (isActive !== row.isActive) {
    data.isActive = isActive;
    changed.push("isActive");
  }

  if (changed.length === 0) return { ok: true, message: "No changes to save." };

  await updateRow(collection, id, data);

  if (collection === "steps" && nextStepKey && nextStepKey !== row.key) {
    const oldImageKey = stepImageKey(row.key);
    const newImageKey = stepImageKey(nextStepKey);
    const image = await prisma.siteContent.findUnique({ where: { key: oldImageKey }, select: { title: true, content: true } });
    if (image) {
      await prisma.siteContent.upsert({
        where: { key: newImageKey },
        create: { key: newImageKey, title: image.title, content: image.content },
        update: { content: image.content },
      });
      await prisma.siteContent.deleteMany({ where: { key: oldImageKey } });
    } else {
      // A previous step may have left an orphaned image at this icon key.
      await prisma.siteContent.deleteMany({ where: { key: newImageKey } });
    }
    updateTag(CACHE_TAGS.siteContent);
  }

  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "UPDATE",
    entity: def.entity,
    entityId: row.key,
    details: `Changed: ${changed.join(", ")}`,
    ipAddress,
  });

  updateTag(def.tag);
  return { ok: true, message: "Saved. The website is updated." };
}

export async function moveCollectionItem(formData: FormData): Promise<void> {
  const admin = await requireAdmin();

  const collection = formData.get("collection");
  const id = Number(formData.get("id"));
  const direction = formData.get("direction");
  if (!isCollectionKey(collection) || !Number.isInteger(id) || (direction !== "up" && direction !== "down")) return;

  const moved = await moveRow(collection, id, direction);
  if (!moved) return;

  const row = await findRow(collection, id);
  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "UPDATE",
    entity: COLLECTIONS[collection].entity,
    entityId: row?.key,
    details: `Moved ${direction}`,
    ipAddress,
  });

  updateTag(COLLECTIONS[collection].tag);
}
