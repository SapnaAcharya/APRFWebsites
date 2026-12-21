/*
  Warnings:

  - You are about to drop the column `author` on the `Publication` table. All the data in the column will be lost.
  - You are about to drop the column `coverImage` on the `Publication` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `Publication` table. All the data in the column will be lost.
  - You are about to drop the column `fileUrl` on the `Publication` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `Publication` table. All the data in the column will be lost.
  - Added the required column `category` to the `Publication` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Publication" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "summary" TEXT,
    "date" TEXT,
    "authors" TEXT,
    "domain" TEXT,
    "topic" TEXT,
    "edition" TEXT,
    "coverId" INTEGER,
    "fileId" INTEGER,
    "externalUrl" TEXT,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Publication_coverId_fkey" FOREIGN KEY ("coverId") REFERENCES "Media" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Publication_fileId_fkey" FOREIGN KEY ("fileId") REFERENCES "Media" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Publication" ("createdAt", "id", "isPublished", "publishedAt", "slug", "title", "updatedAt") SELECT "createdAt", "id", "isPublished", "publishedAt", "slug", "title", "updatedAt" FROM "Publication";
DROP TABLE "Publication";
ALTER TABLE "new_Publication" RENAME TO "Publication";
CREATE UNIQUE INDEX "Publication_slug_key" ON "Publication"("slug");
CREATE INDEX "Publication_isPublished_category_idx" ON "Publication"("isPublished", "category");
CREATE INDEX "Publication_coverId_idx" ON "Publication"("coverId");
CREATE INDEX "Publication_fileId_idx" ON "Publication"("fileId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
