/*
 * Publication types and families: the one place the publication graphics
 * read from (category cards, library map, covers).
 *
 * Titles and descriptions are the site's existing wording, word for word.
 * The four family names and the grouping are a presentation proposal and
 * are pending APRF approval.
 */

export type FamilyId = "research" | "policy" | "perspectives" | "updates";

export type CoverShape =
  | "brief"
  | "article"
  | "journal"
  | "report"
  | "bulletin"
  | "recommendation"
  | "opinion"
  | "perspective"
  | "review"
  | "study";

export interface PublicationFamily {
  id: FamilyId;
  name: string;
}

export interface PublicationType {
  slug: string;
  title: string;
  description: string;
  href: string;
  family: FamilyId;
  cover: CoverShape;
}

/* Pending APRF approval: family names and grouping */
export const families: PublicationFamily[] = [
  { id: "research", name: "Research" },
  { id: "policy", name: "Policy" },
  { id: "perspectives", name: "Perspectives" },
  { id: "updates", name: "Updates" },
];

export const publicationTypes: PublicationType[] = [
  {
    slug: "research-articles",
    title: "Research Articles",
    description:
      "Articles presenting research, analysis, and perspectives on policy and development.",
    href: "/publications/research-articles",
    family: "research",
    cover: "article",
  },
  {
    slug: "research-journals",
    title: "Research Journals",
    description:
      "A category for research journal publications and scholarly contributions.",
    href: "/publications/research-journals",
    family: "research",
    cover: "journal",
  },
  {
    slug: "research-reports",
    title: "Research Reports",
    description:
      "Detailed research documents presenting analysis, evidence, and findings.",
    href: "/publications/research-reports",
    family: "research",
    cover: "report",
  },
  {
    slug: "review-papers",
    title: "Review Papers",
    description:
      "A category for review-based research and examination of existing knowledge.",
    href: "/publications/review-papers",
    family: "research",
    cover: "review",
  },
  {
    slug: "policy-briefs",
    title: "Policy Briefs",
    description:
      "Concise research-based documents presenting policy issues and relevant insights.",
    href: "/publications/policy-briefs",
    family: "policy",
    cover: "brief",
  },
  {
    slug: "policy-recommendations",
    title: "Policy Recommendations",
    description:
      "Research-informed recommendations addressing policy questions and priorities.",
    href: "/publications/policy-recommendations",
    family: "policy",
    cover: "recommendation",
  },
  {
    slug: "opinions-and-views",
    title: "Opinions and Views",
    description:
      "Commentary and viewpoints on relevant policy and development issues.",
    href: "/publications/opinions-and-views",
    family: "perspectives",
    cover: "opinion",
  },
  {
    slug: "perspective-papers",
    title: "Perspective Papers",
    description:
      "Analytical perspectives exploring policy themes and emerging questions.",
    href: "/publications/perspectives",
    family: "perspectives",
    cover: "perspective",
  },
  {
    slug: "aprf-bulletin",
    title: "APRF Bulletin",
    description:
      "A dedicated space for APRF bulletin publications and institutional updates.",
    href: "/publications/aprf-bulletin",
    family: "updates",
    cover: "bulletin",
  },
  {
    slug: "study-reports-and-blogs",
    title: "Study Reports and Blogs",
    description:
      "A space for study reports and blog content covering research and policy topics.",
    href: "/publications/study-reports-and-blogs",
    family: "updates",
    cover: "study",
  },
];

export const typesInFamily = (family: FamilyId) =>
  publicationTypes.filter((type) => type.family === family);
