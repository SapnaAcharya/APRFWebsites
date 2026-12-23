import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { LIBRARY_TYPES, getContentLibrary, type LibraryType } from "@/lib/admin/library";
import { timeAgo } from "@/lib/admin/dashboard";
import { parseStoredEventDate, storedEventDateToIso } from "@/lib/content/events";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import { RowActions, StatusPill } from "../ListParts";

export const metadata = { title: "Content Library" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default function ContentLibraryPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Library searchParams={searchParams} />
    </Suspense>
  );
}

async function Library({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const q = one(params.q).trim().slice(0, 100);
  const type = LIBRARY_TYPES.find((t) => t.value === one(params.type))?.value;
  const state = one(params.state) === "draft" ? "draft" : "all";

  const all = await getContentLibrary();
  const matches = (needle: string, text: string) => text.toLowerCase().includes(needle.toLowerCase());
  const scoped = all.filter((i) => (!type || i.type === type) && (!q || matches(q, `${i.title} ${i.detail}`)));
  const rows = scoped.filter((i) => state === "all" || !i.published);
  const typeLabel = (t: LibraryType) => LIBRARY_TYPES.find((x) => x.value === t)?.label.replace(/s$/, "") ?? t;
  const href = (next: { type?: string; state?: string }) => {
    const search = new URLSearchParams();
    if (q) search.set("q", q);
    const t = "type" in next ? next.type : type;
    const s = "state" in next ? next.state : state;
    if (t) search.set("type", t);
    if (s && s !== "all") search.set("state", s);
    const text = search.toString();
    return `/admin/content-library${text ? `?${text}` : ""}`;
  };

  return (
    <AdminShell admin={admin} current="/admin/content-library">
      <PageHeader title="Content Library" lead="Search and edit publications, projects, events, and people in one place." />

      <div className="admin-panel-card admin-list-card">
        <div className="admin-list-toolbar">
          <form action="/admin/content-library" method="get" className="admin-search" role="search">
            {type && <input type="hidden" name="type" value={type} />}
            {state !== "all" && <input type="hidden" name="state" value={state} />}
            <label className="sr-only" htmlFor="library-q">Search the library</label>
            <input id="library-q" name="q" type="search" defaultValue={q} placeholder="Search by title or detail" maxLength={100} />
            <button type="submit" className="admin-button">Search</button>
          </form>
          <nav className="admin-filters" aria-label="Filter by kind of content">
            <Link href={href({ type: undefined })} className="admin-filter" aria-current={!type ? "page" : undefined}>
              All <span className="admin-count">{all.filter((i) => !q || matches(q, `${i.title} ${i.detail}`)).length}</span>
            </Link>
            {LIBRARY_TYPES.map((t) => (
              <Link key={t.value} href={href({ type: t.value })} className="admin-filter" aria-current={type === t.value ? "page" : undefined}>
                {t.label}{" "}
                <span className="admin-count">{all.filter((i) => i.type === t.value && (!q || matches(q, `${i.title} ${i.detail}`))).length}</span>
              </Link>
            ))}
            <Link href={href({ state: state === "draft" ? "all" : "draft" })} className="admin-filter" aria-current={state === "draft" ? "page" : undefined}>
              Drafts and hidden only
            </Link>
          </nav>
        </div>

        {rows.length === 0 ? (
          <p className="admin-empty admin-list-empty">{all.length === 0 ? "Nothing here yet." : "Nothing matches your search."}</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th scope="col">Title</th>
                  <th scope="col">Kind</th>
                  <th scope="col">Detail</th>
                  <th scope="col">Status</th>
                  <th scope="col">Updated</th>
                  <th scope="col"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.key}>
                    <th scope="row"><Link href={r.edit}>{r.title}</Link></th>
                    <td>{typeLabel(r.type)}</td>
                    <td className="admin-cell-muted">{r.detail}</td>
                    <td><StatusPill tone={r.published ? "live" : "draft"}>{r.type === "person" ? (r.published ? "Shown" : "Hidden") : r.published ? "Published" : "Draft"}</StatusPill></td>
                    <td><time dateTime={r.updatedAt instanceof Date ? r.updatedAt.toISOString() : storedEventDateToIso(r.updatedAt)}>{timeAgo(r.updatedAt instanceof Date ? r.updatedAt : new Date(parseStoredEventDate(r.updatedAt)))}</time></td>
                    <td><RowActions name={r.title} view={r.view} edit={r.edit} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
