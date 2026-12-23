import "server-only";

import { prisma } from "@/app/lib/prisma";

/** Research cards and their topics for the uncached admin editor. */
export async function getResearchDomainsForAdmin() {
  return prisma.researchDomain.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      areas: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
        select: { title: true },
      },
    },
  });
}
