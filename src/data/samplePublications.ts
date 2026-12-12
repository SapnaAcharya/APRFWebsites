import type { Publication } from "./publications";

/**
 * SAMPLE publication records — for previewing the layout only.
 *
 * These are NOT APRF publications. They are shown only when
 * NEXT_PUBLIC_SAMPLE_PUBLICATIONS=1 is set (in .env.local, which git
 * ignores), and every one is marked with a "Sample" badge on the page.
 * The live site never shows them unless that variable is set at build time.
 *
 * Topics use APRF's official research area titles; titles, summaries,
 * authors and dates are placeholders. Links point nowhere ("#sample").
 */

const S = "#sample";
const cover = (name: string) => `/images/publication/samples/${name}.svg`;

export const samplePublications: Publication[] = [
  /* Policy Briefs: 5 records, so search and domain filters appear */
  {
    id: "sample-pb-1",
    title: "Sample brief: Fiscal Federalism",
    category: "policy-briefs",
    summary: "Placeholder summary. APRF's short abstract for the brief will appear here in two or three sentences.",
    date: "2026-11-20",
    authors: ["Author Name"],
    domain: "Economic",
    topic: "Fiscal Federalism",
    cover: cover("policy"),
    link: S,
    fileType: "PDF",
  },
  {
    id: "sample-pb-2",
    title: "Sample brief: Education Policy",
    category: "policy-briefs",
    summary: "Placeholder summary. APRF's short abstract for the brief will appear here.",
    date: "2026-09",
    authors: ["Author Name", "Co-author Name"],
    domain: "Social",
    topic: "Education Policy",
    link: S,
    fileType: "PDF",
  },
  {
    id: "sample-pb-3",
    title: "Sample brief: Climate Action",
    category: "policy-briefs",
    summary: "Placeholder summary. APRF's short abstract for the brief will appear here.",
    date: "2026-07",
    domain: "Environmental",
    topic: "Climate Action",
    cover: cover("policy"),
    link: S,
    fileType: "PDF",
  },
  {
    id: "sample-pb-4",
    title: "Sample brief: Labor, Employment & Migration Policy",
    category: "policy-briefs",
    date: "2026-05",
    domain: "Economic",
    topic: "Labor, Employment & Migration Policy",
    link: S,
    fileType: "PDF",
  },
  {
    id: "sample-pb-5",
    title: "Sample brief: Water and Sanitation Policy",
    category: "policy-briefs",
    summary: "Placeholder summary showing a record with no date or author.",
    domain: "Social",
    topic: "Water and Sanitation Policy",
    link: S,
    fileType: "PDF",
  },

  /* Policy Recommendations */
  {
    id: "sample-pr-1",
    title: "Sample recommendation paper: Green Economy",
    category: "policy-recommendations",
    summary: "Placeholder summary. APRF's recommendation summary will appear here.",
    date: "2026-10",
    domain: "Environmental",
    topic: "Green Economy",
    link: S,
    fileType: "PDF",
  },

  /* Research Articles */
  {
    id: "sample-ra-1",
    title: "Sample article: Digital Economy & Innovation Policy",
    category: "research-articles",
    summary: "Placeholder abstract. The article's official abstract will appear here.",
    date: "2026-08-14",
    authors: ["Author Name"],
    domain: "Economic",
    topic: "Digital Economy & Innovation Policy",
    link: S,
  },
  {
    id: "sample-ra-2",
    title: "Sample article: Healthcare Policy",
    category: "research-articles",
    date: "2026-04",
    authors: ["Author Name", "Co-author Name"],
    domain: "Social",
    topic: "Healthcare Policy",
    link: S,
  },

  /* Research Journals */
  {
    id: "sample-rj-1",
    title: "Sample journal volume",
    category: "research-journals",
    summary: "Placeholder description of the journal volume.",
    edition: "Volume 1, Issue 1",
    date: "2026",
    cover: cover("research"),
    link: S,
    fileType: "PDF",
  },

  /* Research Reports */
  {
    id: "sample-rr-1",
    title: "Sample report: Industrial, Investment & Trade Policy",
    category: "research-reports",
    summary: "Placeholder executive summary. The report's official summary will appear here.",
    date: "2026-06",
    authors: ["Author Name"],
    domain: "Economic",
    topic: "Industrial, Investment & Trade Policy",
    cover: cover("research"),
    link: S,
    fileType: "PDF",
  },
  {
    id: "sample-rr-2",
    title: "Sample report: Pollution Control and Waste Management",
    category: "research-reports",
    date: "2026-02",
    domain: "Environmental",
    topic: "Pollution Control and Waste Management",
    link: S,
    fileType: "PDF",
  },

  /* Review Papers */
  {
    id: "sample-rv-1",
    title: "Sample review: Fiscal & Monetary Policy",
    category: "review-papers",
    summary: "Placeholder abstract for a review paper.",
    date: "2026-03",
    authors: ["Author Name"],
    domain: "Economic",
    topic: "Fiscal & Monetary Policy",
    link: S,
  },

  /* Perspective Papers */
  {
    id: "sample-pp-1",
    title: "Sample perspective paper: Climate Action",
    category: "perspective-papers",
    summary: "Placeholder summary for a perspective paper.",
    date: "2026-09",
    authors: ["Author Name"],
    domain: "Environmental",
    topic: "Climate Action",
    link: S,
  },

  /* Opinions and Views */
  {
    id: "sample-ov-1",
    title: "Sample opinion piece",
    category: "opinions-and-views",
    summary: "Placeholder standfirst for an opinion piece.",
    date: "2026-11-02",
    authors: ["Author Name"],
    domain: "Social",
    link: S,
  },

  /* APRF Bulletin: newest is featured, the rest go to the archive */
  {
    id: "sample-b-3",
    title: "Sample bulletin edition",
    category: "aprf-bulletin",
    summary: "Placeholder description of what this bulletin edition covers.",
    edition: "Issue 3",
    date: "2026-12",
    cover: cover("updates"),
    link: S,
    fileType: "PDF",
  },
  {
    id: "sample-b-2",
    title: "Sample bulletin edition",
    category: "aprf-bulletin",
    edition: "Issue 2",
    date: "2026-09",
    cover: cover("updates"),
    link: S,
    fileType: "PDF",
  },
  {
    id: "sample-b-1",
    title: "Sample bulletin edition",
    category: "aprf-bulletin",
    edition: "Issue 1",
    date: "2026-06",
    link: S,
    fileType: "PDF",
  },

  /* Study Reports and Blogs: both types, so the type filter appears */
  {
    id: "sample-sr-1",
    title: "Sample study report: Education Policy",
    category: "study-reports",
    summary: "Placeholder summary for a study report.",
    date: "2026-10",
    domain: "Social",
    topic: "Education Policy",
    link: S,
    fileType: "PDF",
  },
  {
    id: "sample-sr-2",
    title: "Sample study report: Green Economy",
    category: "study-reports",
    date: "2026-05",
    domain: "Environmental",
    topic: "Green Economy",
    link: S,
    fileType: "PDF",
  },
  {
    id: "sample-bl-1",
    title: "Sample blog post",
    category: "blogs",
    summary: "Placeholder opening lines of a blog post.",
    date: "2026-11-28",
    authors: ["Author Name"],
    domain: "Economic",
    link: S,
  },
  {
    id: "sample-bl-2",
    title: "Sample blog post",
    category: "blogs",
    date: "2026-08-03",
    authors: ["Author Name"],
    domain: "Social",
    link: S,
  },
].map((item) => ({ ...item, sample: true }) as Publication);
