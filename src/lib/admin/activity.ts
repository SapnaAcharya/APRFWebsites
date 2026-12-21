import "server-only";

import { prisma } from "@/app/lib/prisma";

/** The audit log for Admin → Activity Logs (uncached, newest first). */

export const ACTIVITY_ACTIONS = ["CREATE", "UPDATE", "DELETE", "LOGIN", "LOGOUT"] as const;
export type ActivityAction = (typeof ACTIVITY_ACTIONS)[number];
export const ACTIVITY_PAGE_SIZE = 50;

export type ActivityFilter = { action: ActivityAction | null; entity: string | null; page: number };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

/** Reads ?action=, ?entity= and ?page= safely. */
export function parseActivityFilter(query: Record<string, string | string[] | undefined>): ActivityFilter {
  const action = one(query.action).toUpperCase();
  const entity = one(query.entity).trim();
  const page = Number(one(query.page));
  return {
    action: (ACTIVITY_ACTIONS as readonly string[]).includes(action) ? (action as ActivityAction) : null,
    entity: /^[A-Za-z]{1,40}$/.test(entity) ? entity : null,
    page: Number.isInteger(page) && page > 1 && page < 100000 ? page : 1,
  };
}

export async function getActivity(filter: ActivityFilter) {
  const where = {
    ...(filter.action ? { action: filter.action } : {}),
    ...(filter.entity ? { entity: filter.entity } : {}),
  };
  const [total, rows, entities] = await Promise.all([
    prisma.auditLog.count({ where }),
    prisma.auditLog.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      skip: (filter.page - 1) * ACTIVITY_PAGE_SIZE,
      take: ACTIVITY_PAGE_SIZE,
      select: {
        id: true,
        action: true,
        entity: true,
        entityId: true,
        details: true,
        ipAddress: true,
        createdAt: true,
        admin: { select: { name: true, email: true } },
      },
    }),
    prisma.auditLog.findMany({ distinct: ["entity"], select: { entity: true }, orderBy: { entity: "asc" } }),
  ]);
  return { total, rows, entities: entities.map((e) => e.entity), pages: Math.max(1, Math.ceil(total / ACTIVITY_PAGE_SIZE)) };
}
