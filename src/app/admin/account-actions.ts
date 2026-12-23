"use server";

import bcrypt from "bcryptjs";
import { refresh } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { endOtherSessions, requireAdmin, requireSuperAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import type { SaveState } from "./content-actions";

/*
 * My account (every admin) and Admin users (super admins only).
 * Passwords: 12 to 200 characters, stored only as a bcrypt hash.
 * The last active super admin can never be removed, demoted or switched off,
 * so the site always keeps someone who can manage the accounts.
 */

const PASSWORD_MIN = 12;
const PASSWORD_MAX = 200;
const NAME_MAX = 80;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLES = ["SUPER_ADMIN", "EDITOR"] as const;

const oneLine = (v: FormDataEntryValue | null) => String(v ?? "").replace(/\s+/g, " ").trim();

function checkPassword(password: string, confirm: string): string | null {
  if (password.length < PASSWORD_MIN) return `The new password must be at least ${PASSWORD_MIN} characters.`;
  if (password.length > PASSWORD_MAX) return "The new password is too long.";
  if (password !== confirm) return "The two new passwords do not match.";
  return null;
}

async function audit(adminId: number, action: "CREATE" | "UPDATE", entityId: number, details: string) {
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId, action, entity: "Admin", entityId: String(entityId), details, ipAddress });
}

async function otherActiveSuperAdmins(exceptId: number) {
  return prisma.admin.count({ where: { role: "SUPER_ADMIN", isActive: true, NOT: { id: exceptId } } });
}

/* ---------- My account ---------- */

export async function saveMyName(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const name = oneLine(formData.get("name"));
  if (!name) return { error: "Enter your name." };
  if (name.length > NAME_MAX) return { error: `The name is too long (most ${NAME_MAX} characters).` };
  await prisma.admin.update({ where: { id: admin.id }, data: { name } });
  await audit(admin.id, "UPDATE", admin.id, "Changed own name");
  refresh();
  return { ok: true, message: "Saved." };
}

export async function changeMyPassword(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  const row = await prisma.admin.findUnique({ where: { id: admin.id }, select: { passwordHash: true } });
  if (!row || !(await bcrypt.compare(current, row.passwordHash))) return { error: "Your current password is not correct." };
  const error = checkPassword(next, confirm);
  if (error) return { error };
  if (next === current) return { error: "Choose a password different from the current one." };

  await prisma.admin.update({ where: { id: admin.id }, data: { passwordHash: await bcrypt.hash(next, 12) } });
  await endOtherSessions(admin.id);
  await audit(admin.id, "UPDATE", admin.id, "Changed own password");
  return { ok: true, message: "Password changed. You stay signed in here; other devices are signed out." };
}

/* ---------- Admin users (super admins) ---------- */

export async function addAdmin(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireSuperAdmin();
  const name = oneLine(formData.get("name"));
  const email = oneLine(formData.get("email")).toLowerCase();
  const role = String(formData.get("role") ?? "EDITOR");
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (!name || name.length > NAME_MAX) return { error: "Enter the person's name." };
  if (!EMAIL_PATTERN.test(email) || email.length > 254) return { error: "Enter a valid email address." };
  if (!(ROLES as readonly string[]).includes(role)) return { error: "Choose a role." };
  const error = checkPassword(password, confirm);
  if (error) return { error };
  if (await prisma.admin.findUnique({ where: { email } })) return { error: "An admin with this email already exists." };

  const created = await prisma.admin.create({
    data: { name, email, role, passwordHash: await bcrypt.hash(password, 12) },
  });
  await audit(admin.id, "CREATE", created.id, `Added admin user ${name} (${role === "SUPER_ADMIN" ? "super admin" : "editor"})`);
  refresh();
  return { ok: true, message: `${name} can now sign in with ${email} and the password you set. Ask them to change it in My account.` };
}

export async function setAdminRole(formData: FormData): Promise<void> {
  const admin = await requireSuperAdmin();
  const id = Number(formData.get("id"));
  const role = String(formData.get("role") ?? "");
  if (!Number.isInteger(id) || id === admin.id || !(ROLES as readonly string[]).includes(role)) return;
  const target = await prisma.admin.findUnique({ where: { id }, select: { name: true, role: true } });
  if (!target || target.role === role) return;
  if (target.role === "SUPER_ADMIN" && (await otherActiveSuperAdmins(id)) === 0) return;
  await prisma.admin.update({ where: { id }, data: { role } });
  await audit(admin.id, "UPDATE", id, `Made ${target.name} ${role === "SUPER_ADMIN" ? "a super admin" : "an editor"}`);
  refresh();
}

export async function setAdminActive(formData: FormData): Promise<void> {
  const admin = await requireSuperAdmin();
  const id = Number(formData.get("id"));
  const active = formData.get("active") === "1";
  if (!Number.isInteger(id) || id === admin.id) return;
  const target = await prisma.admin.findUnique({ where: { id }, select: { name: true, role: true } });
  if (!target) return;
  if (!active && target.role === "SUPER_ADMIN" && (await otherActiveSuperAdmins(id)) === 0) return;
  await prisma.admin.update({ where: { id }, data: { isActive: active } });
  if (!active) await prisma.session.deleteMany({ where: { adminId: id } });
  await audit(admin.id, "UPDATE", id, `${active ? "Turned on" : "Turned off"} sign-in for ${target.name}`);
  refresh();
}

export async function resetAdminPassword(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireSuperAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id === admin.id) return { error: "Change your own password in My account." };
  const password = String(formData.get("password") ?? "");
  const error = checkPassword(password, String(formData.get("confirm") ?? ""));
  if (error) return { error };
  const target = await prisma.admin.findUnique({ where: { id }, select: { name: true } });
  if (!target) return { error: "This account no longer exists." };
  await prisma.admin.update({ where: { id }, data: { passwordHash: await bcrypt.hash(password, 12) } });
  await prisma.session.deleteMany({ where: { adminId: id } });
  await audit(admin.id, "UPDATE", id, `Set a new password for ${target.name}`);
  return { ok: true, message: `New password set for ${target.name}. Give it to them privately.` };
}
