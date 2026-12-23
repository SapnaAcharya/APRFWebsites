import { BookOpen } from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";
import type { PublicationsText } from "@/content/pages/publications";

export default function ReviewPaperLibrary({ text }: { text: PublicationsText["reviewPapers"]["library"] }) {
  return (
    <section id="review-library" className="review-library section">
      <div className="container">
        <div className="review-library-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{text.heading}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <PublicationListing
          categories="review-papers"
          searchLabel={text.searchLabel}
        >
          <div className="review-library-empty">
            <div className="review-empty-icon">
              <BookOpen size={34} />
            </div>

            <span className="review-empty-label">{text.emptyLabel}</span>

            <h3>{text.emptyTitle}</h3>

            <p>{text.emptyText}</p>
          </div>
        </PublicationListing>
      </div>
    </section>
  );
}
