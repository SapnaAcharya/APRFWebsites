import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { CACHE_TAGS } from "@/lib/db/queries";
import {
  eventStatus,
  isEventFormat,
  nextStatusChange,
  storedEventDateToIso,
  type EventFormat,
  type EventStatus,
} from "@/lib/content/events";

/*
 * Public reads of the events added in Admin › Events. Only published
 * events are returned.
 *
 * Upcoming or past depends on the clock, so these reads are not cached
 * "for ever" like the other pages: each one refreshes at the next moment
 * an event starts or ends (at least once an hour, at most once a minute).
 * The first visit after that moment may still see the earlier state; the
 * page is rebuilt in the background for the next visitor.
 * Admin changes refresh them straight away (EVENTS_TAG).
 */

export const EVENTS_TAG = "events";

export const eventPath = (slug: string) => `/events/${slug}`;

/** Refresh in time for the next start or end, between 1 minute and 1 hour from now. */
function lifetimeUntil(next: number | null, now: number) {
  const seconds = next === null ? 3600 : Math.ceil((next - now) / 1000) + 5;
  const revalidate = Math.min(3600, Math.max(60, seconds));
  return { stale: 60, revalidate, expire: 60 * 60 * 24 * 30 };
}

export type EventImage = { path: string; alt: string; width: number | null; height: number | null };

/** What an event card shows. Dates as ISO strings. */
export type PublicEvent = {
  id: number;
  slug: string;
  href: string;
  title: string;
  summary: string | null;
  format: EventFormat;
  venue: string | null;
  startsAt: string;
  startTimeSet: boolean;
  endsAt: string | null;
  endTimeSet: boolean;
  registrationUrl: string | null;
  cover: EventImage | null;
  photoCount: number;
  resourceCount: number;
  status: EventStatus;
};

export type EventResourceLink = { label: string; href: string; isFile: boolean; size: number | null };

export type PublicEventDetail = PublicEvent & {
  description: string | null;
  photos: EventImage[];
  resources: EventResourceLink[];
};

const image = (m: { path: string; altText: string | null; width: number | null; height: number | null; mimeType: string } | null) =>
  m && m.mimeType.startsWith("image/") ? { path: m.path, alt: m.altText ?? "", width: m.width, height: m.height } : null;

const mediaSelect = { path: true, altText: true, width: true, height: true, mimeType: true } as const;

type CardRow = {
  id: number;
  slug: string;
  title: string;
  summary: string | null;
  format: string;
  venue: string | null;
  startsAt: string;
  startTimeSet: boolean;
  endsAt: string | null;
  endTimeSet: boolean;
  registrationUrl: string | null;
  cover: { path: string; altText: string | null; width: number | null; height: number | null; mimeType: string } | null;
  _count: { photos: number; resources: number };
};

const cardSelect = {
  id: true,
  slug: true,
  title: true,
  summary: true,
  format: true,
  venue: true,
  startsAt: true,
  startTimeSet: true,
  endsAt: true,
  endTimeSet: true,
  registrationUrl: true,
  cover: { select: mediaSelect },
  _count: { select: { photos: true, resources: true } },
} as const;

function toCard(row: CardRow, now: number): PublicEvent {
  const timing = {
    startsAt: storedEventDateToIso(row.startsAt),
    startTimeSet: row.startTimeSet,
    endsAt: row.endsAt ? storedEventDateToIso(row.endsAt) : null,
    endTimeSet: row.endTimeSet,
  };
  return {
    id: row.id,
    slug: row.slug,
    href: eventPath(row.slug),
    title: row.title,
    summary: row.summary,
    format: isEventFormat(row.format) ? row.format : "IN_PERSON",
    venue: row.venue,
    ...timing,
    registrationUrl: row.registrationUrl,
    cover: image(row.cover),
    photoCount: row._count.photos,
    resourceCount: row._count.resources,
    status: eventStatus(timing, now),
  };
}

/**
 * Published events, split by the clock: upcoming (including those
 * happening now), soonest first; and past, newest first.
 */
export async function getEventProgramme(): Promise<{ upcoming: PublicEvent[]; past: PublicEvent[] }> {
  "use cache";
  cacheTag(EVENTS_TAG, CACHE_TAGS.media);

  const rows = await prisma.event.findMany({ where: { isPublished: true }, select: cardSelect });
  const now = Date.now();
  const events = rows.map((row) => toCard(row, now));

  const changes = events.map((e) => nextStatusChange(e, now)).filter((t): t is number => t !== null);
  cacheLife(lifetimeUntil(changes.length ? Math.min(...changes) : null, now));

  const byStart = (a: PublicEvent, b: PublicEvent) => a.startsAt.localeCompare(b.startsAt);
  return {
    upcoming: events.filter((e) => e.status !== "past").sort(byStart),
    past: events.filter((e) => e.status === "past").sort((a, b) => byStart(b, a)),
  };
}

/** One published event with its photos and resources, or null. */
export async function getEventBySlug(slug: string): Promise<PublicEventDetail | null> {
  "use cache";
  cacheTag(EVENTS_TAG, CACHE_TAGS.media);

  const row = await prisma.event.findFirst({
    where: { slug, isPublished: true },
    select: {
      ...cardSelect,
      description: true,
      photos: { orderBy: { sortOrder: "asc" }, select: { media: { select: mediaSelect } } },
      resources: {
        orderBy: { sortOrder: "asc" },
        select: { label: true, url: true, file: { select: { path: true, size: true, mimeType: true } } },
      },
    },
  });
  const now = Date.now();
  if (!row) {
    cacheLife("max");
    return null;
  }

  const card = toCard(row, now);
  cacheLife(lifetimeUntil(nextStatusChange(card, now), now));

  return {
    ...card,
    description: row.description,
    photos: row.photos.map((p) => image(p.media)).filter((p): p is EventImage => p !== null),
    resources: row.resources.flatMap((r): EventResourceLink[] => {
      if (r.file && r.file.mimeType === "application/pdf") {
        return [{ label: r.label, href: r.file.path, isFile: true, size: r.file.size }];
      }
      return r.url ? [{ label: r.label, href: r.url, isFile: false, size: null }] : [];
    }),
  };
}

/** Addresses of every published event, for prerendering their pages. */
export async function getPublishedEventSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  cacheTag(EVENTS_TAG);

  const rows = await prisma.event.findMany({ where: { isPublished: true }, select: { slug: true } });
  return rows.map((row) => row.slug);
}
