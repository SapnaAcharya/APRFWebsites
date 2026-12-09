import Link from "next/link";
import {
  ArrowRight,
  FileSearch,
  Library,
} from "lucide-react";

export default function ResearchArticleLibrary() {
  return (
    <section
      className="research-article-library section"
      id="research-article-library"
    >
      <div className="container">
        <div className="research-article-library-heading">
          <div>
            <span className="section-label">
              RESEARCH COLLECTION
            </span>

            <h2 className="section-heading">
              Discover Research
              <span className="green-text"> Articles</span>
            </h2>

            <p className="section-description">
              A dedicated space for research articles, analytical
              discussions, and scholarly contributions.
            </p>
          </div>

          <div className="research-article-library-label">
            <Library size={19} />
            <span>Research Article Collection</span>
          </div>
        </div>

        <div className="research-article-empty">
          <div className="research-article-empty-icon">
            <FileSearch size={35} strokeWidth={1.4} />
          </div>

          <span className="research-article-empty-label">
            ARTICLE ARCHIVE
          </span>

          <h3>Research Articles Coming Soon</h3>

          <p>
            Research articles will be featured here as verified
            publications become available. Visit this collection again
            to explore future research and analytical contributions.
          </p>

          <Link
            href="/contact"
            className="research-article-contact-link"
          >
            Contact APRF
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="research-article-library-footer">
          <span>APRF PUBLICATIONS</span>
          <span>Research Articles</span>
        </div>
      </div>
    </section>
  );
}