/**
 * APRF publications: shared types, labels and helpers.
 *
 * The records themselves are added in the admin (Admin › Publications) and
 * stored in the database (Publication model in prisma/schema.prisma). The
 * pages read the published ones through src/lib/db/publications.ts, and
 * client components get them from PublicationsProvider
 * (src/components/publications/PublicationsContext.tsx).
 *
 * Only publish a record once APRF has supplied or approved it. If a detail is
 * not known (date, author, cover, summary...), leave that field empty: the
 * pages show only the fields that are present.
 *
 * A category page shows its "Coming Soon" state until it has at least one
 * published record. Search and filters appear only when there are records to
 * search or filter.
 */

export type PublicationCategory =
  | "policy-briefs"
  | "policy-recommendations"
  | "research-articles"
  | "research-journals"
  | "research-reports"
  | "review-papers"
  | "perspective-papers"
  | "opinions-and-views"
  | "aprf-bulletin"
  | "study-reports"
  | "blogs";

export type PublicationDomain = "Economic" | "Social" | "Environmental";

/** Every category, in the order the admin lists them. */
export const PUBLICATION_CATEGORIES: PublicationCategory[] = [
  "research-articles",
  "research-journals",
  "research-reports",
  "review-papers",
  "policy-briefs",
  "policy-recommendations",
  "opinions-and-views",
  "perspective-papers",
  "aprf-bulletin",
  "study-reports",
  "blogs",
];

export const PUBLICATION_DOMAINS: PublicationDomain[] = ["Economic", "Social", "Environmental"];

export function isPublicationCategory(value: unknown): value is PublicationCategory {
  return typeof value === "string" && (PUBLICATION_CATEGORIES as string[]).includes(value);
}

export function isPublicationDomain(value: unknown): value is PublicationDomain {
  return typeof value === "string" && (PUBLICATION_DOMAINS as string[]).includes(value);
}

/** The page that lists each category. */
export const categoryPaths: Record<PublicationCategory, string> = {
  "research-articles": "/publications/research-articles",
  "research-journals": "/publications/research-journals",
  "research-reports": "/publications/research-reports",
  "review-papers": "/publications/review-papers",
  "policy-briefs": "/publications/policy-briefs",
  "policy-recommendations": "/publications/policy-recommendations",
  "opinions-and-views": "/publications/opinions-and-views",
  "perspective-papers": "/publications/perspectives",
  "aprf-bulletin": "/publications/aprf-bulletin",
  "study-reports": "/publications/study-reports-and-blogs",
  blogs: "/publications/study-reports-and-blogs",
};

export interface Publication {
  /** Unique, stable id, e.g. "policy-brief-2027-01". */
  id: string;
  /** The publication's own page, e.g. "/publications/<slug>". Not set on samples. */
  href?: string;
  /** Exact title as published by APRF. */
  title: string;
  category: PublicationCategory;
  /** Short official summary or abstract. */
  summary?: string;
  /** ISO date "YYYY-MM-DD", or "YYYY-MM" / "YYYY" if only that is known. */
  date?: string;
  /** Author names exactly as credited. */
  authors?: string[];
  /** Key points of the item, one per entry (APRF Bulletin highlights). */
  highlights?: string[];
  /** APRF research domain the publication belongs to. */
  domain?: PublicationDomain;
  /** Specific topic, e.g. "Climate Action" (use official area titles). */
  topic?: string;
  /** Path to the actual cover image, if APRF has supplied one. */
  cover?: string;
  /** Read or download link (PDF path or external URL). */
  link: string;
  /** Set when `link` is a downloadable file, e.g. "PDF". */
  fileType?: string;
  /** Edition or issue label for bulletins and journals, e.g. "Issue 1". */
  edition?: string;
  /** Set only on preview records from samplePublications.ts. Never on real ones. */
  sample?: boolean;
}

/**
 * Sample records (samplePublications.ts) are added only when
 * NEXT_PUBLIC_SAMPLE_PUBLICATIONS=1 is set, e.g. in .env.local for a local
 * preview. Leave it unset for the live site.
 */
export const SHOW_SAMPLE_PUBLICATIONS =
  process.env.NEXT_PUBLIC_SAMPLE_PUBLICATIONS === "1";

export const categoryLabels: Record<PublicationCategory, string> = {
  "policy-briefs": "Policy Brief",
  "policy-recommendations": "Policy Recommendation",
  "research-articles": "Research Article",
  "research-journals": "Research Journal",
  "research-reports": "Research Report",
  "review-papers": "Review Paper",
  "perspective-papers": "Perspective Paper",
  "opinions-and-views": "Opinion",
  "aprf-bulletin": "Bulletin",
  "study-reports": "Study Report",
  blogs: "Blog",
};

/** The records in the given categories (keeps their order). */
export function filterPublications(
  records: Publication[],
  categories: PublicationCategory | PublicationCategory[],
): Publication[] {
  const wanted = Array.isArray(categories) ? categories : [categories];
  return records.filter((item) => wanted.includes(item.category));
}

/** Newest first; undated records last. */
export function sortPublications(records: Publication[]): Publication[] {
  return [...records].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

/** Formats "2027-03-15" → "15 March 2027", "2027-03" → "March 2027". */
export function formatPublicationDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  if (!month) return String(year);

  const value = new Date(Date.UTC(year, month - 1, day || 1));
  return value.toLocaleDateString("en-GB", {
    timeZone: "UTC",
    ...(day ? { day: "numeric" } : {}),
    month: "long",
    year: "numeric",
  });
}
