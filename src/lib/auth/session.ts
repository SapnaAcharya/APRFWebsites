import "server-only";

import { createHmac, randomBytes } from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/app/lib/prisma";

/*
 * Admin sessions.
 *
 * - The browser cookie holds a random token. The database stores only an
 *   HMAC of it (keyed with SESSION_SECRET), so a copy of the database alone
 *   cannot be used to log in.
 * - Every admin page and server action must call requireAdmin() itself.
 *   The proxy (src/proxy.ts) is only a quick first check.
 */

export const SESSION_COOKIE = "aprf_admin_session";
const SESSION_HOURS = 8;
/** Only write "last used" at most this often, to avoid a write per request. */
const TOUCH_AFTER_MS = 5 * 60 * 1000;

export type CurrentAdmin = {
  id: number;
  name: string;
  email: string;
  role: string;
};

function sessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET is missing or shorter than 32 characters. Set it in .env.local.");
  }
  return secret;
}

function hashToken(token: string): string {
  return createHmac("sha256", sessionSecret()).update(token).digest("hex");
}

/** Starts a session for an admin who has just logged in. */
export async function createSession(
  adminId: number,
  client: { ipAddress: string | null; userAgent: string | null },
): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_HOURS * 60 * 60 * 1000);

  // Tidy up this admin's expired sessions.
  await prisma.session.deleteMany({ where: { adminId, expiresAt: { lt: new Date() } } });

  await prisma.session.create({
    data: {
      tokenHash: hashToken(token),
      adminId,
      expiresAt,
      ipAddress: client.ipAddress,
      userAgent: client.userAgent,
    },
  });

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

/**
 * The logged-in admin, or null. Checks the cookie, the stored session, its
 * expiry and that the account is still active. Read once per request.
 */
export const getCurrentAdmin = cache(async (): Promise<CurrentAdmin | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return adminForToken(token);
});

/**
 * The admin that owns a session cookie value, or null. Also used by the proxy
 * (src/proxy.ts), which cannot call cookies(), so a request with a forged or
 * expired cookie is refused with a real redirect before any page renders.
 */
export async function adminForToken(token: string | undefined): Promise<CurrentAdmin | null> {
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { admin: true },
  });
  if (!session) return null;

  const now = Date.now();
  if (session.expiresAt.getTime() <= now || !session.admin.isActive) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => undefined);
    return null;
  }

  if (now - session.lastUsedAt.getTime() > TOUCH_AFTER_MS) {
    await prisma.session
      .update({ where: { id: session.id }, data: { lastUsedAt: new Date(now) } })
      .catch(() => undefined);
  }

  const { id, name, email, role } = session.admin;
  return { id, name, email, role };
}

/** The logged-in admin; anyone else is sent to the login page. */
export async function requireAdmin(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** The logged-in super admin; other admins are sent to the dashboard. */
export async function requireSuperAdmin(): Promise<CurrentAdmin> {
  const admin = await requireAdmin();
  if (admin.role !== "SUPER_ADMIN") redirect("/admin");
  return admin;
}

/** Ends every session of an admin except the current one (after a password change). */
export async function endOtherSessions(adminId: number): Promise<void> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  await prisma.session.deleteMany({
    where: { adminId, ...(token ? { NOT: { tokenHash: hashToken(token) } } : {}) },
  });
}

/** Ends the current session (server-side and in the browser). */
export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) {
    await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
  }
  store.delete(SESSION_COOKIE);
}
