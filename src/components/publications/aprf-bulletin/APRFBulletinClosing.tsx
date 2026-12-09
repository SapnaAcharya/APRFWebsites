import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function APRFBulletinClosing() {
  return (
    <section className="aprf-bulletin-closing">
      <div className="container aprf-bulletin-closing-content">
        <span className="section-label">APEX POLICY RESEARCH FOUNDATION</span>

        <h2>
          Sharing Knowledge. <span>Connecting Perspectives.</span>
        </h2>

        <p>
          Explore APRF&apos;s research, publications, and policy research domains.
        </p>

        <div className="aprf-bulletin-closing-actions">
          <Link href="/publications" className="primary-button">
            Explore Publications <ArrowUpRight size={17} />
          </Link>

          <Link href="/research" className="bulletin-outline-button">
            Explore Research
          </Link>
        </div>
      </div>
    </section>
  );
}