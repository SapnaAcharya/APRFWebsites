import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getMediaLibrary } from "@/lib/admin/media";
import { getAdminPublication } from "@/lib/admin/publications";
import { categoryLabels, type PublicationCategory } from "@/data/publications";
import AdminShell from "../../AdminShell";
import ConfirmSubmit from "../../ConfirmSubmit";
import SaveForm from "../../SaveForm";
import EditorLayout, { SideCard, SideFacts } from "../../EditorLayout";
import { StatusPill } from "../../ListParts";
import { deletePublication, setPublicationPublished, updatePublication } from "../../publication-actions";
import PublicationForm from "../PublicationForm";

export const metadata = { title: "Edit publication" };

type Params = Promise<{ id: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export default function EditPublicationPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <EditPublication params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function EditPublication({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const created = (await searchParams).created === "1";

  const recordId = Number(id);
  if (!Number.isInteger(recordId)) notFound();
  const [record, library] = await Promise.all([getAdminPublication(recordId), getMediaLibrary()]);
  if (!record) notFound();

  const canPublish = record.fileId !== null || record.externalUrl !== "";
  const pdf = record.fileId !== null ? library.find((m) => m.id === record.fileId) : undefined;
  const authors = record.authors.split("\n").filter((line) => line.trim() !== "").length;

  const aside = (
    <>
      <SideCard id="pub-status-title" title="Status">
        <p className="admin-side-pills">
          <StatusPill tone={record.isPublished ? "live" : "draft"}>{record.isPublished ? "Published" : "Draft"}</StatusPill>
        </p>
        {record.isPublished ? (
          <p className="admin-help">
            On the website since {record.publishedAt ? dateFormat.format(record.publishedAt) : "—"}:{" "}
            <a href={`/publications/${record.slug}`} target="_blank" rel="noopener noreferrer">
              /publications/{record.slug}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        ) : (
          <p className="admin-help">
            Not on the website.{" "}
            {canPublish ? "Publish it when it is ready." : "Choose a PDF or enter a link, save, then publish."}
          </p>
        )}
        <SaveForm
          action={setPublicationPublished}
          submitLabel={record.isPublished ? "Unpublish" : "Publish"}
          className="admin-side-form"
        >
          <input type="hidden" name="id" value={record.id} />
          <input type="hidden" name="publish" value={record.isPublished ? "0" : "1"} />
        </SaveForm>
      </SideCard>

      <SideCard id="pub-facts-title" title="At a glance">
        <SideFacts
          items={[
            ["Type", categoryLabels[record.category as PublicationCategory] ?? record.category],
            ["Domain", record.domain],
            ["Research area", record.topic],
            ["Date", record.date],
            ["Authors", authors ? `${authors} named` : ""],
            ["PDF", pdf ? pdf.originalName : ""],
            ["Link", record.externalUrl ? "Added" : ""],
            ["Last changed", dateFormat.format(record.updatedAt)],
          ]}
        />
      </SideCard>

      <SideCard id="pub-delete-title" title="Delete" tone="danger">
        <form action={deletePublication}>
          <input type="hidden" name="id" value={record.id} />
          <p className="admin-help">
            Removes this publication from the website and the admin. Its PDF and cover image stay in the Media Manager.
          </p>
          <ConfirmSubmit
            question={`Delete "${record.title}"? This cannot be undone.`}
            className="admin-button is-danger"
          >
            Delete publication
          </ConfirmSubmit>
        </form>
      </SideCard>
    </>
  );

  return (
    <AdminShell admin={admin} current="/admin/publications">
      <EditorLayout
        back={{ href: "/admin/publications", label: "All publications" }}
        title={record.title}
        lead="Edit the details, file and cover below, then save. Publishing is in the Status box."
        view={record.isPublished ? { href: `/publications/${record.slug}`, label: "View on website" } : null}
        aside={aside}
      >
        {created && (
          <p className="admin-saved admin-editor-flash" role="status">
            Saved as a draft.
          </p>
        )}
        <PublicationForm
          action={updatePublication}
          record={record}
          images={library.filter((m) => m.mimeType.startsWith("image/"))}
          pdfs={library.filter((m) => m.mimeType === "application/pdf")}
          submitLabel="Save changes"
        />
      </EditorLayout>
    </AdminShell>
  );
}
