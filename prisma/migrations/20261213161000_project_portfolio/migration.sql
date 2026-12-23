/*
  Extends Project (the table was empty: no projects had been added): summary,
  research domain and area, stage, partners, cover image from Media instead
  of a plain path, publishedAt; adds ProjectPhoto and ProjectResource.
*/
-- CreateTable
CREATE TABLE "ProjectPhoto" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "projectId" INTEGER NOT NULL,
    "mediaId" INTEGER NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "ProjectPhoto_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ProjectPhoto_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ProjectResource" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "projectId" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "fileId" INTEGER,
    "url" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "ProjectResource_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ProjectResource_fileId_fkey" FOREIGN KEY ("fileId") REFERENCES "Media" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Project" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "summary" TEXT,
    "description" TEXT NOT NULL,
    "objectives" TEXT,
    "domain" TEXT,
    "topic" TEXT,
    "status" TEXT NOT NULL DEFAULT 'ONGOING',
    "stage" INTEGER,
    "partners" TEXT,
    "startDate" DATETIME,
    "endDate" DATETIME,
    "coverId" INTEGER,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Project_coverId_fkey" FOREIGN KEY ("coverId") REFERENCES "Media" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Project" ("createdAt", "description", "endDate", "id", "isPublished", "objectives", "slug", "startDate", "status", "title", "updatedAt") SELECT "createdAt", "description", "endDate", "id", "isPublished", "objectives", "slug", "startDate", "status", "title", "updatedAt" FROM "Project";
DROP TABLE "Project";
ALTER TABLE "new_Project" RENAME TO "Project";
CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");
CREATE INDEX "Project_isPublished_status_startDate_idx" ON "Project"("isPublished", "status", "startDate");
CREATE INDEX "Project_coverId_idx" ON "Project"("coverId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "ProjectPhoto_mediaId_idx" ON "ProjectPhoto"("mediaId");

-- CreateIndex
CREATE UNIQUE INDEX "ProjectPhoto_projectId_mediaId_key" ON "ProjectPhoto"("projectId", "mediaId");

-- CreateIndex
CREATE INDEX "ProjectResource_projectId_sortOrder_idx" ON "ProjectResource"("projectId", "sortOrder");

-- CreateIndex
CREATE INDEX "ProjectResource_fileId_idx" ON "ProjectResource"("fileId");

