import "server-only";

import { prisma } from "@/app/lib/prisma";

/* Contact form messages for the admin inbox. Never cached. */

export const MESSAGE_STATUSES = ["NEW", "READ", "ARCHIVED"] as const;
export type MessageStatus = (typeof MESSAGE_STATUSES)[number];

export const isMessageStatus = (value: unknown): value is MessageStatus =>
  typeof value === "string" && (MESSAGE_STATUSES as readonly string[]).includes(value);

/** "new" | "read" | "archived" | "all" from the URL → a status filter. */
export function parseStatusFilter(value: string | string[] | undefined): MessageStatus | "ALL" {
  const upper = (Array.isArray(value) ? value[0] : value)?.toUpperCase();
  return upper === "ALL" ? "ALL" : isMessageStatus(upper) ? upper : "NEW";
}

export async function countNewMessages(): Promise<number> {
  return prisma.contactMessage.count({ where: { status: "NEW" } });
}

export async function getMessageCounts(): Promise<Record<MessageStatus | "ALL", number>> {
  const groups = await prisma.contactMessage.groupBy({ by: ["status"], _count: true });
  const counts = { NEW: 0, READ: 0, ARCHIVED: 0, ALL: 0 };
  for (const g of groups) {
    if (isMessageStatus(g.status)) counts[g.status] = g._count;
    counts.ALL += g._count;
  }
  return counts;
}

export async function getMessages(filter: MessageStatus | "ALL") {
  return prisma.contactMessage.findMany({
    where: filter === "ALL" ? {} : { status: filter },
    orderBy: { createdAt: "desc" },
    take: 200,
  });
}
