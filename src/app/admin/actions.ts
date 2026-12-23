"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/app/lib/prisma";
import { createSession, destroySession, getCurrentAdmin } from "@/lib/auth/session";
import { getClientInfo, isLoginBlocked, logAudit, recordLoginAttempt } from "@/lib/auth/security";

export type LoginState = { error?: string; email?: string } | undefined;

const GENERIC_ERROR = "The email or password is incorrect.";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Compared against when the email is unknown, so a wrong email takes as long
   as a wrong password and does not reveal which accounts exist. */
let dummyHash: string | undefined;
const getDummyHash = () => (dummyHash ??= bcrypt.hashSync("aprf-no-such-account", 12));

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return { error: "Enter a valid email address.", email };
  }
  if (!password || password.length > 200) {
    return { error: "Enter your password.", email };
  }

  const client = await getClientInfo();

  if (await isLoginBlocked(email, client.ipAddress)) {
    return { error: "Too many failed attempts. Please wait 15 minutes and try again.", email };
  }

  const admin = await prisma.admin.findUnique({ where: { email } });
  const passwordOk = await bcrypt.compare(password, admin?.passwordHash ?? getDummyHash());

  if (!admin || !passwordOk || !admin.isActive) {
    await recordLoginAttempt(email, client.ipAddress, false);
    return { error: GENERIC_ERROR, email };
  }

  try {
    await createSession(admin.id, client);
  } catch (error) {
    console.error("[auth] could not start a session", error);
    // TEMPORARY: shows the real error on the page. Remove after debugging.
    const detail = error instanceof Error ? error.message.slice(-300) : String(error);
    return { error: `Session error: ${detail}`, email };
  }

  await recordLoginAttempt(email, client.ipAddress, true);
  await prisma.admin.update({ where: { id: admin.id }, data: { lastLoginAt: new Date() } });
  await logAudit({ adminId: admin.id, action: "LOGIN", entity: "Admin", entityId: String(admin.id), ipAddress: client.ipAddress });

  redirect("/admin");
}

export async function logout(): Promise<void> {
  const admin = await getCurrentAdmin();
  if (admin) {
    const client = await getClientInfo();
    await logAudit({ adminId: admin.id, action: "LOGOUT", entity: "Admin", entityId: String(admin.id), ipAddress: client.ipAddress });
  }
  await destroySession();
  redirect("/admin/login");
}