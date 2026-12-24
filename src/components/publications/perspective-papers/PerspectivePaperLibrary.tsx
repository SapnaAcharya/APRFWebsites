import CollectionHeader from "@/components/publications/graphics/CollectionHeader";
import CollectionPlaceholder from "@/components/publications/graphics/CollectionPlaceholder";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import PublicationListing from "@/components/publications/PublicationListing";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/*
 * Same layout as the Policy Briefs and Research Articles libraries: a centred
 * collection header with a drawing, the searchable list, a drawn "coming
 * soon" state while there are no records, and a closing line. Search and
 * filters stay on, so nothing that worked before is lost.
 */
export default function PerspectivePaperLibrary({ text, image = null }: { text: PublicationsText["perspectivePapers"]["library"]; image?: PageImage | null }) {
  return (
    <section
      className="section perspective-library"
      id="perspective-library"
    >
      <div className="container">
        <CollectionHeader
          label={text.label}
          heading={withGreen(text.heading)}
          description={text.description}
          categories={"perspective-papers"}
          art="briefs"
          image={image}
          tabs={false}
        />

        <PublicationListing
          categories={"perspective-papers"}
          searchLabel={text.searchLabel}
        >
          <CollectionPlaceholder
            shape="perspective"
            label={text.emptyLabel}
            title={text.emptyTitle}
            text={text.emptyText}
            link={false}
          />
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
