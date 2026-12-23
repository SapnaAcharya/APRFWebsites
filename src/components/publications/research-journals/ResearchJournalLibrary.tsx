import Link from "next/link";
import {
  ArrowRight,
  FileSearch,
  Library,
} from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

export default function ResearchJournalLibrary({ text }: { text: PublicationsText["researchJournals"]["library"] }) {
  return (
    <section
      className="research-journal-library section"
      id="research-journal-library"
    >
      <div className="container">
        <div className="research-journal-library-heading">
          <div>
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>

            <p className="section-description">{text.description}</p>
          </div>

          <div className="research-journal-library-label">
            <Library size={19} />
            <span>{text.collectionLabel}</span>
          </div>
        </div>

        <PublicationListing
          categories="research-journals"
          searchLabel={text.searchLabel}
        >
        <div className="research-journal-empty">
          <div className="research-journal-empty-icon">
            <FileSearch size={35} strokeWidth={1.4} />
          </div>

          <span className="research-journal-empty-label">{text.emptyLabel}</span>

          <h3>{text.emptyTitle}</h3>

          <p>{text.emptyText}</p>

          <Link
            href="/contact"
            className="research-journal-contact-link"
          >
            {text.contactAction}
            <ArrowRight size={17} />
          </Link>
        </div>
        </PublicationListing>

        <div className="research-journal-library-footer">
          {text.footer.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}