/*
  Reshapes Event (the table was empty: no events had been added) and adds
  EventPhoto and EventResource. See the Event comment in schema.prisma.
*/
-- CreateTable
CREATE TABLE "EventPhoto" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "eventId" INTEGER NOT NULL,
    "mediaId" INTEGER NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "EventPhoto_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "EventPhoto_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "EventResource" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "eventId" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "fileId" INTEGER,
    "url" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "EventResource_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "EventResource_fileId_fkey" FOREIGN KEY ("fileId") REFERENCES "Media" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- RedefineTables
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
    "startsAt" DATETIME NOT NULL,
    "startTimeSet" BOOLEAN NOT NULL DEFAULT true,
    "endsAt" DATETIME,
    "endTimeSet" BOOLEAN NOT NULL DEFAULT false,
    "registrationUrl" TEXT,
    "coverId" INTEGER,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Event_coverId_fkey" FOREIGN KEY ("coverId") REFERENCES "Media" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Event" ("createdAt", "description", "id", "isPublished", "registrationUrl", "slug", "title", "updatedAt") SELECT "createdAt", "description", "id", "isPublished", "registrationUrl", "slug", "title", "updatedAt" FROM "Event";
DROP TABLE "Event";
ALTER TABLE "new_Event" RENAME TO "Event";
CREATE UNIQUE INDEX "Event_slug_key" ON "Event"("slug");
CREATE INDEX "Event_isPublished_startsAt_idx" ON "Event"("isPublished", "startsAt");
CREATE INDEX "Event_coverId_idx" ON "Event"("coverId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "EventPhoto_mediaId_idx" ON "EventPhoto"("mediaId");

-- CreateIndex
CREATE UNIQUE INDEX "EventPhoto_eventId_mediaId_key" ON "EventPhoto"("eventId", "mediaId");

-- CreateIndex
CREATE INDEX "EventResource_eventId_sortOrder_idx" ON "EventResource"("eventId", "sortOrder");

-- CreateIndex
CREATE INDEX "EventResource_fileId_idx" ON "EventResource"("fileId");

