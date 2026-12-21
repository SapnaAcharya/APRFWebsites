import Field from "../Field";
import Link from "next/link";
import SaveForm from "../SaveForm";
import ImagePicker from "../ImagePicker";
import type { SaveState } from "../content-actions";

type PersonRecord = { id: number; name: string; slug: string; designation: string; biography: string | null; image: string | null; category: string; expertise: string | null; sortOrder: number; isActive: boolean };

/** The fields of one Board & Team profile (About Us), for adding and editing. Checked again on the server (people-actions.ts). */
export default function PersonForm({ action, person, images }: {
  action: (state: SaveState, formData: FormData) => Promise<SaveState>;
  person: PersonRecord | null;
  images: { id: number; path: string; originalName: string; altText: string | null }[];
}) {
  const prefix = person ? `person-${person.id}` : "person-new";
  const imageId = images.find((image) => image.path === person?.image)?.id ?? null;
  // a portrait that is not in the Media Manager (e.g. added before it): keep it unless another is chosen
  const keepOther = person?.image && imageId === null ? person.image : null;
  return (
    <SaveForm action={action} submitLabel={person ? "Save profile" : "Add profile"} className="admin-editor-form">
      {person && <input type="hidden" name="id" value={person.id} />}

      <fieldset className="admin-fieldset">
        <legend>Profile</legend>
        <div className="admin-field-row">
          <Field id={`${prefix}-name`} name="name" label="Full name" kind="text" value={person?.name ?? ""} required />
          <Field id={`${prefix}-designation`} name="designation" label="Role or designation" kind="text" value={person?.designation ?? ""} required />
        </div>
        <div className="admin-field-row">
          <div className="admin-field">
            <label htmlFor={`${prefix}-category`}>Group</label>
            <select id={`${prefix}-category`} name="category" defaultValue={person?.category ?? "ADVISORY_BOARD"}>
              <option value="ADVISORY_BOARD">Advisory Board</option>
              <option value="EXPERT">Team of Experts</option>
            </select>
          </div>
          <Field id={`${prefix}-slug`} name="slug" label="Profile address" kind="text" value={person?.slug ?? ""} help="Leave blank to make one from the name." />
        </div>
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend>Biography and expertise</legend>
        <Field id={`${prefix}-biography`} name="biography" label="Biography" kind="textarea" value={person?.biography ?? ""} />
        <Field id={`${prefix}-expertise`} name="expertise" label="Areas of expertise" kind="textarea" value={person?.expertise ?? ""} help="Enter one area per line." />
      </fieldset>

      <p className="admin-help">Need a new photo? <Link href="/admin/media" className="admin-link">Upload it to the Media Manager</Link>, then choose it from this gallery.</p>
      <ImagePicker
        id={`${prefix}-image`}
        name="imageId"
        legend="Profile photo"
        help="Select one of the available images below."
        noneTile="No photo"
        noneLabel="No portrait"
        images={images}
        chosen={imageId}
        keep={keepOther ? { value: "keep", src: keepOther, label: "Current portrait" } : undefined}
      />

      <fieldset className="admin-fieldset">
        <legend>On the website</legend>
        <div className="admin-field admin-field-narrow">
          <label htmlFor={`${prefix}-order`}>Display order</label>
          <input id={`${prefix}-order`} name="sortOrder" type="number" min="0" max="10000" defaultValue={person?.sortOrder ?? 0} aria-describedby={`${prefix}-order-help`} />
          <small id={`${prefix}-order-help`} className="admin-help">Lower numbers are shown first.</small>
        </div>
        <label className="admin-check"><input type="checkbox" name="isActive" defaultChecked={person?.isActive ?? true} /> Show this profile on the website</label>
      </fieldset>
    </SaveForm>
  );
}
