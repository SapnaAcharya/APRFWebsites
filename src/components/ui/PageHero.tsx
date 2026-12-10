import Link from "next/link";
import type { ReactNode } from "react";

/**
 * The dark green banner at the top of every inner page (About, Policy
 * Research, Publications, Events, Contact…), so they all look the same.
 *
 *   <PageHero
 *     label="About APRF"
 *     title="Bridging research"
 *     accent="and real-world policy."
 *     intro="One or two sentences."
 *     breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
 *     actions={<Button href="/policy-research">Explore our research</Button>}
 *     aside={<SomeGraphic />}   // optional picture on the right
 *   />
 *
 * Styles: .ui-hero in src/app/design-system.css.
 */
export interface Crumb {
  label: string;
  href?: string; // leave out for the current page
}

export default function PageHero({
  label,
  title,
  accent,
  intro,
  breadcrumbs,
  actions,
  aside,
  id,
}: {
  label: string;
  title: string;
  /** Second line of the title, shown in mint. */
  accent?: string;
  intro?: ReactNode;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
  id?: string;
}) {
  return (
    <section className={`ui-hero${aside ? " has-aside" : ""}`} id={id}>
      <div className="ui-hero-inner">
        <div className="ui-hero-copy">
          {breadcrumbs && (
            <nav aria-label="Breadcrumb">
              <ol className="ui-breadcrumb">
                {breadcrumbs.map((c) => (
                  <li key={c.label}>
                    {c.href ? (
                      <Link href={c.href}>{c.label}</Link>
                    ) : (
                      <span aria-current="page">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <span className="ui-label">{label}</span>

          <h1>
            {title}
            {accent && <em> {accent}</em>}
          </h1>

          {intro && <p className="ui-hero-intro">{intro}</p>}

          {actions && <div className="ui-hero-actions">{actions}</div>}
        </div>

        {aside && <div className="ui-hero-aside">{aside}</div>}
      </div>
    </section>
  );
}
