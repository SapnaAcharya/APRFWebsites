import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function PolicyBriefsClosing() {
  return (
    <section className="policy-briefs-closing">
      <div className="container policy-briefs-closing-content">
        <div>
          <span className="policy-briefs-closing-label">
            RESEARCH · KNOWLEDGE · POLICY
          </span>

          <h2>
            Evidence That Informs.
            <span> Knowledge That Matters.</span>
          </h2>

          <p>
            Explore APRF&apos;s research domains and discover how evidence-based
            perspectives can contribute to better policy discussions.
          </p>

          <div className="policy-briefs-closing-actions">
            <Link href="/research" className="policy-briefs-closing-button">
              Explore Research
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/publications"
              className="policy-briefs-closing-link"
            >
              All Publications
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="policy-briefs-closing-mark" aria-hidden="true">
          <span>APRF</span>
          <span>RESEARCH FOR PROGRESS</span>
        </div>
      </div>
    </section>
  );
}