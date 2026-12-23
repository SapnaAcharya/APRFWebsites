import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";

const adapter = new PrismaLibSQL({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const prisma = new PrismaClient({ adapter });

try {
  const result = await prisma.$queryRaw`SELECT 1 AS connected`;
  console.log("Turso connection successful:", result);
} catch (error) {
  console.error("Turso connection failed:", error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
