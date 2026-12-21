import "server-only";
import { prisma } from "@/app/lib/prisma";

export const PEOPLE_CATEGORIES = ["ADVISORY_BOARD", "EXPERT"] as const;

export async function getAdminPeople() {
  return prisma.teamMember.findMany({ orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { name: "asc" }] });
}

export async function getAdminPerson(id: number) {
  return prisma.teamMember.findUnique({ where: { id } });
}

export async function getPeopleImageChoices() {
  return prisma.media.findMany({ where: { mimeType: { startsWith: "image/" } }, orderBy: { createdAt: "desc" }, select: { id: true, path: true, originalName: true, altText: true } });
}
