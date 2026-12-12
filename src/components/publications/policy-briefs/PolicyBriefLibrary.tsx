import CollectionHeader from "@/components/publications/graphics/CollectionHeader";
import CollectionPlaceholder from "@/components/publications/graphics/CollectionPlaceholder";
import PublicationListing from "@/components/publications/PublicationListing";

export default function PolicyBriefLibrary() {
  return (
    <section
      className="policy-brief-library section"
      id="policy-brief-library"
    >
      <div className="container">
        <CollectionHeader
          label="PUBLICATION COLLECTION"
          heading={
            <>
              Explore Our <span className="green-text">Policy Briefs</span>
            </>
          }
          description="Browse this collection for concise research insights and policy perspectives from APRF."
          categories="policy-briefs"
          art="briefs"
          tabs={false}
        />

        <PublicationListing
          categories="policy-briefs"
          searchLabel="Search policy briefs"
          simple
        >
          <CollectionPlaceholder
            shape="brief"
            label="PUBLICATION ARCHIVE"
            title="Policy Briefs Coming Soon"
            text="APRF policy briefs will be featured here as verified publications become available. Please check back for future research insights and policy resources."
          />
        </PublicationListing>

        <div className="policy-brief-library-footer">
          <span>APRF PUBLICATIONS</span>
          <span>Policy Briefs</span>
        </div>
      </div>
    </section>
  );
}