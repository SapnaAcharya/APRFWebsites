-- APRF database verification. Run in DB Browser for SQLite: Execute SQL tab.
-- Every row says PASS or FAIL. Read-only (SELECT only).
SELECT check_name, expected, actual,
       CASE WHEN ok = 1 THEN 'PASS' ELSE 'FAIL' END AS result
FROM (
  SELECT 'Website text rows' AS check_name, '>= 127' AS expected,
         (SELECT COUNT(*) FROM SiteContent) AS actual,
         (SELECT COUNT(*) FROM SiteContent) >= 127 AS ok
  UNION ALL SELECT 'Empty text rows', '0',
         (SELECT COUNT(*) FROM SiteContent WHERE TRIM(content) = ''),
         (SELECT COUNT(*) FROM SiteContent WHERE TRIM(content) = '') = 0
  UNION ALL SELECT 'Homepage steps', '4', (SELECT COUNT(*) FROM HomeStep), (SELECT COUNT(*) FROM HomeStep) = 4
  UNION ALL SELECT 'Core pillars', '3', (SELECT COUNT(*) FROM CorePillar), (SELECT COUNT(*) FROM CorePillar) = 3
  UNION ALL SELECT 'Institutional values', '5', (SELECT COUNT(*) FROM InstitutionalValue), (SELECT COUNT(*) FROM InstitutionalValue) = 5
  UNION ALL SELECT 'Key objectives', '7', (SELECT COUNT(*) FROM Objective), (SELECT COUNT(*) FROM Objective) = 7
  UNION ALL SELECT 'Research domains', '3', (SELECT COUNT(*) FROM ResearchDomain), (SELECT COUNT(*) FROM ResearchDomain) = 3
  UNION ALL SELECT 'Research areas', '11', (SELECT COUNT(*) FROM ResearchArea), (SELECT COUNT(*) FROM ResearchArea) = 11
  UNION ALL SELECT 'Areas without a domain', '0',
         (SELECT COUNT(*) FROM ResearchArea WHERE domainId NOT IN (SELECT id FROM ResearchDomain)),
         (SELECT COUNT(*) FROM ResearchArea WHERE domainId NOT IN (SELECT id FROM ResearchDomain)) = 0
  UNION ALL SELECT 'Built-in images', '>= 5', (SELECT COUNT(*) FROM Media), (SELECT COUNT(*) FROM Media) >= 5
  UNION ALL SELECT 'Active super admin', '>= 1',
         (SELECT COUNT(*) FROM Admin WHERE role = 'SUPER_ADMIN' AND isActive = 1),
         (SELECT COUNT(*) FROM Admin WHERE role = 'SUPER_ADMIN' AND isActive = 1) >= 1
  UNION ALL SELECT 'Contact details set (of 4)', '4',
         (SELECT COUNT(*) FROM SiteContent WHERE key IN ('site.contact.address','site.contact.phone','site.contact.email','site.contact.website') AND TRIM(content) <> ''),
         (SELECT COUNT(*) FROM SiteContent WHERE key IN ('site.contact.address','site.contact.phone','site.contact.email','site.contact.website') AND TRIM(content) <> '') = 4
  UNION ALL SELECT 'Vision and mission stored', '2',
         (SELECT COUNT(*) FROM SiteContent WHERE key IN ('home.vision','home.mission')),
         (SELECT COUNT(*) FROM SiteContent WHERE key IN ('home.vision','home.mission')) = 2
  UNION ALL SELECT 'Migrations finished', '>= 12',
         (SELECT COUNT(*) FROM _prisma_migrations WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL),
         (SELECT COUNT(*) FROM _prisma_migrations WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL) >= 12
  UNION ALL SELECT 'Migrations unfinished or rolled back', '0',
         (SELECT COUNT(*) FROM _prisma_migrations WHERE finished_at IS NULL OR rolled_back_at IS NOT NULL),
         (SELECT COUNT(*) FROM _prisma_migrations WHERE finished_at IS NULL OR rolled_back_at IS NOT NULL) = 0
);
