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
export default function StudyReportsLibrary({ text, image = null }: { text: PublicationsText["studyReports"]["library"]; image?: PageImage | null }) {
  return (
    <section
      id="study-reports-library"
      className="study-library section"
    >
      <div className="container">
        <CollectionHeader
          label={text.label}
          heading={withGreen(text.heading)}
          description={text.description}
          categories={["study-reports", "blogs"]}
          art="articles"
          image={image}
          tabs={false}
        />

        <PublicationListing
          categories={["study-reports", "blogs"]}
          searchLabel={text.searchLabel}
        >
          <CollectionPlaceholder
            shape="study"
            label={text.emptyLabel}
            title={text.emptyTitle}
            text={text.emptyText}
            link={false}
          />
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
