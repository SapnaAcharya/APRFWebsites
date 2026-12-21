import Link from "next/link";
import { renderAccent } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";

/** domainLinks: one jump link per domain, titled as on the homepage research cards. */
export default function PolicyDomainsHero({
  text,
  domainLinks,
}: {
  text: PolicyResearchText["hub"]["hero"];
  domainLinks: { label: string; href: string }[];
}) {
  return (
    <section className="pr-domains-hero">
      <div className="pr-domains-hero-grid" aria-hidden="true" />
      <div className="pr-domains-hero-glow" aria-hidden="true" />

      {/* Same breadcrumb as the publication and domain heroes: pinned to the
          top edge of the hero, current page in green */}
      <nav className="container pr-domains-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-current="page">{text.breadcrumb}</li>
        </ol>
      </nav>

      <div className="container pr-domains-hero-container">
        <span className="pr-domains-hero-label">
          <span />
          {text.label}
        </span>

        <h1>{renderAccent(text.heading, (s, k) => <span key={k}>{s}</span>)}</h1>

        <p>{text.description}</p>

        <div className="pr-domains-hero-links">
          {domainLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
