import CollectionHeader from "@/components/publications/graphics/CollectionHeader";
import CollectionPlaceholder from "@/components/publications/graphics/CollectionPlaceholder";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

export default function PolicyBriefLibrary({ text, image = null }: { text: PublicationsText["policyBriefs"]["library"]; image?: PageImage | null }) {
  return (
    <section
      className="policy-brief-library section"
      id="policy-brief-library"
    >
      <div className="container">
        <CollectionHeader
          label={text.label}
          heading={withGreen(text.heading)}
          description={text.description}
          categories="policy-briefs"
          art="briefs"
          image={image}
          tabs={false}
        />

        <PublicationListing
          categories="policy-briefs"
          searchLabel={text.searchLabel}
          simple
        >
          <CollectionPlaceholder
            shape="brief"
            label={text.emptyLabel}
            title={text.emptyTitle}
            text={text.emptyText}
            contactLabel={text.contactAction}
          />
        </PublicationListing>

        <div className="policy-brief-library-footer">
          {text.footer.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}