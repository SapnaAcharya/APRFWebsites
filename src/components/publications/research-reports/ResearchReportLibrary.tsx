import Link from "next/link";
import {
  ArrowRight,
  FileSearch,
  FileText,
  Library,
} from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";

export default function ResearchReportLibrary() {
  return (
    <section
      className="research-report-library section"
      id="research-report-library"
    >
      <div className="container">
        <div className="research-report-library-heading">
          <div>
            <span className="section-label">
              RESEARCH DOCUMENT COLLECTION
            </span>

            <h2 className="section-heading">
              Explore Research
              <span className="green-text"> Reports</span>
            </h2>

            <p className="section-description">
              Browse this collection for detailed research documents,
              reports, and analytical resources.
            </p>
          </div>

          <div className="research-report-library-label">
            <Library size={19} />
            <span>Research Report Collection</span>
          </div>
        </div>

        <PublicationListing
          categories="research-reports"
          searchLabel="Search research reports"
        >
        <div className="research-report-empty">
          <div className="research-report-empty-visual">
            <div className="research-report-document">
              <div className="research-report-document-icon">
                <FileText size={30} />
              </div>

              <span />
              <span />
              <span />
              <span className="research-report-document-short" />
            </div>

            <div className="research-report-search-icon">
              <FileSearch size={25} />
            </div>
          </div>

          <span className="research-report-empty-label">
            RESEARCH REPORT ARCHIVE
          </span>

          <h3>Research Reports Coming Soon</h3>

          <p>
            Verified research reports and their accompanying documents
            will be featured here as they become available. Please
            revisit this collection for future research resources.
          </p>

          <Link
            href="/contact"
            className="research-report-contact-link"
          >
            Contact APRF
            <ArrowRight size={17} />
          </Link>
        </div>
        </PublicationListing>

        <div className="research-report-library-footer">
          <span>APRF PUBLICATIONS</span>
          <span>Research Reports</span>
        </div>
      </div>
    </section>
  );
}