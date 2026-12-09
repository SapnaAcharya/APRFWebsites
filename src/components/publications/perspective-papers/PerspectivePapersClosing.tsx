
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function PerspectivePapersClosing() {
  return (
    <section className="perspective-closing">
      <div className="container">
        <div className="perspective-closing-content">
          <span>THINKING BEYOND CONVENTIONAL APPROACHES</span>

          <h2>
            Deeper Perspectives.
            <br />
            <span>Better Policy Understanding.</span>
          </h2>

          <p>
            Explore research and publications that encourage
            critical thinking and contribute to a deeper
            understanding of development challenges.
          </p>

          <div className="perspective-closing-actions">
            <Link href="/research">
              Explore Our Research
              <ArrowRight size={18} />
            </Link>

            <Link href="/publications">
              All Publications
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="perspective-closing-footer">
          <span>RESEARCH</span>
          <span>·</span>
          <span>ANALYSIS</span>
          <span>·</span>
          <span>POLICY PERSPECTIVES</span>
        </div>
      </div>
    </section>
  );
}
