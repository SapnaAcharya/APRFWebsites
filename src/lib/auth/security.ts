import "server-only";

import { headers } from "next/headers";
import { prisma } from "@/app/lib/prisma";

/*
 * Login rate limiting, request details and the audit log.
 */

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES_PER_EMAIL = 5;
const MAX_FAILURES_PER_IP = 20;

/** IP address and browser of the current request (best effort). */
export async function getClientInfo(): Promise<{ ipAddress: string | null; userAgent: string | null }> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ipAddress = (forwarded || h.get("x-real-ip") || "").slice(0, 64) || null;
  const userAgent = (h.get("user-agent") || "").slice(0, 255) || null;
  return { ipAddress, userAgent };
}

/** True when there have been too many failed logins recently. */
export async function isLoginBlocked(email: string, ipAddress: string | null): Promise<boolean> {
  const since = new Date(Date.now() - WINDOW_MS);

  const byEmail = await prisma.loginAttempt.count({
    where: { email, success: false, createdAt: { gte: since } },
  });
  if (byEmail >= MAX_FAILURES_PER_EMAIL) return true;

  if (ipAddress) {
    const byIp = await prisma.loginAttempt.count({
      where: { ipAddress, success: false, createdAt: { gte: since } },
    });
    if (byIp >= MAX_FAILURES_PER_IP) return true;
  }
  return false;
}

export async function recordLoginAttempt(
  email: string,
  ipAddress: string | null,
  success: boolean,
): Promise<void> {
  await prisma.loginAttempt.create({ data: { email, ipAddress, success } });
}

/** Writes one entry to the audit log. Never throws. */
export async function logAudit(entry: {
  adminId: number | null;
  action: "CREATE" | "UPDATE" | "DELETE" | "LOGIN" | "LOGOUT";
  entity: string;
  entityId?: string;
  details?: string;
  ipAddress?: string | null;
}): Promise<void> {
  await prisma.auditLog
    .create({
      data: {
        adminId: entry.adminId,
        action: entry.action,
        entity: entry.entity,
        entityId: entry.entityId,
        details: entry.details,
        ipAddress: entry.ipAddress ?? null,
      },
    })
    .catch((error: unknown) => console.error("[audit] could not write entry", error));
}
