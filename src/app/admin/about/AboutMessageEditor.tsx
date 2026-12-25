import type { MediaItem } from "@/lib/admin/media";
import {
  ABOUT_MESSAGE_LAYOUTS,
  ABOUT_MESSAGE_LAYOUT_LABELS,
  ABOUT_MESSAGE_MOTIONS,
  ABOUT_MESSAGE_MOTION_LABELS,
  type AboutMessageSettings,
} from "@/lib/content/about-message-settings";
import SaveForm from "../SaveForm";
import ImagePicker from "../ImagePicker";
import { resetAboutMessageSettings, saveAboutMessageSettings } from "../about-message-actions";

/*
 * The look of the Executive Director's message (Admin → About Us): shown or
 * hidden, portrait photo, layout, pull-quote and motion. The words themselves
 * are edited in the "Executive Director's message" wording card below.
 */
export default function AboutMessageEditor({ settings, library }: { settings: AboutMessageSettings; library: MediaItem[] }) {
  const images = library.filter((m) => m.mimeType.startsWith("image/"));
  return (
    <section className="admin-panel-card" id="message-look" aria-labelledby="message-look-title">
      <div className="admin-card-head">
        <div>
          <h2 id="message-look-title">Executive Director&apos;s message: look</h2>
          <p className="admin-card-sub admin-collection-sub">
            Choose the portrait, where it sits, whether the large quote is shown, and how the section appears. The words are in the wording card below.
          </p>
        </div>
      </div>
      <SaveForm action={saveAboutMessageSettings} submitLabel="Save the look">
        <label className="admin-check">
          <input type="checkbox" name="visible" defaultChecked={settings.visible} /> Show the message on the About page
        </label>
        <small className="admin-help">
          If you hide it, also remove its link in Admin → Menus (&ldquo;Executive Director&apos;s Message&rdquo;), because that link goes to this section.
        </small>

        <ImagePicker
          id="about-message-portrait"
          name="portrait"
          legend="Portrait"
          help="Choose a photo from the gallery or upload a new one. Without a photo the card shows a drawn portrait. Save to keep your choice."
          noneTile="Drawing"
          noneLabel="Use the drawn portrait"
          images={images}
          chosen={settings.portraitMediaId}
        />

        <div className="admin-field-grid">
          <div className="admin-field">
            <label htmlFor="about-message-layout">Layout</label>
            <select id="about-message-layout" name="layout" defaultValue={settings.layout}>
              {ABOUT_MESSAGE_LAYOUTS.map((id) => <option key={id} value={id}>{ABOUT_MESSAGE_LAYOUT_LABELS[id]}</option>)}
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor="about-message-motion">Motion</label>
            <select id="about-message-motion" name="motion" defaultValue={settings.motion}>
              {ABOUT_MESSAGE_MOTIONS.map((id) => <option key={id} value={id}>{ABOUT_MESSAGE_MOTION_LABELS[id]}</option>)}
            </select>
          </div>
        </div>

        <label className="admin-check">
          <input type="checkbox" name="showQuote" defaultChecked={settings.showQuote} /> Show the large quote above the letter
        </label>
        <small className="admin-help">The quote&apos;s wording is in the wording card below (Quote).</small>
      </SaveForm>
      <form action={resetAboutMessageSettings} className="admin-form-actions">
        <button type="submit" className="admin-button is-secondary">Restore the original look</button>
      </form>
    </section>
  );
}
