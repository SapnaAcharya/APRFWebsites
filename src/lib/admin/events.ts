import "server-only";

import { prisma } from "@/app/lib/prisma";
import type { AdminResource } from "@/lib/admin/attachments";
import { eventStatus, isEventFormat, parseStoredEventDate, toNepalParts, type EventFormat, type EventStatus } from "@/lib/content/events";

/*
 * Admin-side reads and limits for events (never cached: the admin always
 * sees the current state). Public reads are in src/lib/db/events.ts.
 */

export const MAX_EVENT_TITLE = 200;
export const MAX_EVENT_SUMMARY = 500;
export const MAX_EVENT_DESCRIPTION = 8000;
export const MAX_VENUE = 200;

/** Addresses used by the event pages themselves (folders under src/app/events/). */
export const RESERVED_EVENT_SLUGS = new Set(["upcoming", "past"]);

export type EventListFilter = "ALL" | "UPCOMING" | "PAST" | "DRAFT";

export function parseEventFilter(value: unknown): EventListFilter {
  const v = String(value ?? "").toUpperCase();
  return v === "UPCOMING" || v === "PAST" || v === "DRAFT" ? v : "ALL";
}

export type AdminEventRow = {
  id: number;
  title: string;
  startsAt: string;
  startTimeSet: boolean;
  endsAt: string | null;
  endTimeSet: boolean;
  isPublished: boolean;
  status: EventStatus;
  photoCount: number;
  resourceCount: number;
  slug: string;
  venue: string | null;
  format: string;
  /** cover image path, if one is chosen */
  cover: string | null;
};

/** Every event with its status by the clock; newest start first. */
export async function getAdminEvents(): Promise<AdminEventRow[]> {
  const rows = await prisma.event.findMany({
    select: {
      id: true,
      title: true,
      startsAt: true,
      startTimeSet: true,
      endsAt: true,
      endTimeSet: true,
      isPublished: true,
      slug: true,
      venue: true,
      format: true,
      cover: { select: { path: true, mimeType: true } },
      _count: { select: { photos: true, resources: true } },
    },
  });
  const now = Date.now();
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    startsAt: row.startsAt,
    startTimeSet: row.startTimeSet,
    endsAt: row.endsAt,
    endTimeSet: row.endTimeSet,
    isPublished: row.isPublished,
    status: eventStatus(
      {
        startsAt: row.startsAt,
        startTimeSet: row.startTimeSet,
        endsAt: row.endsAt,
        endTimeSet: row.endTimeSet,
      },
      now,
    ),
    photoCount: row._count.photos,
    resourceCount: row._count.resources,
    slug: row.slug,
    venue: row.venue,
    format: row.format,
    cover: row.cover?.mimeType.startsWith("image/") ? row.cover.path : null,
  })).sort((a, b) => parseStoredEventDate(b.startsAt) - parseStoredEventDate(a.startsAt));
}

export function filterEvents(rows: AdminEventRow[], filter: EventListFilter): AdminEventRow[] {
  if (filter === "DRAFT") return rows.filter((r) => !r.isPublished);
  if (filter === "UPCOMING") return rows.filter((r) => r.status !== "past");
  if (filter === "PAST") return rows.filter((r) => r.status === "past");
  return rows;
}

export type AdminEvent = {
  id: number;
  title: string;
  slug: string;
  summary: string;
  description: string;
  format: EventFormat;
  venue: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  registrationUrl: string;
  coverId: number | null;
  photoIds: number[];
  resources: AdminResource[];
  isPublished: boolean;
  publishedAt: string | null;
  status: EventStatus;
};

/** One event for the edit page, dates split into Nepal date and time. */
export async function getAdminEvent(id: number): Promise<AdminEvent | null> {
  const row = await prisma.event.findUnique({
    where: { id },
    include: {
      photos: { orderBy: { sortOrder: "asc" }, select: { mediaId: true } },
      resources: {
        orderBy: { sortOrder: "asc" },
        select: { id: true, label: true, fileId: true, url: true, file: { select: { originalName: true } } },
      },
    },
  });
  if (!row) return null;

  const start = toNepalParts(row.startsAt);
  const end = row.endsAt ? toNepalParts(row.endsAt) : null;
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    summary: row.summary ?? "",
    description: row.description ?? "",
    format: isEventFormat(row.format) ? row.format : "IN_PERSON",
    venue: row.venue ?? "",
    startDate: start.date,
    startTime: row.startTimeSet ? start.time : "",
    endDate: end?.date ?? "",
    endTime: end && row.endTimeSet ? end.time : "",
    registrationUrl: row.registrationUrl ?? "",
    coverId: row.coverId,
    photoIds: row.photos.map((p) => p.mediaId),
    resources: row.resources.map((r) => ({
      id: r.id,
      label: r.label,
      fileId: r.fileId,
      fileName: r.file?.originalName ?? null,
      url: r.url,
    })),
    isPublished: row.isPublished,
    publishedAt: row.publishedAt,
    status: eventStatus(
      {
        startsAt: row.startsAt,
        startTimeSet: row.startTimeSet,
        endsAt: row.endsAt,
        endTimeSet: row.endTimeSet,
      },
      Date.now(),
    ),
  };
}
