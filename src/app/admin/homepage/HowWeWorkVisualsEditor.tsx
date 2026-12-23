import {
  HOME_HOW_WE_WORK_MOTION_LABELS,
  HOME_HOW_WE_WORK_PALETTE_LABELS,
  type HomeHowWeWorkVisualSettings,
} from "@/lib/content/home-how-we-work";
import SaveForm from "../SaveForm";
import { getHomeHowWeWorkVisuals } from "@/lib/db/home-how-we-work";
import { resetHomeHowWeWorkVisuals, saveHomeHowWeWorkVisuals } from "../home-how-we-work-actions";

export default async function HowWeWorkVisualsEditor() {
  const settings: HomeHowWeWorkVisualSettings = await getHomeHowWeWorkVisuals();
  return (
    <section className="admin-embedded admin-how-we-work-visuals" aria-labelledby="how-we-work-visuals-title">
      <div className="admin-card-head">
        <div>
          <h3 id="how-we-work-visuals-title">Illustration appearance</h3>
          <p className="admin-card-sub admin-collection-sub">Choose approved visual options. Step text, order, visibility, icons and images are managed above.</p>
        </div>
      </div>
      <SaveForm action={saveHomeHowWeWorkVisuals} submitLabel="Save appearance">
        <div className="admin-field-grid">
          <div className="admin-field">
            <label htmlFor="how-we-work-motion">Step motion</label>
            <select id="how-we-work-motion" name="motion" defaultValue={settings.motion}>
              {Object.entries(HOME_HOW_WE_WORK_MOTION_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
            <small className="admin-help">Visitors who prefer reduced motion see still steps.</small>
          </div>
          <div className="admin-field">
            <label htmlFor="how-we-work-palette">Color palette</label>
            <select id="how-we-work-palette" name="palette" defaultValue={settings.palette}>
              {Object.entries(HOME_HOW_WE_WORK_PALETTE_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor="how-we-work-background">Background photo strength</label>
            <select id="how-we-work-background" name="background" defaultValue={settings.background}>
              <option value="soft">Soft</option>
              <option value="medium">Medium</option>
              <option value="none">Hide the photo behind the steps</option>
            </select>
            <small className="admin-help">The background photo itself is chosen in the image control above.</small>
          </div>
        </div>
        <fieldset className="admin-fieldset">
          <legend>Visible shapes and markers</legend>
          <label className="admin-check"><input type="checkbox" name="showIcons" defaultChecked={settings.showIcons} /> Show step icons or images</label>
          <label className="admin-check"><input type="checkbox" name="showNumbers" defaultChecked={settings.showNumbers} /> Show step numbers</label>
          <label className="admin-check"><input type="checkbox" name="showConnector" defaultChecked={settings.showConnector} /> Show the connecting line</label>
          <label className="admin-check"><input type="checkbox" name="showPulse" defaultChecked={settings.showPulse} /> Show the moving pulse on the line</label>
          <label className="admin-check"><input type="checkbox" name="highlightFinalStep" defaultChecked={settings.highlightFinalStep} /> Highlight the final step</label>
        </fieldset>
      </SaveForm>
      <form action={resetHomeHowWeWorkVisuals} className="admin-form-actions">
        <button type="submit" className="admin-button is-secondary">Restore original appearance</button>
      </form>
    </section>
  );
}
