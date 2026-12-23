-- Research areas become fully editable (Admin → Research areas).
ALTER TABLE "ResearchArea" ADD COLUMN "summary" TEXT;
ALTER TABLE "ResearchArea" ADD COLUMN "focus" TEXT;
ALTER TABLE "ResearchArea" ADD COLUMN "icon" TEXT;
ALTER TABLE "ResearchArea" ADD COLUMN "artKey" TEXT;

-- Link the 11 original areas to their illustrations (slugs as seeded).
UPDATE "ResearchArea" SET "artKey" = 'fiscal-monetary' WHERE "slug" = 'economic-fiscal-monetary-policy';
UPDATE "ResearchArea" SET "artKey" = 'industry-trade' WHERE "slug" = 'economic-industrial-investment-trade-policy';
UPDATE "ResearchArea" SET "artKey" = 'labor-migration' WHERE "slug" = 'economic-labor-employment-migration-policy';
UPDATE "ResearchArea" SET "artKey" = 'digital-economy' WHERE "slug" = 'economic-digital-economy-innovation-policy';
UPDATE "ResearchArea" SET "artKey" = 'fiscal-federalism' WHERE "slug" = 'economic-fiscal-federalism';
UPDATE "ResearchArea" SET "artKey" = 'education' WHERE "slug" = 'social-education-policy';
UPDATE "ResearchArea" SET "artKey" = 'healthcare' WHERE "slug" = 'social-healthcare-policy';
UPDATE "ResearchArea" SET "artKey" = 'water-sanitation' WHERE "slug" = 'social-water-and-sanitation-policy';
UPDATE "ResearchArea" SET "artKey" = 'climate-action' WHERE "slug" = 'environmental-climate-action';
UPDATE "ResearchArea" SET "artKey" = 'green-economy' WHERE "slug" = 'environmental-green-economy';
UPDATE "ResearchArea" SET "artKey" = 'pollution-waste' WHERE "slug" = 'environmental-pollution-control-and-waste-management';
