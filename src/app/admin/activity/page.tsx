import { Suspense } from "react";
import Link from "next/link";
import { requireSuperAdmin } from "@/lib/auth/session";
import { ACTIVITY_ACTIONS, getActivity, parseActivityFilter, type ActivityFilter } from "@/lib/admin/activity";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import { ACTION_WORDS, ENTITY_LINKS } from "@/lib/admin/entities";

export const metadata = { title: "Activity logs" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const when = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const TONES: Record<string, string> = { CREATE: "live", UPDATE: "done", DELETE: "danger", LOGIN: "hidden", LOGOUT: "hidden" };

export default function ActivityPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Activity searchParams={searchParams} />
    </Suspense>
  );
}

/** A link to this screen with some filters changed. */
function hrefWith(filter: ActivityFilter, change: Partial<ActivityFilter>) {
  const f = { ...filter, page: 1, ...change };
  const q = new URLSearchParams();
  if (f.action) q.set("action", f.action.toLowerCase());
  if (f.entity) q.set("entity", f.entity);
  if (f.page > 1) q.set("page", String(f.page));
  const s = q.toString();
  return `/admin/activity${s ? `?${s}` : ""}`;
}

async function Activity({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireSuperAdmin();
  const filter = parseActivityFilter(await searchParams);
  const { total, rows, entities, pages } = await getActivity(filter);
  const label = (entity: string) => ENTITY_LINKS[entity]?.label ?? entity;

  return (
    <AdminShell admin={admin} current="/admin/activity">
      <PageHeader
        title="Activity Logs"
        lead="Every change made in the admin, and every sign-in, newest first. Records are kept for accountability and cannot be edited or deleted here."
      />

      <div className="admin-panel-card admin-list-card">
        <div className="admin-list-toolbar">
          <nav className="admin-filters" aria-label="Filter by action">
            <Link href={hrefWith(filter, { action: null })} className="admin-filter" aria-current={filter.action === null ? "page" : undefined}>
              All
            </Link>
            {ACTIVITY_ACTIONS.map((a) => (
              <Link key={a} href={hrefWith(filter, { action: a })} className="admin-filter" aria-current={filter.action === a ? "page" : undefined}>
                {ACTION_WORDS[a]}
              </Link>
            ))}
          </nav>
          <form className="admin-list-search" action="/admin/activity">
            {filter.action && <input type="hidden" name="action" value={filter.action.toLowerCase()} />}
            <label htmlFor="activity-entity" className="sr-only">Area</label>
            <select id="activity-entity" name="entity" defaultValue={filter.entity ?? ""}>
              <option value="">All areas</option>
              {entities.map((e) => (
                <option key={e} value={e}>
                  {label(e)}
                </option>
              ))}
            </select>
            <button type="submit" className="admin-button is-secondary">Apply</button>
          </form>
        </div>

        <p className="admin-list-count" role="status">
          {total === 0 ? "No records match." : `${total} record${total === 1 ? "" : "s"}${pages > 1 ? ` · page ${filter.page} of ${pages}` : ""}`}
        </p>

        {rows.length > 0 && (
          <div className="admin-table-wrap">
            <table className="admin-table admin-list-table admin-activity-table">
              <thead>
                <tr>
                  <th scope="col">When</th>
                  <th scope="col">Who</th>
                  <th scope="col">Action</th>
                  <th scope="col">Area</th>
                  <th scope="col">Details</th>
                  <th scope="col">IP address</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const where = ENTITY_LINKS[r.entity];
                  return (
                    <tr key={r.id}>
                      <td className="admin-nowrap">
                        <time dateTime={r.createdAt.toISOString()}>{when.format(r.createdAt)}</time>
                      </td>
                      <td>
                        {r.admin ? (
                          <>
                            <strong>{r.admin.name}</strong>
                            <small className="admin-cell-sub">{r.admin.email}</small>
                          </>
                        ) : (
                          <span className="admin-not-set">Removed user</span>
                        )}
                      </td>
                      <td>
                        <span className={`admin-status-pill is-${TONES[r.action] ?? "hidden"}`}>{ACTION_WORDS[r.action] ?? r.action}</span>
                      </td>
                      <td>{where?.href ? <Link href={where.href} className="admin-link">{where.label}</Link> : label(r.entity)}</td>
                      <td className="admin-activity-details">{r.details || <span className="admin-not-set">—</span>}</td>
                      <td className="admin-nowrap">{r.ipAddress || <span className="admin-not-set">—</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {pages > 1 && (
          <nav className="admin-pager" aria-label="Pages">
            {filter.page > 1 ? <Link href={hrefWith(filter, { page: filter.page - 1 })} className="admin-button is-secondary">Newer</Link> : <span />}
            {filter.page < pages && <Link href={hrefWith(filter, { page: filter.page + 1 })} className="admin-button is-secondary">Older</Link>}
          </nav>
        )}
      </div>
    </AdminShell>
  );
}
