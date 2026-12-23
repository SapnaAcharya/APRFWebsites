import "server-only";

import { prisma } from "@/app/lib/prisma";
import { parseStoredEventDate } from "@/lib/content/events";

/*
 * Content analytics from the database: what was added each month and what
 * visitors asked through the contact form. (Website visits are not tracked.)
 */

const MONTHS = 12;

export type MonthPoint = { label: string; publications: number; projects: number; events: number; messages: number };

export async function getContentAnalytics() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth() - (MONTHS - 1), 1);
  const created = { where: { createdAt: { gte: start } }, select: { createdAt: true } } as const;

  const [publications, projects, events, messages, byType, byStatus] = await Promise.all([
    prisma.publication.findMany({ ...created, where: { ...created.where, isPublished: true } }),
    prisma.project.findMany({ ...created, where: { ...created.where, isPublished: true } }),
    prisma.event.findMany({ where: { isPublished: true }, select: { createdAt: true } }),
    prisma.contactMessage.findMany(created),
    prisma.contactMessage.groupBy({ by: ["inquiryType"], _count: { _all: true } }),
    prisma.contactMessage.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);

  const months: MonthPoint[] = Array.from({ length: MONTHS }, (_, i) => {
    const d = new Date(start.getFullYear(), start.getMonth() + i, 1);
    return { label: d.toLocaleDateString("en-GB", { month: "short", year: "2-digit" }), publications: 0, projects: 0, events: 0, messages: 0 };
  });
  const bucket = (date: Date) => (date.getFullYear() - start.getFullYear()) * 12 + date.getMonth() - start.getMonth();
  const add = (rows: { createdAt: Date | string }[], field: keyof Omit<MonthPoint, "label">) =>
    rows.forEach((r) => {
      const date = r.createdAt instanceof Date ? r.createdAt : new Date(parseStoredEventDate(r.createdAt));
      const i = bucket(date);
      if (i >= 0 && i < MONTHS) months[i][field]++;
    });
  add(publications, "publications");
  add(projects, "projects");
  add(events, "events");
  add(messages, "messages");

  const rank = (rows: { label: string; n: number }[]) => rows.sort((a, b) => b.n - a.n);
  return {
    months,
    messageTypes: rank(byType.map((r) => ({ label: r.inquiryType || "Not specified", n: r._count._all }))),
    messageStatus: rank(byStatus.map((r) => ({ label: r.status, n: r._count._all }))),
  };
}
