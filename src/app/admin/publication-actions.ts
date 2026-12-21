"use server";

import { redirect } from "next/navigation";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { PUBLICATIONS_TAG } from "@/lib/db/publications";
import { isPublicationCategory, isPublicationDomain } from "@/data/publications";
import {
  DATE_PATTERN,
  MAX_AUTHOR,
  MAX_AUTHORS,
  MAX_HIGHLIGHT,
  MAX_HIGHLIGHTS,
  MAX_EDITION,
  MAX_SLUG,
  MAX_SUMMARY,
  MAX_TITLE,
  MAX_URL,
  RESERVED_SLUGS,
  SLUG_PATTERN,
  slugify,
} from "@/lib/admin/publications";
import type { SaveState } from "./content-actions";
import { isResearchAreaOf } from "@/lib/admin/research-areas";

/*
 * Adding, editing, publishing and deleting publication records.
 * A new record starts as a draft: only published records appear on the
 * website. Publishing needs a PDF (from Media) or a link.
 */

type Fields = {
  title: string;
  slug: string;
  category: string;
  summary: string | null;
  date: string | null;
  authors: string | null;
  highlights: string | null;
  domain: string | null;
  topic: string | null;
  edition: string | null;
  coverId: number | null;
  fileId: number | null;
  externalUrl: string | null;
};

const oneLine = (value: FormDataEntryValue | null) => String(value ?? "").replace(/\s+/g, " ").trim();

const text = (value: FormDataEntryValue | null) =>
  String(value ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();

const mediaId = (value: FormDataEntryValue | null): number | null | "invalid" => {
  const raw = String(value ?? "");
  if (raw === "" || raw === "none") return null;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : "invalid";
};

/** Reads and checks the form. Returns the fields or a message for the editor. */
async function readFields(formData: FormData, currentId: number | null): Promise<Fields | { error: string }> {
  const title = oneLine(formData.get("title"));
  if (!title) return { error: "Enter the title." };
  if (title.length > MAX_TITLE) return { error: `The title is too long (most ${MAX_TITLE} characters).` };

  const slug = oneLine(formData.get("slug")).toLowerCase() || slugify(title);
  if (!slug) return { error: "Enter the web address (letters and numbers)." };
  if (slug.length > MAX_SLUG || !SLUG_PATTERN.test(slug)) {
    return { error: "Use only lowercase letters, numbers and single hyphens in the web address, e.g. fiscal-federalism-brief." };
  }
  if (RESERVED_SLUGS.has(slug)) return { error: "This web address is used by a publications page. Choose another." };
  const taken = await prisma.publication.findUnique({ where: { slug }, select: { id: true } });
  if (taken && taken.id !== currentId) return { error: "Another publication already uses this web address. Choose another." };

  const category = String(formData.get("category") ?? "");
  if (!isPublicationCategory(category)) return { error: "Choose the type of publication." };

  const summary = text(formData.get("summary"));
  if (summary.length > MAX_SUMMARY) return { error: `The summary is too long (most ${MAX_SUMMARY} characters).` };

  const date = oneLine(formData.get("date"));
  if (date && !DATE_PATTERN.test(date)) return { error: "Enter the date as YYYY, YYYY-MM or YYYY-MM-DD, e.g. 2027-03-15." };

  const authorList = text(formData.get("authors"))
    .split("\n")
    .map((name) => name.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (authorList.length > MAX_AUTHORS) return { error: `List at most ${MAX_AUTHORS} authors.` };
  if (authorList.some((name) => name.length > MAX_AUTHOR)) return { error: `An author name is too long (most ${MAX_AUTHOR} characters).` };

  const highlightList = text(formData.get("highlights"))
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (highlightList.length > MAX_HIGHLIGHTS) return { error: `List at most ${MAX_HIGHLIGHTS} highlights.` };
  if (highlightList.some((line) => line.length > MAX_HIGHLIGHT)) return { error: `A highlight is too long (most ${MAX_HIGHLIGHT} characters).` };

  const domain = String(formData.get("domain") ?? "");
  if (domain && !isPublicationDomain(domain)) return { error: "Choose a research domain from the list." };

  const topic = String(formData.get("topic") ?? "");
  if (topic) {
    if (!isPublicationDomain(domain)) return { error: "Choose the research domain of this research area first." };
    if (!(await isResearchAreaOf(domain, topic))) return { error: `"${topic}" is not a research area of the ${domain} domain.` };
  }

  const edition = oneLine(formData.get("edition"));
  if (edition.length > MAX_EDITION) return { error: `The edition is too long (most ${MAX_EDITION} characters).` };

  const coverId = mediaId(formData.get("coverId"));
  const fileId = mediaId(formData.get("fileId"));
  if (coverId === "invalid" || fileId === "invalid") return { error: "Choose the cover and file from the lists." };

  if (coverId !== null) {
    const cover = await prisma.media.findUnique({ where: { id: coverId }, select: { mimeType: true } });
    if (!cover) return { error: "The chosen cover image no longer exists. Reload the page." };
    if (!cover.mimeType.startsWith("image/")) return { error: "The cover must be an image." };
  }
  if (fileId !== null) {
    const file = await prisma.media.findUnique({ where: { id: fileId }, select: { mimeType: true } });
    if (!file) return { error: "The chosen PDF no longer exists. Reload the page." };
    if (file.mimeType !== "application/pdf") return { error: "The file must be a PDF." };
  }

  const externalUrl = oneLine(formData.get("externalUrl"));
  if (externalUrl) {
    let url: URL | null = null;
    try {
      url = new URL(externalUrl);
    } catch {}
    if (!url || url.protocol !== "https:" || externalUrl.length > MAX_URL) {
      return { error: "Enter the link as a full https:// address, e.g. https://doi.org/…" };
    }
  }

  return {
    title,
    slug,
    category,
    summary: summary || null,
    date: date || null,
    authors: authorList.length ? authorList.join("\n") : null,
    highlights: highlightList.length ? highlightList.join("\n") : null,
    domain: domain || null,
    topic: topic || null,
    edition: edition || null,
    coverId,
    fileId,
    externalUrl: externalUrl || null,
  };
}

const CANNOT_PUBLISH = "A published publication needs a PDF or a link. Choose a PDF or enter a link.";

function changed(before: Record<string, unknown>, after: Fields): string[] {
  return (Object.keys(after) as (keyof Fields)[]).filter((key) => (before[key] ?? null) !== after[key]);
}

function afterChange() {
  updateTag(PUBLICATIONS_TAG);
  refresh();
}

/** Saves a new record as a draft, then opens it. */
export async function createPublication(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const fields = await readFields(formData, null);
  if ("error" in fields) return fields;

  const created = await prisma.publication.create({ data: { ...fields, isPublished: false } });

  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "CREATE",
    entity: "Publication",
    entityId: String(created.id),
    details: `Draft: ${created.title}`,
    ipAddress,
  });

  refresh();
  redirect(`/admin/publications/${created.id}?created=1`);
}

