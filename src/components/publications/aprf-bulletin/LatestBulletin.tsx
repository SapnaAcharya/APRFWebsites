
import { BookOpen, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/**
 * The newest edition. As its own section it has a heading; with `embedded`
 * (inside the bulletin collection) only the featured edition is drawn, so the
 * collection reads: header, newest edition, earlier editions, footer.
 */
export default function LatestBulletin({ text, embedded = false }: { text: PublicationsText["aprfBulletin"]["latest"]; embedded?: boolean }) {
  const featured = (
        <PublicationListing
          categories="aprf-bulletin"
          limit={1}
          layout="feature"
        >
        <div className="aprf-bulletin-featured-empty">
          <div className="aprf-bulletin-document-visual">
            <div className="aprf-bulletin-document">
              <span className="aprf-bulletin-document-logo">
                APRF
              </span>
              <span className="abd-stripe" aria-hidden="true">
                <i className="tone-economic" />
                <i className="tone-social" />
                <i className="tone-environmental" />
              </span>
              <span className="abd-cols" aria-hidden="true">
                <i className="abd-figure" />
                <b />
                <b />
              </span>
              <span>{text.documentLabel}</span>
              <div className="aprf-bulletin-document-lines">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>

          <div className="aprf-bulletin-featured-content">
            <span className="section-label">{text.emptyLabel}</span>

            <h3>{text.emptyTitle}</h3>

            <p>{text.emptyText}</p>

            <Link href="/publications" className="text-button">
              {text.linkText}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        </PublicationListing>
  );

  if (embedded) return <div className="latest-bulletin-embedded" id="latest-bulletin">{featured}</div>;

  return (
    <section
      className="section latest-bulletin-section"
      id="latest-bulletin"
    >
      <div className="container">
        <div className="aprf-bulletin-section-heading">
          <div>
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>

            <p className="section-description">{text.description}</p>
          </div>

          <span className="aprf-bulletin-edition-label">
            <BookOpen size={15} />
            {text.editionLabel}
          </span>
        </div>

        {featured}
      </div>
    </section>
  );
}
