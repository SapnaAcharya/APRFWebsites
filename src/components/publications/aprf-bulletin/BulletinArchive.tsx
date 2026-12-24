
import type { ReactNode } from "react";
import { CalendarDays, FileText } from "lucide-react";
import CollectionHeader from "@/components/publications/graphics/CollectionHeader";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import CollectionPlaceholder from "@/components/publications/graphics/CollectionPlaceholder";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/* One icon per archive feature, in order */
const FEATURE_ICONS = [CalendarDays, FileText];

export default function BulletinArchive({ text, image = null, featured = null }: { text: PublicationsText["aprfBulletin"]["archive"]; image?: PageImage | null; /** the newest edition, drawn between the header and the list of earlier ones */ featured?: ReactNode }) {
  return (
    <section
      className="section aprf-bulletin-archive"
      id="bulletin-archive"
    >
      <div className="container">
        <CollectionHeader
          label={text.label}
          heading={withGreen(text.heading)}
          description={text.description}
          categories="aprf-bulletin"
          art="briefs"
          image={image}
          tabs={false}
        />

        {featured}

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

        <div className="research-article-library-footer">
          {(text.footer ?? []).map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
