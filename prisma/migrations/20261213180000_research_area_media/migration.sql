-- Allow each research area to use an uploaded Media image.
ALTER TABLE "ResearchArea" ADD COLUMN "imageId" INTEGER REFERENCES "Media"("id") ON DELETE SET NULL ON UPDATE CASCADE;

CREATE INDEX "ResearchArea_imageId_idx" ON "ResearchArea"("imageId");

