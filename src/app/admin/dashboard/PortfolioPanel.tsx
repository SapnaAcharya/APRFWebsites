import Link from "next/link";
import { ArrowRight, Table2 } from "lucide-react";
import { plural } from "@/lib/admin/format";
import type { WebsiteOverview } from "@/lib/admin/dashboard";

/** A count with a thin bar scaled to the largest figure in the table. */
function PortfolioCell({ value, max, note }: { value: number; max: number; note?: string }) {
  return (
    <td>
      <span className="admin-portfolio-value">{value}</span>
      <span className="admin-portfolio-bar" aria-hidden="true">
        <span style={{ width: `${(value / max) * 100}%` }} />
      </span>
      {note && <small className="admin-overview-note">{note}</small>}
    </td>
  );
}

/** Published work in each policy domain. */
export default function PortfolioPanel({ overview }: { overview: WebsiteOverview }) {
  const { domains, totals, untagged } = overview;
  const max = Math.max(1, ...domains.flatMap((d) => [d.areas, d.publications, d.ongoing + d.completed]));
  const untaggedCount = untagged.publications + untagged.projects;

  return (
    <section className="admin-panel-card" aria-labelledby="portfolio-title">
      <div className="admin-card-head">
        <h2 id="portfolio-title"><Table2 size={20} aria-hidden="true" /> Research Portfolio</h2>
        <Link href="/admin/research-areas" className="admin-link">Policy Research <ArrowRight size={14} aria-hidden="true" /></Link>
      </div>
      <p className="admin-card-sub">Published work in each policy domain · {plural(totals.people, "person", "people")} on the team and board</p>
      <div className="admin-table-wrap">
        <table className="admin-table admin-portfolio">
          <thead>
            <tr>
              <th scope="col">Policy domain</th>
              <th scope="col">Research areas</th>
              <th scope="col">Publications</th>
              <th scope="col">Projects</th>
            </tr>
          </thead>
          <tbody>
            {domains.map((d) => (
              <tr key={d.slug}>
                <th scope="row">
                  <a href={d.view} target="_blank" rel="noopener noreferrer" className="admin-portfolio-name">
                    <span className={`admin-domain-dot is-${d.slug}`} aria-hidden="true" />
                    {d.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </th>
                <PortfolioCell value={d.areas} max={max} />
                <PortfolioCell value={d.publications} max={max} />
                <PortfolioCell value={d.ongoing + d.completed} max={max} note={`${d.ongoing} ongoing · ${d.completed} completed`} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {untaggedCount > 0 && <p className="admin-help">Not counted above: {plural(untaggedCount, "published record")} without a research domain.</p>}
    </section>
  );
}
