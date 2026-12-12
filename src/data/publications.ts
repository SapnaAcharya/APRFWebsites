/**
 * APRF publication records — the single source for every publication page.
 *
 * Only add a publication here once APRF has supplied or approved it.
 * Do not add placeholder, sample or guessed records. If a detail is not
 * known (date, author, cover, summary...), leave that field out: the pages
 * show only the fields that are present.
 *
 * Files:
 *   - PDFs:          public/files/publications/<category>/<file>.pdf
 *                    → link: "/files/publications/<category>/<file>.pdf"
 *   - Cover images:  public/images/publication/<category>/<file>.jpg
 *                    → cover: "/images/publication/<category>/<file>.jpg"
 *   - External links (journal sites, DOIs) can be used as `link` directly.
 *
 * A category page shows its "Coming Soon" state until it has at least one
 * record here. Search and filters appear only when there are records to
 * search or filter.
 */

import { samplePublications } from "./samplePublications";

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

export interface Publication {
  /** Unique, stable id, e.g. "policy-brief-2027-01". */
  id: string;
  /** Exact title as published by APRF. */
  title: string;
  category: PublicationCategory;
  /** Short official summary or abstract. */
  summary?: string;
  /** ISO date "YYYY-MM-DD", or "YYYY-MM" / "YYYY" if only that is known. */
  date?: string;
  /** Author names exactly as credited. */
  authors?: string[];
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

export const publications: Publication[] = [];

/**
 * Sample records (samplePublications.ts) are added only when
 * NEXT_PUBLIC_SAMPLE_PUBLICATIONS=1 is set, e.g. in .env.local for a local
 * preview. Leave it unset for the live site.
 */
export const SHOW_SAMPLE_PUBLICATIONS =
  process.env.NEXT_PUBLIC_SAMPLE_PUBLICATIONS === "1";

const allPublications: Publication[] = SHOW_SAMPLE_PUBLICATIONS
  ? [...publications, ...samplePublications]
  : publications;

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

/** Records in the given categories, newest first (undated last). */
export function getPublications(
  categories: PublicationCategory | PublicationCategory[],
): Publication[] {
  const wanted = Array.isArray(categories) ? categories : [categories];

  return allPublications
    .filter((item) => wanted.includes(item.category))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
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
