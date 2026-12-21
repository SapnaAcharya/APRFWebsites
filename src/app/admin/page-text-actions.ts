"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { PAGE_TEXT_GROUPS, isPageTextGroupId, pageTextDefaults, pageTextLabel } from "@/lib/admin/page-text";
import type { SaveState } from "./content-actions";

const MAX_TEXT = 5000;

/**
 * Fields named "…goesTo" hold where a button goes. Accepted: a page of this
 * site (/about), a section (#collaborate), https:// or http:// addresses and
 * mailto: links. Anything else (e.g. javascript:) is refused.
 */
const isLinkKey = (key: string) => /goesTo$/i.test(key);
const SAFE_LINK = /^(\/(?!\/)\S*|#[\w-]+|https?:\/\/[^\s/]+\S*|mailto:[^\s@]+@[^\s@]+)$/;

/** Normalises line endings and trims each line's trailing spaces. */
const clean = (value: FormDataEntryValue | null) =>
  String(value ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();

/**
 * Saves a section of page wording. Every saved text is stored in the
 * database (SiteContent "page.*"); the wording in code is only the original,
 * used for "Restore original wording" and if a row is ever missing.
 */
export async function savePageText(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const group = formData.get("group");
  if (!isPageTextGroupId(group)) return { error: "Unknown page." };
  const defaults = pageTextDefaults(group);

  const submitted = [...formData.keys()].filter((k) => defaults.has(k));
  if (submitted.length === 0) return { error: "Nothing to save." };

  const rows = await prisma.siteContent.findMany({ where: { key: { in: submitted } } });
  const stored = new Map(rows.map((r) => [r.key, r.content]));
  const changes: { key: string; label: string; value: string }[] = [];

  for (const key of submitted) {
    const d = defaults.get(key)!;
    const label = pageTextLabel(group, d);
    const text = clean(formData.get(key));
    if (!text) return { error: `"${label}" cannot be empty.` };
    if (text.length > MAX_TEXT) return { error: `"${label}" is too long (most ${MAX_TEXT} characters).` };
    if (isLinkKey(key) && !SAFE_LINK.test(text))
      return { error: `"${label}" must be a page of this site (starting with /), a section (#name), a web address (https://…) or mailto:…` };

    if (stored.get(key) === text) continue;
    changes.push({ key, label, value: text });
  }

  if (changes.length === 0) return { ok: true, message: "No changes to save." };

  for (const c of changes) {
    await prisma.siteContent.upsert({
      where: { key: c.key },
      create: { key: c.key, title: c.label, content: c.value },
      update: { content: c.value },
    });
  }

  const { ipAddress } = await getClientInfo();
  for (const c of changes) {
    await logAudit({
      adminId: admin.id,
      action: "UPDATE",
      entity: "SiteContent",
      entityId: c.key,
      details: `Changed the page text “${c.label}”`,
      ipAddress,
    });
  }

  updateTag(CACHE_TAGS.siteContent);
  refresh();
  return { ok: true, message: `Saved ${changes.length} change${changes.length === 1 ? "" : "s"}. The website is updated.` };
}

/** Restores the original wording of one section: writes the text from code back to the database. */
export async function restorePageTextSection(formData: FormData): Promise<void> {
  const admin = await requireAdmin();

  const group = formData.get("group");
  const section = String(formData.get("section") ?? "");
  if (!isPageTextGroupId(group) || !Object.hasOwn(PAGE_TEXT_GROUPS[group].sections, section)) return;

  const prefix = `${PAGE_TEXT_GROUPS[group].prefix}.${section}.`;
  const originals = [...pageTextDefaults(group).values()].filter((d) => d.key.startsWith(prefix));
  const rows = await prisma.siteContent.findMany({ where: { key: { startsWith: prefix } }, select: { key: true, content: true } });
  const stored = new Map(rows.map((r) => [r.key, r.content]));
  const changed = originals.filter((d) => stored.get(d.key) !== d.value);
  if (changed.length === 0) return;
  await prisma.$transaction(
    changed.map((d) =>
      prisma.siteContent.upsert({
        where: { key: d.key },
        create: { key: d.key, title: pageTextLabel(group, d), content: d.value },
        update: { content: d.value },
      }),
    ),
  );
  const removed = { count: changed.length };

  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "UPDATE",
    entity: "SiteContent",
    entityId: prefix.slice(0, -1),
    details: `Restored the original text (${removed.count} field${removed.count === 1 ? "" : "s"})`,
    ipAddress,
  });

  updateTag(CACHE_TAGS.siteContent);
  refresh();
}
