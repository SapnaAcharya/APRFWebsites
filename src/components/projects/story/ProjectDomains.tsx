import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { projectPages, type ProjectPageKey } from "./projectPages";

/*
 * Where projects will appear (Ongoing and Completed): one slot per research
 * domain, each with the domain's photograph. No project is named, because
 * APRF has not yet supplied verified project details; render real cards
 * inside each slot from a data file when it does.
 * Content: projectPages.ts. Styles: .ods-* in src/app/projects/projects-story.css.
 */
const DOMAINS = [
  { key: "economic", title: "Economic Policy Research", href: "/policy-research/economic", image: "/images/research/economic-policy.webp" },
  { key: "social", title: "Social Policy Research", href: "/policy-research/social", image: "/images/research/social-policy.webp" },
  { key: "environmental", title: "Environmental Policy Research", href: "/policy-research/environmental", image: "/images/research/environmental-policy.webp" },
];

export default function ProjectDomains({ page }: { page: ProjectPageKey }) {
  const { domains } = projectPages[page];
  const titleId = `${page}-domains-title`;

  return (
    <section className="ods" id="project-list" aria-labelledby={titleId}>
      <div className="container">
        <header className="o-heading">
          <span className="section-label">{domains.label}</span>
          <h2 id={titleId} className="section-heading">
            {domains.heading} <span className="green-text">Projects.</span>
          </h2>
          <p>{domains.text}</p>
        </header>

        <div className="ods-grid">
          {DOMAINS.map((d) => (
            <article key={d.key} className={`ods-card is-${d.key}`}>
              <div className="ods-photo">
                <Image src={d.image} alt="" fill sizes="(max-width: 900px) 100vw, 380px" />
              </div>
              <div className="ods-body">
                <h3>{d.title}</h3>
                <div className="ods-slot">
                  <strong>{domains.slotTitle}</strong>
                  <small>{domains.slotText}</small>
                </div>
                <Link href={d.href} className="ods-link">
                  Explore the research area
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="ods-note">
          <Mail size={17} aria-hidden="true" />
          <span>
            {domains.note}{" "}
            <Link href="/contact">get in touch with APRF</Link>.
          </span>
        </p>
      </div>
    </section>
  );
}
