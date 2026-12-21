import Link from "next/link";
import {
  ArrowRight,
  FileSearch,
  FileText,
  Library,
} from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

export default function ResearchReportLibrary({ text }: { text: PublicationsText["researchReports"]["library"] }) {
  return (
    <section
      className="research-report-library section"
      id="research-report-library"
    >
      <div className="container">
        <div className="research-report-library-heading">
          <div>
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>

            <p className="section-description">{text.description}</p>
          </div>

          <div className="research-report-library-label">
            <Library size={19} />
            <span>{text.collectionLabel}</span>
          </div>
        </div>

        <PublicationListing
          categories="research-reports"
          searchLabel={text.searchLabel}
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

          <span className="research-report-empty-label">{text.emptyLabel}</span>

          <h3>{text.emptyTitle}</h3>

          <p>{text.emptyText}</p>

          <Link
            href="/contact"
            className="research-report-contact-link"
          >
            {text.contactAction}
            <ArrowRight size={17} />
          </Link>
        </div>
        </PublicationListing>

        <div className="research-report-library-footer">
          {text.footer.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}