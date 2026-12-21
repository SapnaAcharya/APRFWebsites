"use server";

import { prisma } from "@/app/lib/prisma";
import { getClientInfo } from "@/lib/auth/security";
import { validateContact, type ContactErrors, type ContactFields } from "@/lib/content/contact";

export type ContactResult =
  | { ok: true }
  | { ok: false; errors?: ContactErrors; message?: string };

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_IP = 5;
const MAX_PER_EMAIL = 3;

/**
 * Saves a contact form message. Everything is checked again here: the
 * browser checks are only for convenience.
 */
export async function submitContactMessage(input: ContactFields & { website?: string }): Promise<ContactResult> {
  // Honeypot: a hidden field people never see. Bots that fill it in are
  // told "sent" so they do not retry, but nothing is saved.
  if (typeof input?.website === "string" && input.website.trim() !== "") {
    return { ok: true };
  }

  const data: ContactFields = {
    name: String(input?.name ?? ""),
    email: String(input?.email ?? ""),
    subject: String(input?.subject ?? ""),
    inquiryType: String(input?.inquiryType ?? ""),
    message: String(input?.message ?? ""),
    consent: input?.consent === true,
  };

  const errors = validateContact(data);
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const email = data.email.trim().toLowerCase();
  const { ipAddress } = await getClientInfo();
  const since = new Date(Date.now() - WINDOW_MS);

  const [fromIp, fromEmail] = await Promise.all([
    ipAddress ? prisma.contactMessage.count({ where: { ipAddress, createdAt: { gte: since } } }) : 0,
    prisma.contactMessage.count({ where: { email, createdAt: { gte: since } } }),
  ]);
  if (fromIp >= MAX_PER_IP || fromEmail >= MAX_PER_EMAIL) {
    return { ok: false, message: "You have sent several messages recently. Please try again in an hour." };
  }

  try {
    await prisma.contactMessage.create({
      data: {
        name: data.name.trim(),
        email,
        subject: data.subject.trim(),
        inquiryType: data.inquiryType,
        message: data.message.trim(),
        ipAddress,
      },
    });
  } catch (error) {
    console.error("[contact] could not save message", error);
    return { ok: false, message: "Your message could not be sent. Please try again, or email us directly." };
  }

  return { ok: true };
}
