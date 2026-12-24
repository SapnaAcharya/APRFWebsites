import CollectionHeader from "@/components/publications/graphics/CollectionHeader";
import CollectionPlaceholder from "@/components/publications/graphics/CollectionPlaceholder";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/*
 * The Blogs collection, like the Policy Briefs library: centred header with a
 * drawing (or an admin photo), the searchable list of published blog records,
 * a drawn "coming soon" state while there are none, and a closing line.
 * Records: Admin → Publications → type "Blog".
 */
export default function BlogLibrary({ text, image = null, contactHref = "/contact" }: { text: PublicationsText["blogs"]["library"]; image?: PageImage | null; contactHref?: string }) {
  return (
    <section className="section" id="blog-library">
      <div className="container">
        <CollectionHeader
          label={text.label}
          heading={withGreen(text.heading)}
          description={text.description}
          categories="blogs"
          art="articles"
          image={image}
          tabs={false}
        />

        <PublicationListing categories="blogs" searchLabel={text.searchLabel}>
          <CollectionPlaceholder
            shape="article"
            label={text.emptyLabel}
            title={text.emptyTitle}
            text={text.emptyText}
            contactLabel={text.contactAction}
            contactHref={contactHref}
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
