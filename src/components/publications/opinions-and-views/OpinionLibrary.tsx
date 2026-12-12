import { BookOpen } from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";

export default function OpinionLibrary() {
  return (
    <section className="section opinions-library" id="opinion-library">
      <div className="container">
        <div className="opinions-library-heading">
          <div>
            <span className="section-label">
              OPINION & COMMENTARY COLLECTION
            </span>

            <h2 className="section-heading">
              Explore the{" "}
              <span className="green-text">Opinion Library</span>
            </h2>
          </div>

          <p className="section-description">
            Discover perspectives and commentary across APRF&apos;s
            areas of policy research.
          </p>
        </div>

        <PublicationListing
          categories="opinions-and-views"
          searchLabel="Search opinions, topics or authors"
        >
          <div className="opinions-library-empty">
            <div className="opinions-empty-icon">
              <BookOpen size={30} />
            </div>

            <span>EDITORIAL LIBRARY</span>

            <h3>Opinions and Views Coming Soon</h3>

            <p>
              Opinion articles, expert commentary, and policy
              perspectives will be published here as verified
              contributions become available.
            </p>
          </div>
        </PublicationListing>

        <div className="opinions-library-bottom">
          <span>APRF PUBLICATIONS</span>
          <span>Economic · Social · Environmental</span>
        </div>
      </div>
    </section>
  );
}
