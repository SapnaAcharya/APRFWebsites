"use server";

import { redirect } from "next/navigation";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { PROJECT_STATUSES, RESERVED_PROJECT_SLUGS } from "@/lib/admin/projects";
import { isResearchAreaOf } from "@/lib/admin/research-areas";
import { isPublicationDomain } from "@/data/publications";
import type { SaveState } from "./content-actions";

const slugify = (value: string) => value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 120).replace(/-+$/g, "");
const oneLine = (value: FormDataEntryValue | null) => String(value ?? "").replace(/\s+/g, " ").trim();
const multiline = (value: FormDataEntryValue | null) => String(value ?? "").replace(/\r\n?/g, "\n").trim();

export async function saveProject(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const idValue = oneLine(formData.get("id"));
  const id = idValue ? Number(idValue) : null;
  if (idValue && (!Number.isInteger(id) || (id ?? 0) < 1)) return { error: "Unknown project." };

  const title = oneLine(formData.get("title"));
  if (!title || title.length > 250) return { error: "Enter a title of 1 to 250 characters." };
  const slug = slugify(oneLine(formData.get("slug")) || title);
  if (!slug) return { error: "Enter a valid project title or web address." };
  const description = multiline(formData.get("description"));
  if (!description || description.length > 5000) return { error: "Enter a description of up to 5,000 characters." };
  const summary = multiline(formData.get("summary"));
  if (summary.length > 1000) return { error: "Summary must be 1,000 characters or fewer." };
  const objectives = multiline(formData.get("objectives"));
  if (objectives.length > 5000) return { error: "Objectives must be 5,000 characters or fewer." };
  const partners = multiline(formData.get("partners"));
  if (partners.length > 2000) return { error: "Partner details must be 2,000 characters or fewer." };
  const domain = oneLine(formData.get("domain"));
  if (domain && !["Economic", "Social", "Environmental"].includes(domain)) return { error: "Choose a valid research domain." };
  const topic = oneLine(formData.get("topic"));
  if (topic) {
    if (!domain) return { error: "Choose the research domain of this research area first." };
    if (!isPublicationDomain(domain) || !(await isResearchAreaOf(domain, topic))) {
      return { error: `"${topic}" is not a research area of the ${domain} domain.` };
    }
  }
  const stageRaw = oneLine(formData.get("stage"));
  const stage = stageRaw ? Number(stageRaw) : null;
  if (stage !== null && (!Number.isInteger(stage) || stage < 1 || stage > 5)) return { error: "Project stage must be from 1 to 5." };
  const status = oneLine(formData.get("status"));
  if (!PROJECT_STATUSES.includes(status as (typeof PROJECT_STATUSES)[number])) return { error: "Choose a valid project status." };
  if (RESERVED_PROJECT_SLUGS.has(slug)) return { error: "This web address is used by a projects page. Choose another." };

  const readDate = (name: string): Date | null | "invalid" => {
    const raw = oneLine(formData.get(name));
    if (!raw) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return "invalid";
    const date = new Date(`${raw}T00:00:00.000Z`);
    return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== raw ? "invalid" : date;
  };
  const startDate = readDate("startDate");
  const endDate = readDate("endDate");
  if (startDate === "invalid" || endDate === "invalid") return { error: "Enter dates in YYYY-MM-DD format." };
  if (startDate && endDate && endDate < startDate) return { error: "The end date must be on or after the start date." };

  const coverIdRaw = oneLine(formData.get("coverId"));
  let coverId: number | null = null;
  if (coverIdRaw) {
    coverId = Number(coverIdRaw);
    if (!Number.isInteger(coverId) || coverId < 1) return { error: "Choose a valid image." };
    const media = await prisma.media.findUnique({ where: { id: coverId }, select: { mimeType: true } });
    if (!media || !media.mimeType.startsWith("image/")) return { error: "The selected image is unavailable. Reload and choose another." };
  }

  const collision = await prisma.project.findUnique({ where: { slug }, select: { id: true } });
  if (collision && collision.id !== id) return { error: "That web address is already used by another project." };
  const isPublished = formData.get("isPublished") === "on";
  const data = {
    title, slug, summary: summary || null, description, objectives: objectives || null,
    domain: domain || null, topic: topic || null,
    // the stage reached only applies while the project is ongoing
    stage: status === "ONGOING" ? stage : null,
    partners: partners || null,
    coverId, status, startDate, endDate, isPublished,
  };

  let savedId: number;
  if (id) {
    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) return { error: "This project no longer exists. Reload the page." };
    // keep the first publication date while it stays published
    const publishedAt = isPublished ? (existing.isPublished ? existing.publishedAt : new Date()) : null;
    await prisma.project.update({ where: { id }, data: { ...data, publishedAt } });
    savedId = id;
  } else {
    const created = await prisma.project.create({ data: { ...data, publishedAt: isPublished ? new Date() : null } });
    savedId = created.id;
  }

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: id ? "UPDATE" : "CREATE", entity: "Project", entityId: String(savedId), details: `${isPublished ? "Published" : "Draft"}: ${title}`, ipAddress });
  if (isPublished || id) updateTag(CACHE_TAGS.projects);
  refresh();
  if (!id) redirect(`/admin/projects/${savedId}?created=1`);
  return { ok: true, message: isPublished ? "Saved. This project appears on the public site." : "Saved as a draft. Publish it to show it on the public site." };
}

export async function deleteProject(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) return;
  const project = await prisma.project.findUnique({ where: { id }, select: { title: true, isPublished: true } });
  if (!project) return;
  await prisma.project.delete({ where: { id } });
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "DELETE", entity: "Project", entityId: String(id), details: `Deleted ${project.title}`, ipAddress });
  if (project.isPublished) updateTag(CACHE_TAGS.projects);
  refresh();
}
