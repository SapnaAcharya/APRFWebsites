import "server-only";

import { prisma } from "@/app/lib/prisma";
import { parseStoredEventDate, toNepalParts } from "@/lib/content/events";

/*
 * Content Library: every record the admin manages, in one searchable list.
 * Never cached. Edit links point at each record's own admin screen.
 */

export const LIBRARY_TYPES = [
  { value: "publication", label: "Publications" },
  { value: "project", label: "Projects" },
  { value: "event", label: "Events" },
  { value: "person", label: "People" },
] as const;
export type LibraryType = (typeof LIBRARY_TYPES)[number]["value"];

export type LibraryItem = {
  key: string;
  type: LibraryType;
  title: string;
  detail: string;
  published: boolean;
  updatedAt: Date | string;
  edit: string;
  view: string | null;
};

export async function getContentLibrary(): Promise<LibraryItem[]> {
  const [publications, projects, events, people] = await Promise.all([
    prisma.publication.findMany({ select: { id: true, title: true, slug: true, category: true, isPublished: true, updatedAt: true } }),
    prisma.project.findMany({ select: { id: true, title: true, slug: true, status: true, isPublished: true, updatedAt: true } }),
    prisma.event.findMany({ select: { id: true, title: true, slug: true, startsAt: true, isPublished: true, updatedAt: true } }),
    prisma.teamMember.findMany({ select: { id: true, name: true, designation: true, category: true, isActive: true, updatedAt: true } }),
  ]);

  const words = (value: string) => value.toLowerCase().replace(/[-_]/g, " ");
  const items: LibraryItem[] = [
    ...publications.map((r): LibraryItem => ({
      key: `publication-${r.id}`,
      type: "publication",
      title: r.title,
      detail: words(r.category),
      published: r.isPublished,
      updatedAt: r.updatedAt,
      edit: `/admin/publications/${r.id}`,
      view: r.isPublished ? `/publications/${r.slug}` : null,
    })),
    ...projects.map((r): LibraryItem => ({
      key: `project-${r.id}`,
      type: "project",
      title: r.title,
      detail: words(r.status),
      published: r.isPublished,
      updatedAt: r.updatedAt,
      edit: `/admin/projects/${r.id}`,
      view: r.isPublished ? `/projects/${r.slug}` : null,
    })),
    ...events.map((r): LibraryItem => ({
      key: `event-${r.id}`,
      type: "event",
      title: r.title,
      detail: toNepalParts(r.startsAt).date,
      published: r.isPublished,
      updatedAt: r.updatedAt,
      edit: `/admin/events/${r.id}`,
      view: r.isPublished ? `/events/${r.slug}` : null,
    })),
    ...people.map((r): LibraryItem => ({
      key: `person-${r.id}`,
      type: "person",
      title: r.name,
      detail: `${r.designation} · ${r.category === "EXPERT" ? "team of experts" : "advisory board"}`,
      published: r.isActive,
      updatedAt: r.updatedAt,
      edit: `/admin/people/${r.id}`,
      view: null,
    })),
  ];
  const timestamp = (value: Date | string) => value instanceof Date ? value.getTime() : parseStoredEventDate(value);
  return items.sort((a, b) => timestamp(b.updatedAt) - timestamp(a.updatedAt));
}
