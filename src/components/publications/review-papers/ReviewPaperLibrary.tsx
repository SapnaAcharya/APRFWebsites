import { BookOpen } from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";

export default function ReviewPaperLibrary() {
  return (
    <section id="review-library" className="review-library section">
      <div className="container">
        <div className="review-library-heading">
          <span className="section-label">PUBLICATION COLLECTION</span>

          <h2 className="section-heading">
            Review Paper Library.
          </h2>

          <p className="section-description">
            Explore review papers and research syntheses as verified
            publications become available.
          </p>
        </div>

        <PublicationListing
          categories="review-papers"
          searchLabel="Search review papers"
        >
          <div className="review-library-empty">
            <div className="review-empty-icon">
              <BookOpen size={34} />
            </div>

            <span className="review-empty-label">
              APRF PUBLICATIONS
            </span>

            <h3>Review Papers Coming Soon</h3>

            <p>
              Review papers will be featured here as publication materials
              become available. Please check back for future updates.
            </p>
          </div>
        </PublicationListing>
      </div>
    </section>
  );
}
