import { BookOpen } from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

export default function PerspectivePaperLibrary({ text }: { text: PublicationsText["perspectivePapers"]["library"] }) {
  return (
    <section
      className="section perspective-library"
      id="perspective-library"
    >
      <div className="container">
        <div className="perspective-library-heading">
          <div>
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>
          </div>

          <p className="section-description">{text.description}</p>
        </div>

        <PublicationListing
          categories="perspective-papers"
          searchLabel={text.searchLabel}
        >
          <div className="perspective-library-empty">
            <div className="perspective-empty-icon">
              <BookOpen size={30} />
            </div>

            <span>{text.emptyLabel}</span>

            <h3>{text.emptyTitle}</h3>

            <p>{text.emptyText}</p>
          </div>
        </PublicationListing>

        <div className="perspective-library-bottom">
          {text.footer.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
