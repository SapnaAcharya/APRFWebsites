import Link from "next/link";
import { ArrowRight, FileSearch, Library } from "lucide-react";

export default function PolicyBriefLibrary() {
  return (
    <section
      className="policy-brief-library section"
      id="policy-brief-library"
    >
      <div className="container">
        <div className="policy-brief-library-heading">
          <div>
            <span className="section-label">PUBLICATION COLLECTION</span>
            <h2 className="section-heading">
              Explore Our <span className="green-text">Policy Briefs</span>
            </h2>
            <p className="section-description">
              Browse this collection for concise research insights and policy
              perspectives from APRF.
            </p>
          </div>

          <div className="policy-brief-library-label">
            <Library size={19} />
            <span>Policy Brief Collection</span>
          </div>
        </div>

        <div className="policy-brief-empty">
          <div className="policy-brief-empty-icon">
            <FileSearch size={34} strokeWidth={1.4} />
          </div>

          <span className="policy-brief-empty-label">
            PUBLICATION ARCHIVE
          </span>

          <h3>Policy Briefs Coming Soon</h3>

          <p>
            APRF policy briefs will be featured here as verified publications
            become available. Please check back for future research insights
            and policy resources.
          </p>

          <Link href="/contact" className="policy-brief-contact-link">
            Get in Touch
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="policy-brief-library-footer">
          <span>APRF PUBLICATIONS</span>
          <span>Policy Briefs</span>
        </div>
      </div>
    </section>
  );
}