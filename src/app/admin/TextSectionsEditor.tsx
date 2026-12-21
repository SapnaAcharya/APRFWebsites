import type { TextSection } from "@/lib/admin/content";
import type { SaveState } from "./content-actions";
import ConfirmSubmit from "./ConfirmSubmit";
import Field from "./Field";
import SaveForm from "./SaveForm";
import { saveText } from "./content-actions";

/**
 * Text block sections, each with its own Save button. `collapsed` shows
 * each section as a closed panel (for long lists of sections).
 *
 * For page wording with defaults in code, pass `action` (savePageText),
 * `group` (sent with every save) and `restore` (a form action that brings
 * back a section's original wording).
 */
export default function TextSectionsEditor({
  sections,
  collapsed = false,
  openFirst = false,
  action = saveText,
  group,
  restore,
}: {
  sections: TextSection[];
  collapsed?: boolean;
  /** with `collapsed`: the first section starts open, so there is something to edit at once */
  openFirst?: boolean;
  action?: (state: SaveState, formData: FormData) => Promise<SaveState>;
  group?: string;
  restore?: (formData: FormData) => Promise<void>;
}) {
  return sections.map((section, index) => {
    const edited = section.fields.filter((f) => f.help?.startsWith("Changed from the original")).length;
    const form = (
      <div className="admin-card">
        {section.help && <p className="admin-help admin-section-help">{section.help}</p>}
        <SaveForm action={action} submitLabel="Save section">
          {group && <input type="hidden" name="group" value={group} />}
          {section.fields.map((field) => (
            <Field
              key={field.key}
              id={`text-${field.key.replaceAll(".", "-")}`}
              name={field.key}
              label={field.label}
              kind={field.kind}
              value={field.value}
              required
              help={[field.kind === "lines" ? "One item per line." : "", field.help ?? ""].filter(Boolean).join(" ") || undefined}
            />
          ))}
        </SaveForm>
        {restore && group && edited > 0 && (
          <form action={restore} className="admin-restore">
            <input type="hidden" name="group" value={group} />
            <input type="hidden" name="section" value={section.id.slice(group.length + 1)} />
            <ConfirmSubmit
              question={`Restore the original wording of "${section.title}"? Your ${edited} change${edited === 1 ? "" : "s"} in this section will be replaced.`}
              className="admin-button is-danger"
            >
              Restore original wording
            </ConfirmSubmit>
          </form>
        )}
      </div>
    );

    return collapsed ? (
      <details key={section.id} className="admin-fold-panel" id={section.id} open={openFirst && index === 0}>
        <summary>
          <h3>{section.title}</h3>
          <span className="admin-count">
            {section.fields.length} field{section.fields.length === 1 ? "" : "s"}
            {edited > 0 ? ` · ${edited} changed` : ""}
          </span>
        </summary>
        {form}
      </details>
    ) : (
      <section key={section.id} className="admin-section" id={section.id} aria-labelledby={`${section.id}-title`}>
        <h2 id={`${section.id}-title`}>{section.title}</h2>
        {form}
      </section>
    );
  });
}
