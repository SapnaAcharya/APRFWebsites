import Link from "next/link";
import {
  ArrowRight,
  FileSearch,
  Library,
} from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";

export default function ResearchJournalLibrary() {
  return (
    <section
      className="research-journal-library section"
      id="research-journal-library"
    >
      <div className="container">
        <div className="research-journal-library-heading">
          <div>
            <span className="section-label">
              JOURNAL COLLECTION
            </span>

            <h2 className="section-heading">
              Explore Research
              <span className="green-text"> Journals</span>
            </h2>

            <p className="section-description">
              A dedicated space for scholarly publications and
              research-based contributions.
            </p>
          </div>

          <div className="research-journal-library-label">
            <Library size={19} />
            <span>Research Journal Collection</span>
          </div>
        </div>

        <PublicationListing
          categories="research-journals"
          searchLabel="Search research journals"
        >
        <div className="research-journal-empty">
          <div className="research-journal-empty-icon">
            <FileSearch size={35} strokeWidth={1.4} />
          </div>

          <span className="research-journal-empty-label">
            JOURNAL ARCHIVE
          </span>

          <h3>Research Journals Coming Soon</h3>

          <p>
            Journal information and verified publications will be
            featured here as materials become available. Please
            revisit this collection for future academic and
            research resources.
          </p>

          <Link
            href="/contact"
            className="research-journal-contact-link"
          >
            Contact APRF
            <ArrowRight size={17} />
          </Link>
        </div>
        </PublicationListing>

        <div className="research-journal-library-footer">
          <span>APRF PUBLICATIONS</span>
          <span>Research Journals</span>
        </div>
      </div>
    </section>
  );
}