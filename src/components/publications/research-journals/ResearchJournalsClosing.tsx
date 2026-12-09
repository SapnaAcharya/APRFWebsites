import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function ResearchJournalsClosing() {
  return (
    <section className="research-journals-closing">
      <div className="container research-journals-closing-content">
        <div className="research-journals-closing-text">
          <span className="research-journals-closing-label">
            RESEARCH · SCHOLARSHIP · DEVELOPMENT
          </span>

          <h2>
            Ideas Worth Exploring.
            <span> Knowledge Worth Sharing.</span>
          </h2>

          <p>
            Explore APRF&apos;s research domains and other publication
            categories to discover different perspectives on
            policy and development.
          </p>

          <div className="research-journals-closing-actions">
            <Link
              href="/research"
              className="research-journals-closing-button"
            >
              Explore Research
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/publications"
              className="research-journals-closing-link"
            >
              All Publications
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div
          className="research-journals-closing-mark"
          aria-hidden="true"
        >
          <span>APRF</span>
          <span>RESEARCH FOR PROGRESS</span>
        </div>
      </div>
    </section>
  );
}