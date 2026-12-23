import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getAdminResearchArea, DOMAIN_NAMES } from "@/lib/admin/research-areas";
import { getMediaLibrary } from "@/lib/admin/media";
import { AREA_ICONS, areaIconLabel } from "@/components/policy-research/areaRegistry";
import AdminShell from "../../AdminShell";
import ConfirmSubmit from "../../ConfirmSubmit";
import Field from "../../Field";
import SaveForm from "../../SaveForm";
import ImagePicker from "../../ImagePicker";
import EditorLayout, { SideCard, SideFacts } from "../../EditorLayout";
import { StatusPill } from "../../ListParts";
import { deleteResearchArea, saveResearchArea } from "../../research-area-actions";

export const metadata = { title: "Edit research area" };
type Params = Promise<{ id: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function EditResearchAreaPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Editor params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Editor({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  const [area, query, library] = await Promise.all([getAdminResearchArea(id), searchParams, getMediaLibrary()]);
  if (!area) notFound();

  const images = library.filter((item) => item.mimeType.startsWith("image/"));
  const imageId = area.image ? (images.find((item) => item.path === area.image?.path)?.id ?? null) : null;
  const prefix = `area-${area.id}`;
  const page = `/policy-research/${area.domain}`;

  const aside = (
    <>
      <SideCard id="area-status-title" title="Status">
        <p className="admin-side-pills">
          <StatusPill tone={area.isActive ? "live" : "draft"}>{area.isActive ? "Shown" : "Hidden"}</StatusPill>
          <StatusPill tone="hidden">{area.isOriginal ? "Original area" : "New area"}</StatusPill>
        </p>
        <p className="admin-help">
          {area.isOriginal
            ? "One of the original areas: its hand-drawn illustration is kept. It can be hidden but not deleted."
            : "Added in the admin: the website uses a general illustration unless an image is chosen."}{" "}
          Show, hide and reorder areas on the Policy Research list.
        </p>
      </SideCard>

      <SideCard id="area-facts-title" title="At a glance">
        <SideFacts
          items={[
            ["Domain", DOMAIN_NAMES[area.domain]],
            ["Number", area.number],
            ["Focus points", area.focus.length ? String(area.focus.length) : ""],
            ["Image", area.image ? "Chosen" : "Built-in illustration"],
          ]}
        />
      </SideCard>

      {!area.isOriginal && (
        <SideCard id="area-delete-title" title="Delete" tone="danger">
          <form action={deleteResearchArea}>
            <input type="hidden" name="id" value={area.id} />
            <p className="admin-help">
              Removes this area. Publications and projects filed under it are kept, without a research area.
            </p>
            <ConfirmSubmit
              question={`Delete “${area.title}”? Existing projects and publications will be kept without this area.`}
              className="admin-button is-danger"
            >
              Delete research area
            </ConfirmSubmit>
          </form>
        </SideCard>
      )}
    </>
  );

  return (
    <AdminShell admin={admin} current="/admin/research-areas">
      <EditorLayout
        back={{ href: "/admin/research-areas", label: "All research areas" }}
        title={area.title}
        lead={`${DOMAIN_NAMES[area.domain]} · Edit the wording, icon and image of this research area, then save.`}
        view={{ href: page, label: "View page" }}
        aside={aside}
      >
        {query.created === "1" && (
          <p className="admin-saved admin-editor-flash" role="status">
            Area added. Complete its wording below.
          </p>
        )}
        <SaveForm action={saveResearchArea} submitLabel="Save research area" className="admin-editor-form">
          <input type="hidden" name="id" value={area.id} />

          <fieldset className="admin-fieldset">
            <legend>Wording</legend>
            <Field id={`${prefix}-title`} name="title" label="Title" kind="text" value={area.title} required />
            <Field
              id={`${prefix}-description`}
              name="description"
              label="Description"
              kind="textarea"
              value={area.description}
              required
            />
            {area.domain === "environmental" && (
              <Field id={`${prefix}-summary`} name="summary" label="Short description" kind="textarea" value={area.summary ?? ""} />
            )}
            <Field
              id={`${prefix}-focus`}
              name="focus"
              label="Focus points"
              kind="lines"
              value={area.focus.map((point) => point.text).join("\n")}
              help="One per line, up to six."
            />
          </fieldset>

          <fieldset className="admin-fieldset">
            <legend>Icon</legend>
            <div className="admin-field">
              <label htmlFor={`${prefix}-icon`}>Icon</label>
              <select id={`${prefix}-icon`} name="icon" defaultValue={area.icon} aria-describedby={`${prefix}-icon-help`}>
                <option value="">Use the original or default icon</option>
                {Object.keys(AREA_ICONS).map((key) => (
                  <option key={key} value={key}>
                    {areaIconLabel(key)}
                  </option>
                ))}
              </select>
              <small id={`${prefix}-icon-help`} className="admin-help">
                Used when no image is chosen below.
              </small>
            </div>
          </fieldset>

          <ImagePicker
            id={`${prefix}-image`}
            name="imageId"
            legend="Area image"
            help="Optional. Upload images in the Media Manager first."
            noneTile="Illustration"
            noneLabel="Use the built-in illustration"
            images={images}
            chosen={imageId}
          />
        </SaveForm>
      </EditorLayout>
    </AdminShell>
  );
}
