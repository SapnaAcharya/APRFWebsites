import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { getTaxonomy } from "@/lib/admin/taxonomy";
import { plural } from "@/lib/admin/format";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";

export const metadata = { title: "Categories & Tags" };

export default function CategoriesPage() {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Categories />
    </Suspense>
  );
}

async function Categories() {
  const admin = await requireAdmin();
  const tax = await getTaxonomy();

  return (
    <AdminShell admin={admin} current="/admin/categories">
      <PageHeader
        title="Categories & Tags"
        lead="Manage the types and topics used to organise website content."
      />

      <div className="admin-dash-row">
        <section className="admin-panel-card" aria-labelledby="types-title">
          <div className="admin-card-head">
            <h2 id="types-title">Publication types</h2>
            <Link href="/admin/publications" className="admin-link">Publications</Link>
          </div>
          <p className="admin-card-sub">Each type has its own page on the website.</p>
          <ul className="admin-term-list">
            {tax.types.map((t) => (
              <li key={t.id}><span>{t.label}</span><strong>{t.count}</strong></li>
            ))}
          </ul>
          {tax.unknownTypes > 0 && <p className="admin-help">{plural(tax.unknownTypes, "record")} use a type the website no longer lists.</p>}
        </section>

        <section className="admin-panel-card" aria-labelledby="domains-title">
          <div className="admin-card-head">
            <h2 id="domains-title">Research domains</h2>
            <Link href="/admin/research-areas" className="admin-link">Policy Research</Link>
          </div>
          <p className="admin-card-sub">Publications and projects filed under each policy domain.</p>
          <ul className="admin-term-list">
            {tax.domains.map((d) => (
              <li key={d.label}>
                <span>{d.label}</span>
                <small>{plural(d.publications, "publication")} · {plural(d.projects, "project")}</small>
              </li>
            ))}
            <li className="is-muted">
              <span>No domain</span>
              <small>{plural(tax.noDomain.publications, "publication")} · {plural(tax.noDomain.projects, "project")}</small>
            </li>
          </ul>
        </section>

        <section className="admin-panel-card" aria-labelledby="topics-title">
          <div className="admin-card-head">
            <h2 id="topics-title">Topics (tags)</h2>
          </div>
          <p className="admin-card-sub">Used on publications and projects, matched without regard to capital letters.</p>
          {tax.topics.length === 0 ? (
            <p className="admin-empty">No topics used yet. Add one when editing a publication or project.</p>
          ) : (
            <ul className="admin-term-list">
              {tax.topics.map((t) => (
                <li key={t.label}>
                  <span>{t.label}</span>
                  <small>{plural(t.publications, "publication")} · {plural(t.projects, "project")}</small>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
