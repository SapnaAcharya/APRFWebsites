-- Convert Event date columns from Unix milliseconds to readable Nepal time.
-- SQLite has no abbreviated-month format token, so month names are mapped
-- explicitly. Other tables and their date columns are unchanged.
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;

CREATE TABLE "new_Event" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "summary" TEXT,
    "description" TEXT,
    "format" TEXT NOT NULL DEFAULT 'IN_PERSON',
    "venue" TEXT,
    "startsAt" TEXT NOT NULL,
    "startTimeSet" BOOLEAN NOT NULL DEFAULT true,
    "endsAt" TEXT,
    "endTimeSet" BOOLEAN NOT NULL DEFAULT false,
    "registrationUrl" TEXT,
    "coverId" INTEGER,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" TEXT,
    "featuredRank" INTEGER,
    "createdAt" TEXT NOT NULL,
    "updatedAt" TEXT NOT NULL,
    CONSTRAINT "Event_coverId_fkey" FOREIGN KEY ("coverId") REFERENCES "Media" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

INSERT INTO "new_Event" (
    "id", "title", "slug", "summary", "description", "format", "venue",
    "startsAt", "startTimeSet", "endsAt", "endTimeSet", "registrationUrl",
    "coverId", "isPublished", "publishedAt", "featuredRank", "createdAt", "updatedAt"
)
SELECT
    "id", "title", "slug", "summary", "description", "format", "venue",
    strftime('%d', "startsAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes') ||
      CASE strftime('%m', "startsAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes')
        WHEN '01' THEN ' Jan' WHEN '02' THEN ' Feb' WHEN '03' THEN ' Mar'
        WHEN '04' THEN ' Apr' WHEN '05' THEN ' May' WHEN '06' THEN ' Jun'
        WHEN '07' THEN ' Jul' WHEN '08' THEN ' Aug' WHEN '09' THEN ' Sep'
        WHEN '10' THEN ' Oct' WHEN '11' THEN ' Nov' WHEN '12' THEN ' Dec' END ||
      strftime(' %Y, %H:%M', "startsAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes'),
    "startTimeSet",
    CASE WHEN "endsAt" IS NULL THEN NULL ELSE
      strftime('%d', "endsAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes') ||
      CASE strftime('%m', "endsAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes')
        WHEN '01' THEN ' Jan' WHEN '02' THEN ' Feb' WHEN '03' THEN ' Mar'
        WHEN '04' THEN ' Apr' WHEN '05' THEN ' May' WHEN '06' THEN ' Jun'
        WHEN '07' THEN ' Jul' WHEN '08' THEN ' Aug' WHEN '09' THEN ' Sep'
        WHEN '10' THEN ' Oct' WHEN '11' THEN ' Nov' WHEN '12' THEN ' Dec' END ||
      strftime(' %Y, %H:%M', "endsAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes') END,
    "endTimeSet", "registrationUrl", "coverId", "isPublished",
    CASE WHEN "publishedAt" IS NULL THEN NULL ELSE
      strftime('%d', "publishedAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes') ||
      CASE strftime('%m', "publishedAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes')
        WHEN '01' THEN ' Jan' WHEN '02' THEN ' Feb' WHEN '03' THEN ' Mar'
        WHEN '04' THEN ' Apr' WHEN '05' THEN ' May' WHEN '06' THEN ' Jun'
        WHEN '07' THEN ' Jul' WHEN '08' THEN ' Aug' WHEN '09' THEN ' Sep'
        WHEN '10' THEN ' Oct' WHEN '11' THEN ' Nov' WHEN '12' THEN ' Dec' END ||
      strftime(' %Y, %H:%M', "publishedAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes') END,
    "featuredRank",
    strftime('%d', "createdAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes') ||
      CASE strftime('%m', "createdAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes')
        WHEN '01' THEN ' Jan' WHEN '02' THEN ' Feb' WHEN '03' THEN ' Mar'
        WHEN '04' THEN ' Apr' WHEN '05' THEN ' May' WHEN '06' THEN ' Jun'
        WHEN '07' THEN ' Jul' WHEN '08' THEN ' Aug' WHEN '09' THEN ' Sep'
        WHEN '10' THEN ' Oct' WHEN '11' THEN ' Nov' WHEN '12' THEN ' Dec' END ||
      strftime(' %Y, %H:%M', "createdAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes'),
    strftime('%d', "updatedAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes') ||
      CASE strftime('%m', "updatedAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes')
        WHEN '01' THEN ' Jan' WHEN '02' THEN ' Feb' WHEN '03' THEN ' Mar'
        WHEN '04' THEN ' Apr' WHEN '05' THEN ' May' WHEN '06' THEN ' Jun'
        WHEN '07' THEN ' Jul' WHEN '08' THEN ' Aug' WHEN '09' THEN ' Sep'
        WHEN '10' THEN ' Oct' WHEN '11' THEN ' Nov' WHEN '12' THEN ' Dec' END ||
      strftime(' %Y, %H:%M', "updatedAt" / 1000.0, 'unixepoch', '+5 hours', '+45 minutes')
FROM "Event";

DROP TABLE "Event";
ALTER TABLE "new_Event" RENAME TO "Event";
CREATE UNIQUE INDEX "Event_slug_key" ON "Event"("slug");
CREATE INDEX "Event_isPublished_startsAt_idx" ON "Event"("isPublished", "startsAt");
CREATE INDEX "Event_coverId_idx" ON "Event"("coverId");

PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
