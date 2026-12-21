import { PieChart } from "lucide-react";
import { plural, shares } from "@/lib/admin/format";
import type { WebsiteOverview } from "@/lib/admin/dashboard";

type Slice = { slug: string; name: string; value: number };

/** Ring chart of research areas by domain; the legend beside it gives every value as text. */
function Ring({ data, total }: { data: Slice[]; total: number }) {
  const r = 58;
  const c = 2 * Math.PI * r;
  const gap = total && data.filter((d) => d.value).length > 1 ? 3 : 0;
  let offset = 0;
  return (
    <svg className="admin-ring" viewBox="0 0 160 160" role="img" aria-label={`${total} research areas: ${data.map((d) => `${d.name} ${d.value}`).join(", ")}`}>
      <circle cx="80" cy="80" r={r} className="admin-ring-track" />
      {total > 0 &&
        data.map((d) => {
          const len = (d.value / total) * c;
          const seg = (
            <circle
              key={d.slug}
              cx="80"
              cy="80"
              r={r}
              className={`admin-ring-seg is-${d.slug}`}
              strokeDasharray={`${Math.max(0, len - gap)} ${c}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 80 80)"
            >
              <title>{`${d.name}: ${d.value} research area${d.value === 1 ? "" : "s"}`}</title>
            </circle>
          );
          offset += len;
          return d.value ? seg : null;
        })}
      <text x="80" y="78" textAnchor="middle" className="admin-ring-value">{data.length}</text>
      <text x="80" y="98" textAnchor="middle" className="admin-ring-label">Domains</text>
    </svg>
  );
}

export default function DomainsPanel({ overview }: { overview: WebsiteOverview }) {
  const slices = overview.domains.map((d) => ({ slug: d.slug, name: d.name, value: d.areas }));
  const percent = shares(slices.map((s) => s.value));
  const total = overview.totals.areas;

  return (
    <section className="admin-panel-card" aria-labelledby="domains-title">
      <div className="admin-card-head">
        <h2 id="domains-title"><PieChart size={20} aria-hidden="true" /> Research Domains</h2>
      </div>
      <p className="admin-card-sub">Research areas in each domain</p>
      <div className="admin-ring-wrap">
        <Ring data={slices} total={total} />
        <ul className="admin-ring-legend">
          {slices.map((s, i) => (
            <li key={s.slug}>
              <span className={`admin-domain-dot is-${s.slug}`} aria-hidden="true" />
              <span>{s.name} Policy</span>
              <strong>{total ? `${percent[i]}%` : "–"}</strong>
              <small>{plural(s.value, "area")}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
