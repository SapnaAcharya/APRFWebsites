"use server";

import { updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import type { SaveState } from "./content-actions";

const EDITABLE_DOMAIN_SLUGS = new Set(["economic", "social", "environmental"]);

/* The card's topics: one per line, stored in SiteContent
   "home.research.topics.<slug>". Left empty, the homepage shows the
   domain's research area titles (Admin → Research areas). */

export async function saveResearchDomain(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const slug = String(formData.get("slug") ?? "");
  if (!EDITABLE_DOMAIN_SLUGS.has(slug)) return { error: "Unknown research domain." };

  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (!title) return { error: "The card title cannot be empty." };
  if (title.length > 120) return { error: "The card title is too long (maximum 120 characters)." };
  if (!description) return { error: "The description cannot be empty." };
  const topics = String(formData.get("topics") ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (topics.length > 12) return { error: "Use at most 12 topics." };
  if (topics.some((topic) => topic.length > 60)) return { error: "Each topic can be at most 60 characters." };
  if (description.length > 1200) return { error: "The description is too long (maximum 1,200 characters)." };

  const domain = await prisma.researchDomain.findUnique({ where: { slug } });
  if (!domain) return { error: "This research domain is missing. Run the database seed, then reload." };

  await prisma.researchDomain.update({ where: { id: domain.id }, data: { title, description } });

  const topicsKey = `home.research.topics.${slug}`;
  if (topics.length === 0) {
    await prisma.siteContent.deleteMany({ where: { key: topicsKey } });
  } else {
    await prisma.siteContent.upsert({
      where: { key: topicsKey },
      create: { key: topicsKey, title: `Homepage topics: ${title}`, content: topics.join("\n") },
      update: { content: topics.join("\n") },
    });
  }

  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "UPDATE",
    entity: "ResearchDomain",
    entityId: slug,
    details: "Updated homepage research card",
    ipAddress,
  });

  updateTag(CACHE_TAGS.researchDomains);
  updateTag(CACHE_TAGS.siteContent);
  return { ok: true, message: "Saved. The homepage research card is updated." };
}
