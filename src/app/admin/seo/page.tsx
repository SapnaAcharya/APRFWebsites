import { Suspense } from "react";
import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getMediaLibrary } from "@/lib/admin/media";
import { PAGE_SEO_DEFAULTS } from "@/content/seo";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import SettingsTabs from "../SettingsTabs";
import Field from "../Field";
import SaveForm from "../SaveForm";
import { savePageSeo } from "../seo-actions";

export const metadata = { title: "Search & sharing" };

export default function SeoPage() {
  return <Suspense fallback={<p className="admin-loading">Loading…</p>}><Seo /></Suspense>;
}

async function Seo() {
  const admin = await requireAdmin();
  const [rows, library] = await Promise.all([
    prisma.pageSeo.findMany({ select: { path: true, title: true, description: true, imageId: true } }),
    getMediaLibrary(),
  ]);
  const images = library.filter((m) => m.mimeType.startsWith("image/"));
  const saved = new Map(rows.map((r) => [r.path, r]));

  return (
    <AdminShell admin={admin} current="/admin/site">
      <PageHeader
        title="Settings: Search & sharing"
        lead={<>The title and short description search engines show for each page, and the picture shown when a page is shared on social media. Open a page to edit it. An empty field uses the page&apos;s original (shown under it). Titles get “| APRF” added automatically, except the homepage&apos;s.</>}
      />
      <SettingsTabs current="/admin/seo" />
      {images.length === 0 && (
        <p className="admin-help">
          To add share pictures, first <Link href="/admin/media" className="admin-link">upload images in the Media Manager</Link>.
        </p>
      )}
      <div className="admin-panel-card admin-list-card">
      <ol className="admin-seo-list">
        {PAGE_SEO_DEFAULTS.map((page) => {
          const row = saved.get(page.path);
          const edited = !!row && ((row.title ?? "") !== page.title || (row.description ?? "") !== (page.description ?? "") || row.imageId !== null);
          const id = `seo-${page.path.replaceAll("/", "-") || "home"}`;
          return (
            <li key={page.path}>
              <details className="admin-fold-panel admin-seo-row">
                <summary>
                  <span className="admin-seo-name">
                    <strong>{page.name}</strong>
                    <code>{page.path}</code>
                  </span>
                  <span className="admin-seo-title">{row?.title || page.title}</span>
                  {edited ? <span className="admin-pill is-on">Edited</span> : row ? <span className="admin-pill">Stored</span> : <span className="admin-pill">Original</span>}
                </summary>
                <div className="admin-card">
                  <SaveForm action={savePageSeo} submitLabel="Save">
                    <input type="hidden" name="path" value={page.path} />
                    <Field id={`${id}-title`} name="title" label="Title" kind="text" value={row?.title ?? ""} help={`Original: ${page.title}`} />
                    <Field
                      id={`${id}-description`}
                      name="description"
                      label="Description"
                      kind="textarea"
                      value={row?.description ?? ""}
                      help={page.description ? `Original: ${page.description}` : "Original: the site's description."}
                    />
                    <div className="admin-field">
                      <label htmlFor={`${id}-image`}>Share picture</label>
                      <select id={`${id}-image`} name="imageId" defaultValue={row?.imageId ? String(row.imageId) : ""}>
                        <option value="">None</option>
                        {images.map((m) => (
                          <option key={m.id} value={m.id}>{m.altText || m.originalName}</option>
                        ))}
                      </select>
                    </div>
                  </SaveForm>
                </div>
              </details>
            </li>
          );
        })}
      </ol>
      </div>
    </AdminShell>
  );
}
