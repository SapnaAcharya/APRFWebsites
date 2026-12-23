import "server-only";

import { prisma } from "@/app/lib/prisma";
import { projectPages } from "@/components/projects/story/projectPages";
import type { AdminResource } from "@/lib/admin/attachments";

export const PROJECT_STATUSES = ["ONGOING", "COMPLETED"] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

/** Addresses used by the project pages themselves (folders under src/app/projects/). */
export const RESERVED_PROJECT_SLUGS = new Set(["ongoing", "completed"]);

/** The 5 stages of "How we work" (default wording of the Ongoing Projects page). */
export const PROJECT_STAGE_NAMES = projectPages.ongoing.workflow.stages.map((s) => s.title);

/** A project's photos and resources, for the admin editors. */
export async function getProjectAttachments(id: number): Promise<{ photoIds: number[]; resources: AdminResource[] }> {
  const [photos, resources] = await Promise.all([
    prisma.projectPhoto.findMany({ where: { projectId: id }, orderBy: { sortOrder: "asc" }, select: { mediaId: true } }),
    prisma.projectResource.findMany({
      where: { projectId: id },
      orderBy: { sortOrder: "asc" },
      select: { id: true, label: true, fileId: true, url: true, file: { select: { originalName: true } } },
    }),
  ]);
  return {
    photoIds: photos.map((p) => p.mediaId),
    resources: resources.map((r) => ({ id: r.id, label: r.label, fileId: r.fileId, fileName: r.file?.originalName ?? null, url: r.url })),
  };
}

export async function getAdminProjects() {
  return prisma.project.findMany({
    orderBy: [{ updatedAt: "desc" }],
    include: { cover: { select: { path: true, mimeType: true } } },
  });
}

export async function getAdminProject(id: number) {
  return prisma.project.findUnique({ where: { id } });
}

export async function getProjectImageChoices() {
  return prisma.media.findMany({
    where: { mimeType: { startsWith: "image/" } },
    orderBy: { createdAt: "desc" },
    select: { id: true, path: true, originalName: true, altText: true },
  });
}
