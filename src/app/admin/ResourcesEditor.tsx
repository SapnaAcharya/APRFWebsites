import Link from "next/link";
import type { MediaItem } from "@/lib/admin/media";
import { MAX_URL } from "@/lib/admin/publications";
import { MAX_RESOURCES, MAX_RESOURCE_LABEL, type AdminResource, type AttachmentOwner } from "@/lib/admin/attachments";
import ConfirmSubmit from "./ConfirmSubmit";
import SaveForm from "./SaveForm";
import { addResource, moveResource, removeResource } from "./attachment-actions";

/**
 * The resources of an event or project (a PDF from Media or a link, each
 * with a label): list with move up / down / remove, and a form to add one.
 */
export default function ResourcesEditor({
  owner,
  ownerId,
  resources,
  pdfs,
  help,
  placeholder,
}: {
  owner: AttachmentOwner;
  ownerId: number;
  resources: AdminResource[];
  pdfs: MediaItem[];
  /** what kind of material belongs here */
  help: string;
  /** example label */
  placeholder: string;
}) {
  return (
    <>
      <p className="admin-help">
        {help} A PDF from <Link href="/admin/media">Media</Link> or a link. At most {MAX_RESOURCES}.
      </p>

      {resources.length > 0 ? (
        <ol className="admin-resource-list">
          {resources.map((r, i) => (
            <li key={r.id}>
              <span className="admin-resource-label">
                <strong>{r.label}</strong>{" "}
                <span className="admin-help">
                  {r.fileId ? `PDF: ${r.fileName ?? "file"}` : r.url ? `Link: ${r.url}` : "File removed"}
                </span>
              </span>
              <span className="admin-resource-actions">
                {(["up", "down"] as const).map((direction) => (
                  <form key={direction} action={moveResource}>
                    <input type="hidden" name="owner" value={owner} />
                    <input type="hidden" name="resourceId" value={r.id} />
                    <input type="hidden" name="direction" value={direction} />
                    <button
                      type="submit"
                      className="admin-icon-button"
                      disabled={direction === "up" ? i === 0 : i === resources.length - 1}
                      aria-label={`Move “${r.label}” ${direction}`}
                    >
                      {direction === "up" ? "↑" : "↓"}
                    </button>
                  </form>
                ))}
                <form action={removeResource}>
                  <input type="hidden" name="owner" value={owner} />
                  <input type="hidden" name="resourceId" value={r.id} />
                  <ConfirmSubmit question={`Remove “${r.label}”?`} className="admin-button is-danger">
                    Remove
                  </ConfirmSubmit>
                </form>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="admin-empty">No resources yet.</p>
      )}

      {/* keyed by the count: after an add the form starts empty again */}
      <SaveForm key={resources.length} action={addResource} submitLabel="Add resource" className="admin-resource-add">
        <input type="hidden" name="owner" value={owner} />
        <input type="hidden" name="id" value={ownerId} />
        <h3>Add a resource</h3>
        <div className="admin-field">
          <label htmlFor={`${owner}-resource-label`}>
            Label<span className="admin-required"> (required)</span>
          </label>
          <input
            id={`${owner}-resource-label`}
            name="label"
            type="text"
            required
            maxLength={MAX_RESOURCE_LABEL}
            placeholder={placeholder}
          />
        </div>
        <div className="admin-field-row">
          <div className="admin-field">
            <label htmlFor={`${owner}-resource-file`}>PDF</label>
            <select id={`${owner}-resource-file`} name="fileId" defaultValue="">
              <option value="">No PDF</option>
              {pdfs.map((pdf) => (
                <option key={pdf.id} value={pdf.id}>
                  {pdf.originalName} — {pdf.altText}
                </option>
              ))}
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor={`${owner}-resource-url`}>or Link</label>
            <input id={`${owner}-resource-url`} name="url" type="url" maxLength={MAX_URL} placeholder="https://" />
          </div>
        </div>
      </SaveForm>
    </>
  );
}
