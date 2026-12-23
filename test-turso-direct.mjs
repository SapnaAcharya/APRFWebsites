import { createClient } from "@libsql/client";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

try {
  const result = await client.execute("SELECT 1 AS connected");
  console.log("Direct Turso connection successful:", result.rows);
} catch (error) {
  console.error("Direct Turso connection failed:", error);
  process.exitCode = 1;
} finally {
  client.close();
}
