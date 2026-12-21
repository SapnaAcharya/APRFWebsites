import type { MediaItem } from "@/lib/admin/media";
import { MAX_EVENT_DESCRIPTION, MAX_EVENT_SUMMARY, MAX_EVENT_TITLE, MAX_VENUE, type AdminEvent } from "@/lib/admin/events";
import { MAX_SLUG, MAX_URL } from "@/lib/admin/publications";
import { EVENT_FORMATS, formatLabels } from "@/lib/content/events";
import Field from "../Field";
import ImagePicker from "../ImagePicker";
import SaveForm from "../SaveForm";
import type { SaveState } from "../content-actions";

/**
 * The details of one event, for adding a new one and editing an existing
 * one. Checked again on the server (event-actions.ts). Photos and
 * resources are added on the edit page, after the first save.
 */
export default function EventForm({
  action,
  record,
  images,
  submitLabel,
}: {
  action: (state: SaveState, formData: FormData) => Promise<SaveState>;
  record: AdminEvent | null;
  images: MediaItem[];
  submitLabel: string;
}) {
  const id = record ? `event-${record.id}` : "event-new";

  const input = (
    name: string,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> & { help?: string; required?: boolean },
  ) => {
    const { help, required, ...rest } = props;
    return (
      <div className="admin-field">
        <label htmlFor={`${id}-${name}`}>
          {label}
          {required && <span className="admin-required"> (required)</span>}
        </label>
        <input
          id={`${id}-${name}`}
          name={name}
          required={required}
          aria-describedby={help ? `${id}-${name}-help` : undefined}
          {...rest}
        />
        {help && (
          <small id={`${id}-${name}-help`} className="admin-help">
            {help}
          </small>
        )}
      </div>
    );
  };

  return (
    <SaveForm action={action} submitLabel={submitLabel} className="admin-event-form admin-editor-form">
      {record && <input type="hidden" name="id" value={record.id} />}

      <fieldset className="admin-fieldset">
        <legend>About the event</legend>
        {input("title", "Name", { type: "text", defaultValue: record?.title ?? "", maxLength: MAX_EVENT_TITLE, required: true })}
        {input("slug", "Web address", {
          type: "text",
          defaultValue: record?.slug ?? "",
          maxLength: MAX_SLUG,
          pattern: "[a-z0-9]+(-[a-z0-9]+)*",
          help: "The end of the event's page address: /events/web-address. Lowercase letters, numbers and hyphens. Leave empty to make one from the name.",
        })}
        <Field
          id={`${id}-summary`}
          name="summary"
          label="Summary"
          kind="textarea"
          value={record?.summary ?? ""}
          help={`One or two sentences for the event card, at most ${MAX_EVENT_SUMMARY} characters.`}
        />
        <Field
          id={`${id}-description`}
          name="description"
          label="Description"
          kind="textarea"
          value={record?.description ?? ""}
          help={`The full text for the event's page, at most ${MAX_EVENT_DESCRIPTION} characters. Leave an empty line between paragraphs.`}
        />
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend>When (Nepal time)</legend>
        <div className="admin-field-row">
          {input("startDate", "Start date", { type: "date", defaultValue: record?.startDate ?? "", required: true })}
          {input("startTime", "Start time", {
            type: "time",
            defaultValue: record?.startTime ?? "",
            help: "Leave empty if the time is not yet known: the website shows “Time to be announced”.",
          })}
        </div>
        <div className="admin-field-row">
          {input("endDate", "End date", {
            type: "date",
            defaultValue: record?.endDate ?? "",
            help: "Only for events over several days.",
          })}
          {input("endTime", "End time", { type: "time", defaultValue: record?.endTime ?? "" })}
        </div>
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend>Where and how to take part</legend>
        <div className="admin-field">
          <label htmlFor={`${id}-format`}>
            Format<span className="admin-required"> (required)</span>
          </label>
          <select id={`${id}-format`} name="format" defaultValue={record?.format ?? "IN_PERSON"} required>
            {EVENT_FORMATS.map((f) => (
              <option key={f} value={f}>
                {formatLabels[f]}
              </option>
            ))}
          </select>
        </div>
        {input("venue", "Venue", {
          type: "text",
          defaultValue: record?.venue ?? "",
          maxLength: MAX_VENUE,
          help: "E.g. “Hotel name, Kathmandu”. Leave empty if not yet known: the website shows “Venue to be announced”. Not shown for online events.",
        })}
        {input("registrationUrl", "Registration link", {
          type: "url",
          defaultValue: record?.registrationUrl ?? "",
          maxLength: MAX_URL,
          placeholder: "https://",
          help: "Shown as a Register button until the event is over. Must start with https://.",
        })}
      </fieldset>

      <ImagePicker
        id={`${id}-cover`}
        name="coverId"
        legend="Cover image"
        help="Shown on the event card and page. Without it, the card shows the date instead. Choose from the gallery, or upload a new photo here."
        noneTile="Date"
        noneLabel="No cover image"
        images={images}
        chosen={record?.coverId ?? null}
      />
    </SaveForm>
  );
}
