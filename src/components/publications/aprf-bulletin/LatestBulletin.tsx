
import {
  BookOpen,
  FileText,
  ArrowUpRight,
} from "lucide-react";

export default function LatestBulletin() {
  return (
    <section
      className="section latest-bulletin-section"
      id="latest-bulletin"
    >
      <div className="container">
        <div className="aprf-bulletin-section-heading">
          <div>
            <span className="section-label">
              FEATURED EDITION
            </span>

            <h2 className="section-heading">
              Latest <span className="green-text">Bulletin.</span>
            </h2>

            <p className="section-description">
              Explore the latest updates and highlights from APRF.
            </p>
          </div>

          <span className="aprf-bulletin-edition-label">
            <BookOpen size={15} />
            LATEST EDITION
          </span>
        </div>

        <div className="aprf-bulletin-featured-empty">
          <div className="aprf-bulletin-document-visual">
            <div className="aprf-bulletin-document">
              <span className="aprf-bulletin-document-logo">
                APRF
              </span>
              <FileText size={55} strokeWidth={1.1} />
              <span>INSTITUTIONAL BULLETIN</span>
              <div className="aprf-bulletin-document-lines">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>

          <div className="aprf-bulletin-featured-content">
            <span className="section-label">
              PUBLICATION UPDATE
            </span>

            <h3>Bulletin Editions Coming Soon</h3>

            <p>
              APRF bulletin editions and related publication
              materials will be featured here when they become
              available.
            </p>

            <a href="/publications" className="text-button">
              Explore All Publications
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
