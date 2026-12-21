import { Suspense } from "react";
import { Info } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { getContentAnalytics } from "@/lib/admin/analytics";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";

export const metadata = { title: "Analytics" };

const SERIES = [
  { key: "publications", label: "Publications" },
  { key: "projects", label: "Projects" },
  { key: "events", label: "Events" },
  { key: "messages", label: "Messages" },
] as const;

export default function AnalyticsPage() {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Analytics />
    </Suspense>
  );
}

async function Analytics() {
  const admin = await requireAdmin();
  const data = await getContentAnalytics();
  const max = Math.max(1, ...data.months.flatMap((m) => SERIES.map((s) => m[s.key])));
  const totals = SERIES.map((s) => ({ ...s, total: data.months.reduce((n, m) => n + m[s.key], 0) }));
  const messageTotal = data.messageTypes.reduce((n, t) => n + t.n, 0);

  return (
    <AdminShell admin={admin} current="/admin/analytics">
      <PageHeader title="Analytics" lead="What was added to the website in the last 12 months, and what visitors asked through the contact form." />

      <p className="admin-note" role="note">
        <Info size={16} aria-hidden="true" /> Website visits and page views are not tracked yet, so they are not shown here.
      </p>

      <section className="admin-panel-card" aria-labelledby="growth-title">
        <div className="admin-card-head"><h2 id="growth-title">Added each month</h2></div>
        <ul className="admin-legend">
          {totals.map((s) => (
            <li key={s.key}><span className={`admin-swatch is-${s.key}`} aria-hidden="true" /> {s.label} <strong>{s.total}</strong></li>
          ))}
        </ul>
        <div className="admin-bars" role="img" aria-label={`Records added per month. ${totals.map((s) => `${s.label}: ${s.total}`).join(", ")}.`}>
          {data.months.map((m) => (
            <div key={m.label} className="admin-bar-month">
              <div className="admin-bar-group">
                {SERIES.map((s) => (
                  <span key={s.key} className={`admin-bar is-${s.key}`} style={{ height: `${(m[s.key] / max) * 100}%` }} title={`${m.label}: ${m[s.key]} ${s.label.toLowerCase()}`} />
                ))}
              </div>
              <small>{m.label}</small>
            </div>
          ))}
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <caption className="sr-only">Records added per month</caption>
            <thead>
              <tr><th scope="col">Month</th>{SERIES.map((s) => <th key={s.key} scope="col">{s.label}</th>)}</tr>
            </thead>
            <tbody>
              {[...data.months].reverse().map((m) => (
                <tr key={m.label}><th scope="row">{m.label}</th>{SERIES.map((s) => <td key={s.key}>{m[s.key]}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="admin-dash-row is-pair">
        <section className="admin-panel-card" aria-labelledby="inquiry-title">
          <div className="admin-card-head"><h2 id="inquiry-title">Messages by inquiry type</h2></div>
          {messageTotal === 0 ? <p className="admin-empty">No messages yet.</p> : (
            <ul className="admin-term-list">
              {data.messageTypes.map((t) => <li key={t.label}><span>{t.label}</span><strong>{t.n}</strong></li>)}
            </ul>
          )}
        </section>
        <section className="admin-panel-card" aria-labelledby="status-title">
          <div className="admin-card-head"><h2 id="status-title">Messages by status</h2></div>
          {messageTotal === 0 ? <p className="admin-empty">No messages yet.</p> : (
            <ul className="admin-term-list">
              {data.messageStatus.map((t) => <li key={t.label}><span>{t.label.charAt(0) + t.label.slice(1).toLowerCase()}</span><strong>{t.n}</strong></li>)}
            </ul>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
