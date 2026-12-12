import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InsightsScene, PerspectivesScene, DecisionsScene } from "./PolicyBriefScenes";

/*
 * About Policy Briefs: three parts, each a drawn scene beside its existing
 * title and description. Everything is visible at once: no scroll steps,
 * numbering or animation, so it does not suggest a fixed APRF process.
 * Styles: .pb-* and .ps-* in src/styles/pages/publications/policy-briefs.css.
 */

const domains = [
  { name: "Economic", href: "/policy-research/economic", tone: "economic" },
  { name: "Social", href: "/policy-research/social", tone: "social" },
  { name: "Environmental", href: "/policy-research/environmental", tone: "environmental" },
];

export default function PolicyBriefsIntroduction() {
  return (
    <section className="policy-briefs-intro section">
      <div className="container">
        <div className="policy-briefs-intro-heading">
          <div>
            <span className="section-label">ABOUT POLICY BRIEFS</span>
            <h2 className="section-heading">
              Research Made Accessible.
              <span className="green-text"> Insights Made Relevant.</span>
            </h2>
          </div>

          <p className="section-description">
            Policy briefs communicate research findings and policy issues in
            a focused, accessible format. They help readers engage with
            evidence, understand key considerations, and explore relevant
            policy perspectives.
          </p>
        </div>

        <div className="pb-scenes fam-policy">
          <article className="pb-scene-card">
            <div className="pb-scene-art">
              <InsightsScene />
            </div>
            <h3>Research-Based Insights</h3>
            <p>
              Presenting research and evidence in a concise format to help
              readers understand important policy issues.
            </p>
          </article>

          <article className="pb-scene-card">
            <div className="pb-scene-art">
              <PerspectivesScene />
            </div>
            <h3>Policy Perspectives</h3>
            <p>
              Highlighting relevant perspectives and considerations around
              economic, social, and environmental policy.
            </p>
            <ul className="pb-scene-links">
              {domains.map(({ name, href, tone }) => (
                <li key={name}>
                  <Link href={href} className={`tone-${tone}`}>
                    {name}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article className="pb-scene-card">
            <div className="pb-scene-art">
              <DecisionsScene />
            </div>
            <h3>Informed Decisions</h3>
            <p>
              Making research knowledge more accessible to policymakers,
              institutions, practitioners, and interested readers.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
