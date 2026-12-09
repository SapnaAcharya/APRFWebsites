
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function PolicyRecommendationsClosing() {
  return (
    <section className="policy-rec-closing">
      <div className="container">
        <div className="policy-rec-closing-content">
          <span className="policy-rec-closing-label">
            RESEARCH THAT INFORMs POLICY
          </span>

          <h2>
            Better Policy Begins
            <br />
            With <span>Better Evidence.</span>
          </h2>

          <p>
            Explore the research domains shaping important
            economic, social, and environmental policy discussions.
            Discover how evidence and informed perspectives can
            contribute to sustainable development.
          </p>

          <div className="policy-rec-closing-actions">
            <Link
              href="/research"
              className="policy-rec-closing-primary"
            >
              Explore Our Research
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/publications"
              className="policy-rec-closing-secondary"
            >
              Explore Publications
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="policy-rec-closing-bottom">
          <span>ECONOMIC POLICY</span>
          <span className="policy-rec-closing-dot" />
          <span>SOCIAL POLICY</span>
          <span className="policy-rec-closing-dot" />
          <span>ENVIRONMENTAL POLICY</span>
        </div>
      </div>
    </section>
  );
}
