import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";

/*
 * The database connection.
 *
 * - On Vercel (or anywhere) set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN and the
 *   site reads and writes the hosted Turso database.
 * - When either is missing (for example on your own computer) nothing changes:
 *   the local SQLite file from DATABASE_URL is used, exactly as before.
 */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/** Environment values sometimes arrive wrapped in quotes or with spaces. */
function clean(value: string | undefined): string {
  return (value ?? "").trim().replace(/^["']+|["']+$/g, "").trim();
}

function createClient(): PrismaClient {
  const url = clean(process.env.TURSO_DATABASE_URL);
  const authToken = clean(process.env.TURSO_AUTH_TOKEN);

  // Temporary diagnostic: identify which database Vercel selects.
  let databaseHost = "none";

  if (url) {
    try {
      databaseHost = new URL(url).host;
    } catch {
      databaseHost = "invalid-url";
    }
  }

  console.log("[DATABASE CHECK]", {
    provider: url && authToken ? "TURSO" : "SQLITE FALLBACK",
    urlPresent: Boolean(url),
    authTokenPresent: Boolean(authToken),
    databaseHost,
  });

  if (url && authToken) {
    return new PrismaClient({ adapter: new PrismaLibSQL({ url, authToken }) });
  }
  return new PrismaClient();
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
