import { FileText, Newspaper } from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";
import type { PublicationsText } from "@/content/pages/publications";

export default function StudyReportsLibrary({ text }: { text: PublicationsText["studyReports"]["library"] }) {
  return (
    <section
      id="study-reports-library"
      className="study-library section"
    >
      <div className="container">
        <div className="study-library-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{text.heading}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <PublicationListing
          categories={["study-reports", "blogs"]}
          searchLabel={text.searchLabel}
        >
          <div className="study-library-empty">
            <div className="study-library-empty-icons">
              <FileText size={25} />
              <Newspaper size={25} />
            </div>

            <span className="study-library-empty-label">{text.emptyLabel}</span>

            <h3>{text.emptyTitle}</h3>

            <p>{text.emptyText}</p>
          </div>
        </PublicationListing>
      </div>
    </section>
  );
}
