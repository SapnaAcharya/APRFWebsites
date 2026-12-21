-- Key points of a publication, one per line (APRF Bulletin highlights).
-- Optional and empty for every existing record, so nothing else changes.
ALTER TABLE "Publication" ADD COLUMN "highlights" TEXT;
