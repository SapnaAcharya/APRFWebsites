import CollectionHeader from "@/components/publications/graphics/CollectionHeader";
import CollectionPlaceholder from "@/components/publications/graphics/CollectionPlaceholder";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

export default function ResearchArticleLibrary({ text, image = null }: { text: PublicationsText["researchArticles"]["library"]; image?: PageImage | null }) {
  return (
    <section
      className="research-article-library section"
      id="research-article-library"
    >
      <div className="container">
        <CollectionHeader
          label={text.label}
          heading={withGreen(text.heading)}
          description={text.description}
          categories="research-articles"
          art="articles"
          image={image}
          tabs={false}
        />

        <PublicationListing
          categories="research-articles"
          searchLabel={text.searchLabel}
          simple
        >
          <CollectionPlaceholder
            shape="article"
            label={text.emptyLabel}
            title={text.emptyTitle}
            text={text.emptyText}
            contactLabel={text.contactAction}
          />
        </PublicationListing>

        <div className="research-article-library-footer">
          {text.footer.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
