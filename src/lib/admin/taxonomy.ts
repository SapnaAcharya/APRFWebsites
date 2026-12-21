import "server-only";

import { prisma } from "@/app/lib/prisma";
import { categoryLabels, PUBLICATION_CATEGORIES, PUBLICATION_DOMAINS, isPublicationCategory } from "@/data/publications";

/*
 * Categories & Tags: how the records are classified. Publication types and
 * research domains are fixed by the website's pages; topics (tags) are
 * free text on each publication or project. Never cached.
 */

export type TermCount = { label: string; publications: number; projects: number };

const countMap = (rows: { key: string | null; n: number }[]) => new Map(rows.map((r) => [r.key ?? "", r.n]));

export async function getTaxonomy() {
  const [pubByCategory, pubByDomain, projByDomain, pubByTopic, projByTopic] = await Promise.all([
    prisma.publication.groupBy({ by: ["category"], _count: { _all: true } }),
    prisma.publication.groupBy({ by: ["domain"], _count: { _all: true } }),
    prisma.project.groupBy({ by: ["domain"], _count: { _all: true } }),
    prisma.publication.groupBy({ by: ["topic"], _count: { _all: true } }),
    prisma.project.groupBy({ by: ["topic"], _count: { _all: true } }),
  ]);

  const category = countMap(pubByCategory.map((r) => ({ key: r.category, n: r._count._all })));
  const types = PUBLICATION_CATEGORIES.map((c) => ({ id: c, label: categoryLabels[c], count: category.get(c) ?? 0 }));
  /* categories saved on records but no longer known to the site */
  const unknownTypes = [...category.entries()].filter(([c]) => !isPublicationCategory(c)).reduce((n, [, v]) => n + v, 0);

  const pd = countMap(pubByDomain.map((r) => ({ key: r.domain, n: r._count._all })));
  const jd = countMap(projByDomain.map((r) => ({ key: r.domain, n: r._count._all })));
  const domains: TermCount[] = PUBLICATION_DOMAINS.map((d) => ({ label: d, publications: pd.get(d) ?? 0, projects: jd.get(d) ?? 0 }));
  const noDomain = { publications: pd.get("") ?? 0, projects: jd.get("") ?? 0 };

  const topics = new Map<string, TermCount>();
  for (const [rows, field] of [[pubByTopic, "publications"], [projByTopic, "projects"]] as const) {
    for (const r of rows) {
      const label = r.topic?.trim();
      if (!label) continue;
      const entry = topics.get(label.toLowerCase()) ?? { label, publications: 0, projects: 0 };
      entry[field] += r._count._all;
      topics.set(label.toLowerCase(), entry);
    }
  }

  return {
    types,
    unknownTypes,
    domains,
    noDomain,
    topics: [...topics.values()].sort((a, b) => b.publications + b.projects - (a.publications + a.projects) || a.label.localeCompare(b.label)),
  };
}
