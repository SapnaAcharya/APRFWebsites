-- Site menus (Admin → Menus) and per-page search and sharing details
-- (Admin → Search and sharing). Both start empty: the site falls back to
-- the menus and page titles written in code.
-- CreateTable
CREATE TABLE "NavLink" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "menu" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "href" TEXT NOT NULL,
    "parentId" INTEGER,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isVisible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "NavLink_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "NavLink" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "PageSeo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "path" TEXT NOT NULL,
    "title" TEXT,
    "description" TEXT,
    "imageId" INTEGER,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "PageSeo_imageId_fkey" FOREIGN KEY ("imageId") REFERENCES "Media" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "NavLink_menu_parentId_idx" ON "NavLink"("menu", "parentId");

-- CreateIndex
CREATE UNIQUE INDEX "PageSeo_path_key" ON "PageSeo"("path");

-- CreateIndex
CREATE INDEX "PageSeo_imageId_idx" ON "PageSeo"("imageId");

