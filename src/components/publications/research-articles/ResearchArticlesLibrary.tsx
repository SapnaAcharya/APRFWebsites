import CollectionHeader from "@/components/publications/graphics/CollectionHeader";
import CollectionPlaceholder from "@/components/publications/graphics/CollectionPlaceholder";
import PublicationListing from "@/components/publications/PublicationListing";

export default function ResearchArticleLibrary() {
  return (
    <section
      className="research-article-library section"
      id="research-article-library"
    >
      <div className="container">
        <CollectionHeader
          label="RESEARCH COLLECTION"
          heading={
            <>
              Discover Research <span className="green-text">Articles</span>
            </>
          }
          description="A dedicated space for research articles, analytical discussions, and scholarly contributions."
          categories="research-articles"
          art="articles"
          tabs={false}
        />

        <PublicationListing
          categories="research-articles"
          searchLabel="Search research articles"
          simple
        >
          <CollectionPlaceholder
            shape="article"
            label="ARTICLE ARCHIVE"
            title="Research Articles Coming Soon"
            text="Research articles will be featured here as verified publications become available. Visit this collection again to explore future research and analytical contributions."
            contactLabel="Contact APRF"
          />
        </PublicationListing>

        <div className="research-article-library-footer">
          <span>APRF PUBLICATIONS</span>
          <span>Research Articles</span>
        </div>
      </div>
    </section>
  );
}
