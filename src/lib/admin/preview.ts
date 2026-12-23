import "server-only";

import { prisma } from "@/app/lib/prisma";

/**
 * A number that changes whenever an admin saves something (the newest entry
 * in the change log). The live preview reloads itself when it changes.
 */
export async function getPreviewStamp(): Promise<number> {
  const latest = await prisma.auditLog.aggregate({ _max: { id: true } });
  return latest._max.id ?? 0;
}
