"use server";

import { redirect } from "next/navigation";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { EVENTS_TAG } from "@/lib/db/events";
import { formatStoredEventDate, fromNepalTime, isEventFormat, parseStoredEventDate, type EventFormat } from "@/lib/content/events";
import { MAX_SLUG, MAX_URL, SLUG_PATTERN, slugify } from "@/lib/admin/publications";
import {
  MAX_EVENT_DESCRIPTION,
  MAX_EVENT_SUMMARY,
  MAX_EVENT_TITLE,
  MAX_VENUE,
  RESERVED_EVENT_SLUGS,
} from "@/lib/admin/events";
import type { SaveState } from "./content-actions";

/*
 * Adding, editing, publishing and deleting events, and their photos and
 * resources. A new event starts as a draft: only published events appear
 * on the website. Dates and times are entered in Nepal time. Photos and
 * resources: attachment-actions.ts.
 */

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

const oneLine = (value: FormDataEntryValue | null) => String(value ?? "").replace(/\s+/g, " ").trim();

const text = (value: FormDataEntryValue | null) =>
  String(value ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();

/** "2027-02-30" is not a real day. */
function realDate(value: string): boolean {
  if (!DATE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d && y >= 2000 && y <= 2100;
}

function httpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:" && value.length <= MAX_URL;
  } catch {
    return false;
  }
}

type Fields = {
  title: string;
  slug: string;
  summary: string | null;
  description: string | null;
  format: EventFormat;
  venue: string | null;
  startsAt: string;
  startTimeSet: boolean;
  endsAt: string | null;
  endTimeSet: boolean;
  registrationUrl: string | null;
  coverId: number | null;
};

async function readFields(formData: FormData, currentId: number | null): Promise<Fields | { error: string }> {
  const title = oneLine(formData.get("title"));
  if (!title) return { error: "Enter the event's name." };
  if (title.length > MAX_EVENT_TITLE) return { error: `The name is too long (most ${MAX_EVENT_TITLE} characters).` };

  const slug = oneLine(formData.get("slug")).toLowerCase() || slugify(title);
  if (!slug) return { error: "Enter the web address (letters and numbers)." };
  if (slug.length > MAX_SLUG || !SLUG_PATTERN.test(slug)) {
    return { error: "Use only lowercase letters, numbers and single hyphens in the web address, e.g. policy-dialogue-2027." };
  }
  if (RESERVED_EVENT_SLUGS.has(slug)) return { error: "This web address is used by an events page. Choose another." };
  const taken = await prisma.event.findUnique({ where: { slug }, select: { id: true } });
  if (taken && taken.id !== currentId) return { error: "Another event already uses this web address. Choose another." };

  const summary = text(formData.get("summary")).replace(/\s+/g, " ");
  if (summary.length > MAX_EVENT_SUMMARY) return { error: `The summary is too long (most ${MAX_EVENT_SUMMARY} characters).` };
  const description = text(formData.get("description"));
  if (description.length > MAX_EVENT_DESCRIPTION) {
    return { error: `The description is too long (most ${MAX_EVENT_DESCRIPTION} characters).` };
  }

  const format = String(formData.get("format") ?? "");
  if (!isEventFormat(format)) return { error: "Choose how people take part: in person, online or both." };
  const venue = oneLine(formData.get("venue"));
  if (venue.length > MAX_VENUE) return { error: `The venue is too long (most ${MAX_VENUE} characters).` };

  const startDate = String(formData.get("startDate") ?? "");
  const startTime = String(formData.get("startTime") ?? "");
  let endDate = String(formData.get("endDate") ?? "");
  const endTime = String(formData.get("endTime") ?? "");
  if (!realDate(startDate)) return { error: "Enter the date the event starts." };
  if (startTime && !TIME.test(startTime)) return { error: "Enter the start time as HH:MM, e.g. 10:30." };
  if (endDate && !realDate(endDate)) return { error: "Enter a real end date, or leave it empty." };
  if (endTime && !TIME.test(endTime)) return { error: "Enter the end time as HH:MM, e.g. 13:00." };
  if (endTime && !endDate) endDate = startDate;
  if (endTime && !startTime) return { error: "Enter the start time too, or leave the end time empty." };

  const startsAt = fromNepalTime(startDate, startTime);
  const endsAt = endDate ? fromNepalTime(endDate, endTime) : null;
  if (endsAt && (endDate < startDate || (endTime && parseStoredEventDate(endsAt) <= parseStoredEventDate(startsAt)))) {
    return { error: "The event cannot end before it starts." };
  }

  const registrationUrl = oneLine(formData.get("registrationUrl"));
  if (registrationUrl && !httpsUrl(registrationUrl)) {
    return { error: "Enter the registration link as a full https:// address." };
  }

  const coverRaw = String(formData.get("coverId") ?? "none");
  let coverId: number | null = null;
  if (coverRaw !== "none" && coverRaw !== "") {
    coverId = Number(coverRaw);
    if (!Number.isInteger(coverId)) return { error: "Choose the cover image from the list." };
    const cover = await prisma.media.findUnique({ where: { id: coverId }, select: { mimeType: true } });
    if (!cover) return { error: "The chosen cover image no longer exists. Reload the page." };
    if (!cover.mimeType.startsWith("image/")) return { error: "The cover must be an image." };
  }

  return {
    title,
    slug,
    summary: summary || null,
    description: description || null,
    format,
    venue: venue || null,
    startsAt,
    startTimeSet: Boolean(startTime),
    // An end on the start day with no end time adds nothing: the event lasts that day.
    endsAt: endDate === startDate && !endTime ? null : endsAt,
    endTimeSet: Boolean(endTime),
    registrationUrl: registrationUrl || null,
    coverId,
  };
}

