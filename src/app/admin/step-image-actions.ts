"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { stepImageKey } from "@/lib/admin/step-images";
import type { SaveState } from "./content-actions";

export async function saveStepImage(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const step = await prisma.homeStep.findUnique({ where: { id: Number(formData.get("id")) } });
  if (!step) return { error: "This step no longer exists. Reload the page." };

  const key = stepImageKey(step.key);
  const choice = String(formData.get("media") ?? "");

  if (choice === "icon") {
    await prisma.siteContent.deleteMany({ where: { key } });
  } else {
    const media = await prisma.media.findUnique({ where: { id: Number(choice) } });
    if (!media) return { error: "This image no longer exists. Reload the page." };
    if (!media.mimeType.startsWith("image/")) return { error: "Choose an image, not a document." };
    await prisma.siteContent.upsert({
      where: { key },
      create: { key, title: `Step image: ${step.title}`, content: String(media.id) },
      update: { content: String(media.id) },
    });
  }

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: key, details: choice === "icon" ? "Drawn icon" : `Media ${choice}`, ipAddress });

  updateTag(CACHE_TAGS.homeSteps);
  updateTag(CACHE_TAGS.siteContent);
  refresh();
  return { ok: true, message: "Saved. The step image is updated." };
}
