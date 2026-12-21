/*
 * Read-only check of the database: is the data that the seed defines really
 * stored, and are the links between tables intact? Changes nothing.
 *
 *   npm run db:check
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
let failures = 0;
const line = (ok, text, note = "") => {
  if (!ok) failures++;
  console.log(`${ok ? "  ✅" : "  ❌"} ${text}${note ? `  (${note})` : ""}`);
};
const num = (v) => (typeof v === "bigint" ? Number(v) : v);
const raw = async (sql) => (await prisma.$queryRawUnsafe(sql)).map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, num(v)])));

/* what a freshly seeded database holds (prisma/seed.mts) */
const EXPECTED = [
  ["siteContent", "Website text rows", 127, "at least"],
  ["homeStep", "Homepage steps", 4],
  ["corePillar", "Core pillars", 3],
  ["institutionalValue", "Institutional values", 5],
  ["objective", "Key objectives", 7],
  ["researchDomain", "Research domains", 3],
  ["researchArea", "Research areas", 11],
  ["media", "Built-in images", 5, "at least"],
  ["admin", "Admin accounts", 1, "at least"],
];

try {
  console.log("\nDatabase check\n");

  console.log("1. Seeded data is stored");
  for (const [model, label, want, mode] of EXPECTED) {
    const have = await prisma[model].count();
    line(mode === "at least" ? have >= want : have === want, `${label}: ${have}`, `expected ${mode === "at least" ? "at least " : ""}${want}`);
  }

  console.log("\n2. Content is complete");
  const text = await prisma.siteContent.findMany({ select: { key: true, content: true } });
  const empty = text.filter((r) => !r.content.trim());
  line(empty.length === 0, `No empty text rows`, empty.length ? empty.slice(0, 3).map((r) => r.key).join(", ") : "");
  const contact = Object.fromEntries(text.filter((r) => r.key.startsWith("site.contact.")).map((r) => [r.key, r.content]));
  for (const k of ["address", "phone", "email", "website"]) line(Boolean(contact[`site.contact.${k}`]), `Contact ${k} is set`);
  line(text.some((r) => r.key === "home.vision") && text.some((r) => r.key === "home.mission"), "Vision and mission statements are stored");
  const hidden = await prisma.corePillar.count({ where: { isActive: false } });
  line(hidden === 0, "All core pillars are shown", hidden ? `${hidden} hidden` : "");
  const noTag = await prisma.corePillar.count({ where: { OR: [{ homeTagline: null }, { homeTagline: "" }] } });
  line(noTag === 0, "Every pillar has its homepage tree label", noTag ? `${noTag} missing` : "");
  for (const d of await prisma.researchDomain.findMany({ select: { title: true, _count: { select: { areas: true } } } })) {
    line(d._count.areas > 0, `Domain "${d.title}" has ${d._count.areas} research areas`);
  }

  console.log("\n3. Links between tables");
  const fk = await raw("PRAGMA foreign_key_check");
  line(fk.length === 0, "No broken foreign keys", fk.length ? `${fk.length} problems` : "");
  const slot = text.find((r) => r.key === "image.home.hero");
  if (slot) {
    const exists = await prisma.media.findUnique({ where: { id: Number(slot.content) }, select: { fileName: true } });
    line(Boolean(exists), "Homepage hero image points to a real file", exists ? exists.fileName : `Media ${slot.content} not found`);
  }

  console.log("\n4. Accounts and migrations");
  const admins = await prisma.admin.findMany({ select: { role: true, isActive: true, passwordHash: true } });
  line(admins.some((a) => a.role === "SUPER_ADMIN" && a.isActive), "An active super admin exists");
  line(admins.every((a) => a.passwordHash.length >= 50 && !/\s/.test(a.passwordHash)), "Passwords are stored hashed, not as plain text");
  const mig = await raw("SELECT migration_name, finished_at, rolled_back_at FROM _prisma_migrations");
  const bad = mig.filter((m) => !m.finished_at || m.rolled_back_at);
  line(mig.length > 0 && bad.length === 0, `${mig.length} migrations applied`, bad.length ? `${bad.length} unfinished` : "");

  console.log("\n5. Real records (empty is fine until APRF adds them)");
  for (const [model, label] of [["teamMember", "Team members"], ["project", "Projects"], ["publication", "Publications"], ["event", "Events"], ["contactMessage", "Contact messages"]]) {
    console.log(`  ℹ️  ${label}: ${await prisma[model].count()}`);
  }

  console.log(failures === 0 ? "\nResult: all checks passed ✅\n" : `\nResult: ${failures} check(s) need attention ❌\n`);
} finally {
  await prisma.$disconnect();
}
process.exit(failures === 0 ? 0 : 1);
