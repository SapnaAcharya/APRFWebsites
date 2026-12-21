import "server-only";

import { prisma } from "@/app/lib/prisma";

/** Figures shown beside sidebar links: new messages and unpublished drafts. */
export async function getNavCounts() {
  const [messages, publications, projects, events] = await Promise.all([
    prisma.contactMessage.count({ where: { status: "NEW" } }),
    prisma.publication.count({ where: { isPublished: false } }),
    prisma.project.count({ where: { isPublished: false } }),
    prisma.event.count({ where: { isPublished: false } }),
  ]);
  return {
    messages,
    drafts: { publications, projects, events },
    /* the figure behind each sidebar badge (see `badge.source` in app/admin/modules.ts) */
    bySource: { messages, publications, projects, events },
  };
}
