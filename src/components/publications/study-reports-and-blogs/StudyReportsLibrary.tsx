import { FileText, Newspaper } from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";

export default function StudyReportsLibrary() {
  return (
    <section
      id="study-reports-library"
      className="study-library section"
    >
      <div className="container">
        <div className="study-library-heading">
          <span className="section-label">PUBLICATION COLLECTION</span>

          <h2 className="section-heading">
            Explore Reports and Ideas.
          </h2>

          <p className="section-description">
            Discover research studies, detailed reports, and accessible
            discussions as publication materials become available.
          </p>
        </div>

        <PublicationListing
          categories={["study-reports", "blogs"]}
          searchLabel="Search reports and blogs"
        >
          <div className="study-library-empty">
            <div className="study-library-empty-icons">
              <FileText size={25} />
              <Newspaper size={25} />
            </div>

            <span className="study-library-empty-label">
              APRF PUBLICATIONS
            </span>

            <h3>Publications Coming Soon</h3>

            <p>
              Study reports and blog articles will be featured here as
              verified publication materials become available.
            </p>
          </div>
        </PublicationListing>
      </div>
    </section>
  );
}
