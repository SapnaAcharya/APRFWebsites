import { ArrowDown, ArrowUp, ChevronDown, Plus, Trash2 } from "lucide-react";
import { COLLECTIONS, getCollectionItems, type CollectionKey } from "@/lib/admin/content";
import { deleteCollectionItem, createCollectionItem, moveCollectionItem, saveCollectionItem } from "./content-actions";
import Field from "./Field";
import SaveForm from "./SaveForm";
import ConfirmSubmit from "./ConfirmSubmit";
import { StatusPill } from "./ListParts";
import StepImageForm from "./StepImageForm";
import { getMediaLibrary } from "@/lib/admin/media";
import StepIconThumb from "./StepIconThumb";
import { getStepImageChoices, STEP_ICON_NAMES } from "@/lib/admin/step-images";

/**
 * Editor for one list (steps, pillars, values, objectives): add, edit, show or
 * hide, reorder and delete. `embedded` shows it as a part of a larger card
 * (a smaller heading, no card of its own).
 */
export default async function CollectionEditor({ collection, embedded = false }: { collection: CollectionKey; embedded?: boolean }) {
  const def = COLLECTIONS[collection];
  const items = await getCollectionItems(collection);
  const label = def.itemLabel.toLowerCase();
  const isSteps = collection === "steps";
  const [library, stepImages] = isSteps ? await Promise.all([getMediaLibrary(), getStepImageChoices()]) : [[], new Map<string, number>()];

  return (
    <section className={embedded ? "admin-collection admin-embedded" : "admin-panel-card admin-collection"} id={collection} aria-labelledby={`${collection}-title`}>
      <div className="admin-card-head">
        <div>
          {embedded ? <h3 id={`${collection}-title`}>{def.title}</h3> : <h2 id={`${collection}-title`}>{def.title}</h2>}
          <p className="admin-card-sub admin-collection-sub">{def.description}</p>
        </div>
        <span className="admin-count-chip">{items.length}</span>
      </div>

      {items.length === 0 ? (
        <p className="admin-empty">There are no items yet.</p>
      ) : (
        <ol className="admin-collection-list">
          {items.map((item, index) => {
            const title = item.values.title || item.key;
            return (
              <li key={item.id} className={item.isActive ? undefined : "is-hidden"}>
                <details className="admin-collection-fold">
                  <summary>
                    <span className="admin-area-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    {isSteps && (
                      <StepIconThumb
                        stepKey={item.key}
                        image={library.find((m) => m.id === stepImages.get(item.key))?.path}
                      />
                    )}
                    <span className="admin-area-text">
                      <strong>{title}</strong>
                      {item.values.subtitle && <small>{item.values.subtitle}</small>}
                      {item.values.description && <small className="admin-collection-snippet">{item.values.description}</small>}
                    </span>
                    {!item.isActive && <StatusPill tone="hidden">Hidden</StatusPill>}
                    <span className="admin-collection-open">
                      Edit<span className="sr-only"> {title}</span> <ChevronDown size={15} aria-hidden="true" />
                    </span>
                  </summary>
                  <div className="admin-collection-form">
                    <SaveForm action={saveCollectionItem} submitLabel={`Save ${label}`}>
                      <input type="hidden" name="collection" value={collection} />
                      <input type="hidden" name="id" value={item.id} />
                      {isSteps && (
                        <div className="admin-field">
                          <label htmlFor={`step-${item.id}-icon`}>Built-in step icon</label>
                          <select id={`step-${item.id}-icon`} name="key" defaultValue={item.key}>
                            {STEP_ICON_NAMES.map((icon) => <option key={icon} value={icon}>{icon[0].toUpperCase() + icon.slice(1)}</option>)}
                          </select>
                          <small className="admin-help">Each built-in icon can be assigned to one step. You can also choose an image below.</small>
                        </div>
                      )}
                      {def.fields.map((field) => (
                        <Field
                          key={field.name}
                          id={`${collection}-${item.id}-${field.name}`}
                          name={field.name}
                          label={field.label}
                          kind={field.kind}
                          value={item.values[field.name]}
                          required={field.required}
                          help={field.help}
                        />
                      ))}
                      <label className="admin-check">
                        <input type="checkbox" name="isActive" defaultChecked={item.isActive} />
                        Show on the website
                      </label>
                    </SaveForm>
                    {isSteps && <StepImageForm id={item.id} stepKey={item.key} library={library} chosenId={stepImages.get(item.key) ?? null} />}
                  </div>
                </details>

                <span className="admin-area-actions admin-collection-actions">
                  <form action={moveCollectionItem}>
                    <input type="hidden" name="collection" value={collection} />
                    <input type="hidden" name="id" value={item.id} />
                    <input type="hidden" name="direction" value="up" />
                    <button type="submit" className="admin-icon-action" disabled={index === 0}>
                      <ArrowUp size={15} aria-hidden="true" /><span className="sr-only">Move {title} up</span>
                    </button>
                  </form>
                  <form action={moveCollectionItem}>
                    <input type="hidden" name="collection" value={collection} />
                    <input type="hidden" name="id" value={item.id} />
                    <input type="hidden" name="direction" value="down" />
                    <button type="submit" className="admin-icon-action" disabled={index === items.length - 1}>
                      <ArrowDown size={15} aria-hidden="true" /><span className="sr-only">Move {title} down</span>
                    </button>
                  </form>
                  <form action={deleteCollectionItem}>
                    <input type="hidden" name="collection" value={collection} />
                    <input type="hidden" name="id" value={item.id} />
                    <ConfirmSubmit className="admin-icon-action is-danger" question={`Delete “${title}”? This removes it from the website and cannot be undone.`}>
                      <Trash2 size={15} aria-hidden="true" /><span className="sr-only">Delete {title}</span>
                    </ConfirmSubmit>
                  </form>
                </span>
              </li>
            );
          })}
        </ol>
      )}

      <details className="admin-collection-add">
        <summary>
          <Plus size={16} aria-hidden="true" /> Add {label}
        </summary>
        <SaveForm action={createCollectionItem} submitLabel={`Add ${label}`}>
          <input type="hidden" name="collection" value={collection} />
          {collection === "steps" && (
            <div className="admin-field">
              <label htmlFor="new-step-icon">Step icon</label>
              <select id="new-step-icon" name="key" defaultValue="research" required>
                <option value="research">Research</option>
                <option value="consulting">Consulting</option>
                <option value="dialogue">Dialogue</option>
                <option value="policy">Policy</option>
                <option value="partner">Partnership</option>
              </select>
              <small className="admin-help">Each homepage step uses a distinct icon.</small>
            </div>
          )}
          {def.fields.map((field) => (
            <Field
              key={field.name}
              id={`new-${collection}-${field.name}`}
              name={field.name}
              label={field.label}
              kind={field.kind}
              value=""
              required={field.required}
              help={field.help}
            />
          ))}
        </SaveForm>
      </details>
    </section>
  );
}