/** Saves changes to a record. A published record stays published. */
export async function updatePublication(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return { error: "Unknown publication." };
  const current = await prisma.publication.findUnique({ where: { id } });
  if (!current) return { error: "This publication no longer exists. Reload the page." };

  const fields = await readFields(formData, id);
  if ("error" in fields) return fields;
  if (current.isPublished && fields.fileId === null && !fields.externalUrl) return { error: CANNOT_PUBLISH };

  const changes = changed(current, fields);
  if (changes.length === 0) return { ok: true, message: "No changes to save." };

  await prisma.publication.update({ where: { id }, data: fields });

  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "UPDATE",
    entity: "Publication",
    entityId: String(id),
    details: `Changed: ${changes.join(", ")}`,
    ipAddress,
  });

  if (current.isPublished) afterChange();
  else refresh();
  return {
    ok: true,
    message: current.isPublished ? "Saved. The website is updated." : "Saved. This is still a draft: publish it to show it on the website.",
  };
}

/** Publishes or unpublishes a record (publish=1 / publish=0). */
export async function setPublicationPublished(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return { error: "Unknown publication." };
  const publish = formData.get("publish") === "1";

  const current = await prisma.publication.findUnique({ where: { id } });
  if (!current) return { error: "This publication no longer exists. Reload the page." };
  if (current.isPublished === publish) {
    return { ok: true, message: publish ? "It is already published." : "It is already a draft." };
  }
  if (publish && current.fileId === null && !current.externalUrl) return { error: CANNOT_PUBLISH };

  await prisma.publication.update({
    where: { id },
    data: { isPublished: publish, ...(publish ? { publishedAt: new Date() } : {}) },
  });

  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "UPDATE",
    entity: "Publication",
    entityId: String(id),
    details: publish ? "Published" : "Unpublished",
    ipAddress,
  });

  afterChange();
  return {
    ok: true,
    message: publish ? "Published. It now appears on the website." : "Unpublished. It no longer appears on the website.",
  };
}

/** Deletes a record. Its PDF and cover stay in Media. */
export async function deletePublication(formData: FormData): Promise<void> {
  const admin = await requireAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;

  const current = await prisma.publication.findUnique({ where: { id }, select: { title: true, isPublished: true } });
  if (!current) redirect("/admin/publications");

  await prisma.publication.deleteMany({ where: { id } });

  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "DELETE",
    entity: "Publication",
    entityId: String(id),
    details: `Deleted ${current.title}`,
    ipAddress,
  });

  if (current.isPublished) updateTag(PUBLICATIONS_TAG);
  refresh();
  redirect("/admin/publications?deleted=1");
}
