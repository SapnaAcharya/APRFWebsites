import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function ResearchReportsClosing() {
  return (
    <section className="research-reports-closing">
      <div className="container research-reports-closing-content">
        <div className="research-reports-closing-text">
          <span className="research-reports-closing-label">
            EVIDENCE · ANALYSIS · DEVELOPMENT
          </span>

          <h2>
            Research That Explains.
            <span> Knowledge That Informs.</span>
          </h2>

          <p>
            Explore APRF&apos;s research domains and other publication
            collections to discover perspectives on policy and
            development challenges.
          </p>

          <div className="research-reports-closing-actions">
            <Link
              href="/research"
              className="research-reports-closing-button"
            >
              Explore Research
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/publications"
              className="research-reports-closing-link"
            >
              All Publications
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div
          className="research-reports-closing-mark"
          aria-hidden="true"
        >
          <span>APRF</span>
          <span>RESEARCH FOR PROGRESS</span>
        </div>
      </div>
    </section>
  );
}