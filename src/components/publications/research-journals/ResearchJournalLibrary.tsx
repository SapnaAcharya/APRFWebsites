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
export default function ResearchJournalLibrary({ text, image = null }: { text: PublicationsText["researchJournals"]["library"]; image?: PageImage | null }) {
  return (
    <section
      className="research-journal-library section"
      id="research-journal-library"
    >
      <div className="container">
        <CollectionHeader
          label={text.label}
          heading={withGreen(text.heading)}
          description={text.description}
          categories={"research-journals"}
          art="articles"
          image={image}
          tabs={false}
        />

        <PublicationListing
          categories={"research-journals"}
          searchLabel={text.searchLabel}
        >
          <CollectionPlaceholder
            shape="journal"
            label={text.emptyLabel}
            title={text.emptyTitle}
            text={text.emptyText}
            contactLabel={text.contactAction}
          />
        </PublicationListing>

        <div className="research-journal-library-footer">
          {text.footer.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
