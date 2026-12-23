"use server";

import { refresh } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { isMessageStatus } from "@/lib/admin/messages";

/** Marks a message New, Read or Archived. */
export async function setMessageStatus(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = Number(formData.get("id"));
  const status = formData.get("status");
  if (!Number.isInteger(id) || !isMessageStatus(status)) return;

  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message || message.status === status) return;

  await prisma.contactMessage.update({
    where: { id },
    data: {
      status,
      readAt: status === "NEW" ? null : (message.readAt ?? new Date()),
    },
  });

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "ContactMessage", entityId: String(id), details: `Status: ${status}`, ipAddress });
  refresh();
}

/** Deletes a message permanently. */
export async function deleteMessage(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;

  const deleted = await prisma.contactMessage.deleteMany({ where: { id } });
  if (deleted.count === 0) return;

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "DELETE", entity: "ContactMessage", entityId: String(id), ipAddress });
  refresh();
}
