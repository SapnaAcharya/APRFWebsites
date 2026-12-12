import { BookOpen } from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";

export default function PerspectivePaperLibrary() {
  return (
    <section
      className="section perspective-library"
      id="perspective-library"
    >
      <div className="container">
        <div className="perspective-library-heading">
          <div>
            <span className="section-label">
              PERSPECTIVE PAPER COLLECTION
            </span>

            <h2 className="section-heading">
              Explore the{" "}
              <span className="green-text">Paper Library</span>
            </h2>
          </div>

          <p className="section-description">
            Discover analytical perspectives and publications
            addressing important policy and development questions.
          </p>
        </div>

        <PublicationListing
          categories="perspective-papers"
          searchLabel="Search papers, topics or authors"
        >
          <div className="perspective-library-empty">
            <div className="perspective-empty-icon">
              <BookOpen size={30} />
            </div>

            <span>PUBLICATION COLLECTION</span>

            <h3>Perspective Papers Coming Soon</h3>

            <p>
              APRF perspective papers will be featured here as
              verified publications become available.
            </p>
          </div>
        </PublicationListing>

        <div className="perspective-library-bottom">
          <span>APRF PUBLICATIONS</span>
          <span>Economic · Social · Environmental</span>
        </div>
      </div>
    </section>
  );
}
