"use client";

import { ArrowUpRight, Quote } from "lucide-react";
import { withGreen } from "@/lib/content/accent";
import { PublicationCard } from "@/components/publications/PublicationListing";
import { usePublications } from "@/components/publications/PublicationsContext";
import type { PublicationsText } from "@/content/pages/publications";

/* How many opinions the section features: the newest published ones. */
const FEATURED_COUNT = 3;

/*
 * Featured Perspectives: the newest published Opinions and Views, drawn with
 * the same card as the list below (Admin → Publications). With no published
 * opinion yet, the section keeps its empty-state box, worded in Admin → Page
 * wording → Publications → Opinions and Views.
 */
export default function FeaturedPerspectives({ text }: { text: PublicationsText["opinionsAndViews"]["featured"] }) {
  const featured = usePublications("opinions-and-views").slice(0, FEATURED_COUNT);

  return (
    <section className="opinions-featured">
      <div className="container">
        <div className="opinions-featured-heading">
          <div>
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>
          </div>

          <p className="section-description">{text.description}</p>
        </div>

        {featured.length > 0 ? (
          <div className="pub-listing opinions-featured-list">
            <div className="pub-grid">
              {featured.map((item, i) => (
                <PublicationCard key={item.id} item={item} showCategory={false} wide={false} latest={i === 0} />
              ))}
            </div>
          </div>
        ) : (
          <div className="opinions-featured-empty">
            <div className="opinions-featured-decoration">
              <Quote size={34} />
            </div>

            <span>{text.emptyLabel}</span>

            <h3>{text.emptyTitle}</h3>

            <p>{text.emptyText}</p>

            <a href="#opinion-library">
              {text.linkText}
              <ArrowUpRight size={17} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
