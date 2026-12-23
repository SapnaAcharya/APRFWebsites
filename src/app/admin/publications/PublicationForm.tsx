import Link from "next/link";
import type { MediaItem } from "@/lib/admin/media";
import {
  MAX_EDITION,
  MAX_SLUG,
  MAX_SUMMARY,
  MAX_TITLE,
  MAX_URL,
  type AdminPublication,
} from "@/lib/admin/publications";
import { PUBLICATION_CATEGORIES, PUBLICATION_DOMAINS, categoryLabels } from "@/data/publications";
import Field from "../Field";
import SaveForm from "../SaveForm";
import PdfPicker from "./PdfPicker";
import ImagePicker from "../ImagePicker";
import DateField from "./DateField";
import type { SaveState } from "../content-actions";
import { getResearchAreaTitles } from "@/lib/admin/research-areas";

/**
 * The fields of one publication record, for adding a new one and editing
 * an existing one. Checked again on the server (publication-actions.ts).
 */
export default async function PublicationForm({
  action,
  record,
  images,
  pdfs,
  submitLabel,
}: {
  action: (state: SaveState, formData: FormData) => Promise<SaveState>;
  record: AdminPublication | null;
  images: MediaItem[];
  pdfs: MediaItem[];
  submitLabel: string;
}) {
  const id = record ? `pub-${record.id}` : "pub-new";
  // research areas from Admin → Research areas (plus this record's, if now hidden)
  const topics = await getResearchAreaTitles(record?.topic);

  return (
    <SaveForm action={action} submitLabel={submitLabel} className="admin-publication-form admin-editor-form">
      {record && <input type="hidden" name="id" value={record.id} />}

      <fieldset className="admin-fieldset">
        <legend>About the publication</legend>

        <div className="admin-field">
          <label htmlFor={`${id}-title`}>
            Title<span className="admin-required"> (required)</span>
          </label>
          <input
            id={`${id}-title`}
            name="title"
            type="text"
            defaultValue={record?.title ?? ""}
            required
            maxLength={MAX_TITLE}
            aria-describedby={`${id}-title-help`}
          />
          <small id={`${id}-title-help`} className="admin-help">
            Exactly as published by APRF.
          </small>
        </div>

        <div className="admin-field">
          <label htmlFor={`${id}-category`}>
            Type<span className="admin-required"> (required)</span>
          </label>
          <select id={`${id}-category`} name="category" defaultValue={record?.category ?? ""} required>
            <option value="" disabled>
              Choose a type…
            </option>
            {PUBLICATION_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {categoryLabels[category]}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-field">
          <label htmlFor={`${id}-slug`}>Web address</label>
          <input
            id={`${id}-slug`}
            name="slug"
            type="text"
            defaultValue={record?.slug ?? ""}
            maxLength={MAX_SLUG}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            aria-describedby={`${id}-slug-help`}
          />
          <small id={`${id}-slug-help`} className="admin-help">
            The end of the publication&apos;s page address: /publications/<em>web-address</em>. Lowercase letters,
            numbers and hyphens. Leave empty to make one from the title.
          </small>
        </div>

        <Field
          id={`${id}-summary`}
          name="summary"
          label="Summary"
          kind="textarea"
          value={record?.summary ?? ""}
          help={`APRF's official summary or abstract, at most ${MAX_SUMMARY} characters.`}
        />

        <div className="admin-field-row">
          <DateField id={`${id}-date`} name="date" defaultValue={record?.date ?? ""} />

          <div className="admin-field">
            <label htmlFor={`${id}-edition`}>Edition or issue</label>
            <input
              id={`${id}-edition`}
              name="edition"
              type="text"
              defaultValue={record?.edition ?? ""}
              maxLength={MAX_EDITION}
              aria-describedby={`${id}-edition-help`}
            />
            <small id={`${id}-edition-help`} className="admin-help">
              For bulletins and journals, e.g. &ldquo;Issue 1&rdquo;.
            </small>
          </div>
        </div>

        <Field
          id={`${id}-authors`}
          name="authors"
          label="Authors"
          kind="lines"
          value={record?.authors ?? ""}
          help="One name per line, exactly as credited."
        />

        <Field
          id={`${id}-highlights`}
          name="highlights"
          label="Highlights (optional)"
          kind="lines"
          value={record?.highlights ?? ""}
          help="Key points, one per line (up to 6). Shown in the Highlights section of the APRF Bulletin page for the newest bulletin; leave empty for other types."
        />
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend>Research area</legend>

        <div className="admin-field-row">
          <div className="admin-field">
            <label htmlFor={`${id}-domain`}>Research domain</label>
            <select id={`${id}-domain`} name="domain" defaultValue={record?.domain ?? ""}>
              <option value="">None</option>
              {PUBLICATION_DOMAINS.map((domain) => (
                <option key={domain} value={domain}>
                  {domain}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-field">
            <label htmlFor={`${id}-topic`}>Research area</label>
            <select
              id={`${id}-topic`}
              name="topic"
              defaultValue={record?.topic ?? ""}
              aria-describedby={`${id}-topic-help`}
            >
              <option value="">None</option>
              {PUBLICATION_DOMAINS.map((domain) => (
                <optgroup key={domain} label={domain}>
                  {topics[domain].map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <small id={`${id}-topic-help`} className="admin-help">
              Must belong to the research domain chosen beside it.
            </small>
          </div>
        </div>
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend>File and link</legend>
        <p className="admin-help">
          A published publication needs a PDF or a link (or both). Choose a PDF from the{" "}
          <Link href="/admin/media">Media Manager</Link>, or upload a new one below.
        </p>

        <PdfPicker
          id={id}
          pdfs={pdfs.map((p) => ({ id: p.id, originalName: p.originalName, altText: p.altText }))}
          chosen={record?.fileId ?? null}
        />

        <div className="admin-field">
          <label htmlFor={`${id}-url`}>Link</label>
          <input
            id={`${id}-url`}
            name="externalUrl"
            type="url"
            defaultValue={record?.externalUrl ?? ""}
            maxLength={MAX_URL}
            placeholder="https://"
            aria-describedby={`${id}-url-help`}
          />
          <small id={`${id}-url-help`} className="admin-help">
            Where the publication can be read elsewhere, e.g. the journal&apos;s page or a DOI. Must start with https://.
          </small>
        </div>
      </fieldset>

      <ImagePicker
        id={`${id}-cover`}
        name="coverId"
        legend="Cover image"
        help="The real cover, if APRF has one. Choose from the gallery, or upload a new image here. Without one, the website draws the publication type instead."
        noneTile="Drawing"
        noneLabel="No cover image"
        images={images}
        chosen={record?.coverId ?? null}
      />
    </SaveForm>
  );
}