const same = (a: unknown, b: unknown) =>
  (a ?? null) === (b ?? null);

async function audit(adminId: number, action: "CREATE" | "UPDATE" | "DELETE", id: number, details: string) {
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId, action, entity: "Event", entityId: String(id), details, ipAddress });
}

/** Refreshes the website only if the event is on it. */
function afterChange(published: boolean) {
  if (published) updateTag(EVENTS_TAG);
  refresh();
}

const readId = (formData: FormData) => {
  const id = Number(formData.get("id"));
  return Number.isInteger(id) ? id : null;
};

// ---------------------------------------------------------------------------
// The event
// ---------------------------------------------------------------------------

export async function createEvent(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const fields = await readFields(formData, null);
  if ("error" in fields) return fields;

  const now = formatStoredEventDate(Date.now());
  const created = await prisma.event.create({ data: { ...fields, isPublished: false, createdAt: now, updatedAt: now } });
  await audit(admin.id, "CREATE", created.id, `Draft: ${created.title}`);

  refresh();
  redirect(`/admin/events/${created.id}?created=1`);
}

export async function updateEvent(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return { error: "Unknown event." };
  const current = await prisma.event.findUnique({ where: { id } });
  if (!current) return { error: "This event no longer exists. Reload the page." };

  const fields = await readFields(formData, id);
  if ("error" in fields) return fields;

  const changes = (Object.keys(fields) as (keyof Fields)[]).filter((key) => !same(current[key], fields[key]));
  if (changes.length === 0) return { ok: true, message: "No changes to save." };

  await prisma.event.update({ where: { id }, data: { ...fields, updatedAt: formatStoredEventDate(Date.now()) } });
  await audit(admin.id, "UPDATE", id, `Changed: ${changes.join(", ")}`);

  afterChange(current.isPublished);
  return {
    ok: true,
    message: current.isPublished ? "Saved. The website is updated." : "Saved. This is still a draft: publish it to show it on the website.",
  };
}

export async function setEventPublished(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return { error: "Unknown event." };
  const publish = formData.get("publish") === "1";

  const current = await prisma.event.findUnique({ where: { id }, select: { isPublished: true } });
  if (!current) return { error: "This event no longer exists. Reload the page." };
  if (current.isPublished === publish) {
    return { ok: true, message: publish ? "It is already published." : "It is already a draft." };
  }

  await prisma.event.update({
    where: { id },
    data: { isPublished: publish, updatedAt: formatStoredEventDate(Date.now()), ...(publish ? { publishedAt: formatStoredEventDate(Date.now()) } : {}) },
  });
  await audit(admin.id, "UPDATE", id, publish ? "Published" : "Unpublished");

  afterChange(true);
  return {
    ok: true,
    message: publish ? "Published. It now appears on the website." : "Unpublished. It no longer appears on the website.",
  };
}

/** Deletes an event with its photo and resource lists. The files stay in Media. */
export async function deleteEvent(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return;

  const current = await prisma.event.findUnique({ where: { id }, select: { title: true, isPublished: true } });
  if (!current) redirect("/admin/events");

  await prisma.event.deleteMany({ where: { id } });
  await audit(admin.id, "DELETE", id, `Deleted ${current.title}`);

  afterChange(current.isPublished);
  redirect("/admin/events?deleted=1");
}
