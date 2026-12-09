
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function OpinionsViewsClosing() {
  return (
    <section className="opinions-closing">
      <div className="container">
        <div className="opinions-closing-content">
          <span>IDEAS THAT MOVE POLICY FORWARD</span>

          <h2>
            Every Perspective
            <br />
            <span>Can Start a Conversation.</span>
          </h2>

          <p>
            Explore research and publications that contribute to
            deeper understanding of the policy challenges shaping
            Nepal and beyond.
          </p>

          <div className="opinions-closing-actions">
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

        <div className="opinions-closing-footer">
          <span>ECONOMIC DEVELOPMENT</span>
          <span>·</span>
          <span>SOCIAL PROGRESS</span>
          <span>·</span>
          <span>ENVIRONMENTAL SUSTAINABILITY</span>
        </div>
      </div>
    </section>
  );
}
