import Link from "next/link";

const domainLinks = [
  { label: "Economic Policy Research", href: "#economic-domain" },
  { label: "Social Policy Research", href: "#social-domain" },
  { label: "Environmental Policy Research", href: "#environmental-domain" },
];

export default function PolicyDomainsHero() {
  return (
    <section className="pr-domains-hero">
      <div className="pr-domains-hero-grid" aria-hidden="true" />
      <div className="pr-domains-hero-glow" aria-hidden="true" />

      <div className="container pr-domains-hero-container">
        <nav className="pr-domains-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span className="current">Policy Research</span>
        </nav>

        <span className="pr-domains-hero-label">
          <span />
          POLICY RESEARCH
        </span>

        <h1>
          Policy Research
          <span> Domains</span>
        </h1>

        <p>
          APRF&apos;s policy research is organised across three domains:
          Economic, Social and Environmental Policy Research. Each
          domain brings together focused research areas.
        </p>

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
