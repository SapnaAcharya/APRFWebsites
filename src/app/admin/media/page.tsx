import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { FileText, Search } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { COPY_PREFIX, MAX_ALT_TEXT, formatBytes, getMediaLibrary } from "@/lib/admin/media";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import { StatusPill } from "../ListParts";
import ConfirmSubmit from "../ConfirmSubmit";
import Field from "../Field";
import SaveForm from "../SaveForm";
import { deleteMedia, makeAllEditableCopies, makeEditableCopy, replaceMediaFile, updateMediaAlt } from "../media-actions";
import MediaUploadForm from "./MediaUploadForm";

export const metadata = { title: "Media" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
type Tab = "all" | "image" | "pdf";
const TABS: { value: Tab; label: string }[] = [
  { value: "all", label: "All files" },
  { value: "image", label: "Images" },
  { value: "pdf", label: "PDFs" },
];

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function AdminMediaPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <MediaLibrary searchParams={searchParams} />
    </Suspense>
  );
}

async function MediaLibrary({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const items = await getMediaLibrary();
  const type: Tab = params.type === "image" || params.type === "pdf" ? params.type : "all";
  const q = String(params.q ?? "").trim().slice(0, 100);
  const kind = (m: (typeof items)[number]) => (m.mimeType.startsWith("image/") ? "image" : "pdf");
  const counts: Record<Tab, number> = {
    all: items.length,
    image: items.filter((m) => kind(m) === "image").length,
    pdf: items.filter((m) => kind(m) === "pdf").length,
  };
  const copyNames = new Set(items.filter((m) => m.source === "UPLOAD").map((m) => m.originalName));
  const needCopy = items.filter((m) => m.source === "BUILT_IN" && kind(m) === "image" && !copyNames.has(`${COPY_PREFIX}${m.originalName}`)).length;
  const needle = q.toLowerCase();
  const shown = items.filter(
    (m) =>
      (type === "all" || kind(m) === type) &&
      (!needle || m.originalName.toLowerCase().includes(needle) || m.altText.toLowerCase().includes(needle)),
  );

  return (
    <AdminShell admin={admin} current="/admin/media">
      <PageHeader
        title="Media Manager"
        lead="Upload and manage images and PDFs. Choose images from the page and profile editors."
      />

      <div className="admin-media-layout">
        <section className="admin-panel-card" aria-labelledby="upload-title">
          <h2 id="upload-title" className="admin-card-title">Upload a file</h2>
          <MediaUploadForm />
        </section>

        {needCopy > 0 && (
          <section className="admin-panel-card" aria-labelledby="builtin-title">
            <h2 id="builtin-title" className="admin-card-title">Built-in images</h2>
            <SaveForm action={makeAllEditableCopies} submitLabel={`Make editable copies of all ${needCopy} built-in images`}>
              <p className="admin-help">
                The site ships with its own photos and drawings. This turns each one into a normal uploaded image that you can replace, describe or remove. The pages that showed a built-in photo by default switch to its copy; anything you already chose is left alone. You can still go back to the default in any image place.
              </p>
            </SaveForm>
          </section>
        )}

        <section className="admin-panel-card admin-list-card" aria-labelledby="library-title">
          <div className="admin-list-toolbar">
            <h2 id="library-title" className="sr-only">Library</h2>
            <nav className="admin-filters" aria-label="Filter files">
              {TABS.map((t) => (
                <Link
                  key={t.value}
                  href={`/admin/media?${new URLSearchParams({ ...(t.value === "all" ? {} : { type: t.value }), ...(q ? { q } : {}) })}`}
                  className="admin-filter"
                  aria-current={t.value === type ? "page" : undefined}
                >
                  {t.label} <span className="admin-count">{counts[t.value]}</span>
                </Link>
              ))}
            </nav>
            <form action="/admin/media" className="admin-list-search" role="search">
              {type !== "all" && <input type="hidden" name="type" value={type} />}
              <label htmlFor="media-search" className="sr-only">Search files by name or description</label>
              <span className="admin-search-box">
                <Search size={16} aria-hidden="true" />
                <input id="media-search" type="search" name="q" defaultValue={q} placeholder="Search files…" />
              </span>
              <button type="submit" className="admin-button is-secondary">Search</button>
            </form>
          </div>

          {shown.length === 0 ? (
            <p className="admin-empty admin-list-empty">
              {items.length === 0 ? "No files uploaded yet. The website is using its built-in photos." : "No files match."}
            </p>
          ) : (
            <ul className="admin-media-tiles">
              {shown.map((item) => {
                const isImage = item.mimeType.startsWith("image/");
                const locked = item.source !== "UPLOAD" || item.usedIn.length > 0;
                return (
                  <li key={item.id} className="admin-media-tile">
                    <div className="admin-media-tile-thumb">
                      {isImage ? (
                        <Image src={item.path} alt={item.altText} width={item.width ?? 640} height={item.height ?? 480} sizes="240px" />
                      ) : (
                        <a href={item.path} className="admin-media-doc" download>
                          <FileText size={34} aria-hidden="true" />
                          <span>PDF · Download<span className="sr-only"> {item.originalName}</span></span>
                        </a>
                      )}
                      <span className="admin-media-tile-badge">
                        {item.source === "BUILT_IN" ? (
                          <StatusPill tone="hidden">Built-in</StatusPill>
                        ) : item.usedIn.length ? (
                          <StatusPill tone="live">In use</StatusPill>
                        ) : null}
                      </span>
                    </div>
                    <div className="admin-media-tile-body">
                      <strong title={item.originalName}>{item.originalName}</strong>
                      <small>
                        {item.width && item.height ? `${item.width} × ${item.height} · ` : ""}
                        {formatBytes(item.size)} · {dateFormat.format(item.createdAt)}
                      </small>
                      {item.usedIn.length > 0 && <small className="admin-media-used">Used in: {item.usedIn.join(", ")}</small>}
                      <details className="admin-media-edit">
                        <summary>Edit<span className="sr-only"> {item.originalName}</span></summary>
                        <SaveForm action={updateMediaAlt} submitLabel="Save description">
                          <input type="hidden" name="id" value={item.id} />
                          <Field
                            id={`media-${item.id}-alt`}
                            name="altText"
                            label="Description"
                            kind="text"
                            value={item.altText}
                            required
                            help={isImage ? `What the image shows, at most ${MAX_ALT_TEXT} characters.` : `What the document is, at most ${MAX_ALT_TEXT} characters.`}
                          />
                        </SaveForm>
                        {item.source === "BUILT_IN" && isImage &&
                          (copyNames.has(`${COPY_PREFIX}${item.originalName}`) ? (
                            <p className="admin-help">An editable copy is in the library as &ldquo;{COPY_PREFIX}{item.originalName}&rdquo;.</p>
                          ) : (
                            <SaveForm action={makeEditableCopy} submitLabel="Make editable copy">
                              <input type="hidden" name="id" value={item.id} />
                              <p className="admin-help">Creates an uploaded copy you can replace or remove. Pages that show this image by default switch to the copy.</p>
                            </SaveForm>
                          ))}
                        {item.source === "UPLOAD" && (
                          <SaveForm action={replaceMediaFile} submitLabel="Replace file">
                            <input type="hidden" name="id" value={item.id} />
                            <div className="admin-field">
                              <label htmlFor={`media-${item.id}-file`}>Replace the file</label>
                              <input id={`media-${item.id}-file`} name="file" type="file" required accept={isImage ? "image/jpeg,image/png,image/webp,image/svg+xml" : "application/pdf"} />
                              <small className="admin-help">Keeps the description and every place that uses it.</small>
                            </div>
                          </SaveForm>
                        )}
                        {locked ? (
                          <p className="admin-help">
                            {item.source === "BUILT_IN" ? "Built-in site images cannot be deleted. Make an editable copy to replace or remove it." : "In use, so it cannot be deleted. Choose another file there first."}
                          </p>
                        ) : (
                          <form action={deleteMedia} className="admin-media-delete">
                            <input type="hidden" name="id" value={item.id} />
                            <ConfirmSubmit question={`Delete "${item.originalName}"? This cannot be undone.`} className="admin-button is-danger">
                              {isImage ? "Delete image" : "Delete PDF"}
                            </ConfirmSubmit>
                          </form>
                        )}
                      </details>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
