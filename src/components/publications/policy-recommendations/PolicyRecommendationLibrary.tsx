import Link from "next/link";
import { ArrowRight, FileSearch, Library } from "lucide-react";
import PublicationListing from "@/components/publications/PublicationListing";

export default function RecommendationLibrary() {
  return (
    <section
      className="policy-rec-library section"
      id="policy-recommendation-library"
    >
      <div className="container">
        <div className="policy-rec-library-heading">
          <div>
            <span className="section-label">PUBLICATION COLLECTION</span>
            <h2 className="section-heading">
              Explore Policy <span className="green-text">Recommendations</span>
            </h2>
            <p className="section-description">
              Browse evidence-informed perspectives and practical policy options
              from APRF.
            </p>
          </div>

          <div className="policy-rec-library-label">
            <Library size={19} />
            <span>Policy Recommendation Library</span>
          </div>
        </div>

        <PublicationListing
          categories="policy-recommendations"
          searchLabel="Search policy recommendations"
        >
        <div className="policy-rec-library-empty">
          <div className="policy-rec-library-empty-icon">
            <FileSearch size={35} strokeWidth={1.4} />
          </div>
          <span className="policy-rec-library-empty-label">RECOMMENDATION ARCHIVE</span>
          <h3>Policy Recommendations Coming Soon</h3>
          <p>
            Verified policy recommendations will be added here as they become
            available. Please check back for future research and policy
            resources.
          </p>
          <Link href="/contact" className="policy-rec-library-contact-link">
            Contact APRF
            <ArrowRight size={17} />
          </Link>
        </div>
        </PublicationListing>

        <div className="policy-rec-library-footer">
          <span>APRF PUBLICATIONS</span>
          <span>Policy Recommendations</span>
        </div>
      </div>
    </section>
  );
}
