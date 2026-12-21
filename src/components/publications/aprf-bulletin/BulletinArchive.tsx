
import { CalendarDays, FileText } from "lucide-react";
import CollectionPlaceholder from "@/components/publications/graphics/CollectionPlaceholder";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/* One icon per archive feature, in order */
const FEATURE_ICONS = [CalendarDays, FileText];

export default function BulletinArchive({ text }: { text: PublicationsText["aprfBulletin"]["archive"] }) {
  return (
    <section
      className="section aprf-bulletin-archive"
      id="bulletin-archive"
    >
      <div className="container">
        <div className="aprf-bulletin-section-heading">
          <div>
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>

            <p className="section-description">{text.description}</p>
          </div>
        </div>

        <PublicationListing
          categories="aprf-bulletin"
          offset={1}
          searchLabel={text.searchLabel}
          emptyAfterOffset={
            <CollectionPlaceholder
              shape="bulletin"
              label={text.emptyLabel}
              title={text.noEarlierTitle}
              text={text.noEarlierText}
              link={false}
            />
          }
        >
          <CollectionPlaceholder
            shape="bulletin"
            label={text.emptyLabel}
            title={text.emptyTitle}
            text={text.emptyText}
            link={false}
          >
            <div className="aprf-bulletin-archive-features">
              {text.features.map((feature, i) => {
                const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
                return (
                  <span key={i}>
                    <Icon size={15} />
                    {feature}
                  </span>
                );
              })}
            </div>
          </CollectionPlaceholder>
        </PublicationListing>
      </div>
    </section>
  );
}
