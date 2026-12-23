import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

/*
 * TEMPORARY diagnostic for the live site: open /api/db-test to see why admin
 * login fails. It shows only yes/no checks and table names, never secrets.
 * Delete this file once the admin login works.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  const secret = process.env.SESSION_SECRET ?? "";
  const report: Record<string, unknown> = {
    sessionSecretSet: secret.length > 0,
    sessionSecretLongEnough: secret.length >= 32,
    blobTokenSet: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
  };

  try {
    const tables = await prisma.$queryRaw<{ name: string }[]>`
      SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name
    `;
    report.databaseConnected = true;
    const names = tables.map((t) => t.name);
    report.tables = names;
    report.hasAdminTable = names.includes("Admin");
    report.hasSessionTable = names.includes("Session");
    if (names.includes("Admin")) report.adminCount = await prisma.admin.count();
  } catch (error) {
    report.databaseConnected = false;
    report.databaseError = error instanceof Error ? error.message.slice(0, 300) : "unknown";
  }

  return NextResponse.json(report, { status: 200 });
}
