import { BookOpen } from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

export default function OpinionLibrary({ text }: { text: PublicationsText["opinionsAndViews"]["library"] }) {
  return (
    <section className="section opinions-library" id="opinion-library">
      <div className="container">
        <div className="opinions-library-heading">
          <div>
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>
          </div>

          <p className="section-description">{text.description}</p>
        </div>

        <PublicationListing
          categories="opinions-and-views"
          searchLabel={text.searchLabel}
        >
          <div className="opinions-library-empty">
            <div className="opinions-empty-icon">
              <BookOpen size={30} />
            </div>

            <span>{text.emptyLabel}</span>

            <h3>{text.emptyTitle}</h3>

            <p>{text.emptyText}</p>
          </div>
        </PublicationListing>

        <div className="opinions-library-bottom">
          {text.footer.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
