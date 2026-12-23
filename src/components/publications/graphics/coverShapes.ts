import type { PublicationCategory } from "@/data/publications";
import type { CoverShape } from "./publicationTypes";

/** The drawing (TypeCover) used for each category when there is no real cover. */
export const coverShapes: Record<PublicationCategory, CoverShape> = {
  "policy-briefs": "brief",
  "policy-recommendations": "recommendation",
  "research-articles": "article",
  "research-journals": "journal",
  "research-reports": "report",
  "review-papers": "review",
  "perspective-papers": "perspective",
  "opinions-and-views": "opinion",
  "aprf-bulletin": "bulletin",
  "study-reports": "study",
  blogs: "article",
};
