import Link from "next/link";
import { ArrowRight, FileSearch, Library } from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

export default function RecommendationLibrary({ text }: { text: PublicationsText["policyRecommendations"]["library"] }) {
  return (
    <section
      className="policy-rec-library section"
      id="policy-recommendation-library"
    >
      <div className="container">
        <div className="policy-rec-library-heading">
          <div>
            <span className="section-label">{text.label}</span>
            <h2 className="section-heading">{withGreen(text.heading)}</h2>
            <p className="section-description">{text.description}</p>
          </div>

          <div className="policy-rec-library-label">
            <Library size={19} />
            <span>{text.collectionLabel}</span>
          </div>
        </div>

        <PublicationListing
          categories="policy-recommendations"
          searchLabel={text.searchLabel}
        >
        <div className="policy-rec-library-empty">
          <div className="policy-rec-library-empty-icon">
            <FileSearch size={35} strokeWidth={1.4} />
          </div>
          <span className="policy-rec-library-empty-label">{text.emptyLabel}</span>
          <h3>{text.emptyTitle}</h3>
          <p>{text.emptyText}</p>
          <Link href="/contact" className="policy-rec-library-contact-link">
            {text.contactAction}
            <ArrowRight size={17} />
          </Link>
        </div>
        </PublicationListing>

        <div className="policy-rec-library-footer">
          {text.footer.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
