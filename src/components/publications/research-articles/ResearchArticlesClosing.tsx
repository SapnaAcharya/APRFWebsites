import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function ResearchArticlesClosing() {
  return (
    <section className="research-articles-closing">
      <div className="container research-articles-closing-content">
        <div className="research-articles-closing-text">
          <span className="research-articles-closing-label">
            EVIDENCE · RESEARCH · DEVELOPMENT
          </span>

          <h2>
            Better Understanding.
            <span> Informed Perspectives.</span>
          </h2>

          <p>
            Explore APRF&apos;s research domains and other knowledge
            resources to learn more about policy and development issues.
          </p>

          <div className="research-articles-closing-actions">
            <Link
              href="/research"
              className="research-articles-closing-button"
            >
              Explore Research
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/publications"
              className="research-articles-closing-link"
            >
              All Publications
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div
          className="research-articles-closing-mark"
          aria-hidden="true"
        >
          <span>APRF</span>
          <span>RESEARCH FOR PROGRESS</span>
        </div>
      </div>
    </section>
  );
}