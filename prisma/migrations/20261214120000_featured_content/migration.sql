-- Featured content on the homepage (Admin → Homepage → Featured content).
-- featuredRank: the place of a pinned record (1 = first); empty = not
-- pinned. Existing records start unpinned, so nothing changes until an
-- admin pins something.
-- AlterTable
ALTER TABLE "Publication" ADD COLUMN "featuredRank" INTEGER;
-- AlterTable
ALTER TABLE "Project" ADD COLUMN "featuredRank" INTEGER;
-- AlterTable
ALTER TABLE "Event" ADD COLUMN "featuredRank" INTEGER;
