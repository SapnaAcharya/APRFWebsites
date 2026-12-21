import type { HomeText } from "@/content/pages/home";
import { HOME_ABOUT_GLANCE_MOTION_LABELS, HOME_ABOUT_GLANCE_PALETTE_LABELS, type HomeAboutGlanceSettings } from "@/lib/content/home-about-glance";
import SaveForm from "../SaveForm";
import { resetHomeAboutGlance, saveHomeAboutGlance } from "../home-about-glance-actions";
export default function AboutGlanceEditor({ settings, legacy }: { settings: HomeAboutGlanceSettings; legacy: HomeText["about"] }) {
  const challenges = settings.configured ? settings.challenges : legacy.challenges;
  const empowers = settings.configured ? settings.empowers : legacy.empower;
  return <section className="admin-embedded" aria-labelledby="about-glance-settings-title">
    <div className="admin-card-head"><div><h3 id="about-glance-settings-title">About APRF diagram</h3><p className="admin-card-sub admin-collection-sub">Edit the number and order of items with one label per line. Choose how the diagram animates and which elements it shows.</p></div></div>
    <SaveForm action={saveHomeAboutGlance} submitLabel="Save About APRF diagram">
      <div className="admin-field-grid">
        <div className="admin-field"><label htmlFor="about-glance-challenges">Challenges (one per line, up to 6)</label><textarea id="about-glance-challenges" name="challenges" rows={6} maxLength={700} defaultValue={challenges.join("\n")} required /><small className="admin-help">Line order is display order. Remove a line to remove an item.</small></div>
        <div className="admin-field"><label htmlFor="about-glance-empowers">Who APRF empowers (one per line, up to 6)</label><textarea id="about-glance-empowers" name="empowers" rows={6} maxLength={700} defaultValue={empowers.join("\n")} required /><small className="admin-help">Line order is display order. Remove a line to remove an item.</small></div>
      </div>
      <div className="admin-field-grid">
        <div className="admin-field"><label htmlFor="about-glance-motion">Animation style</label><select id="about-glance-motion" name="motion" defaultValue={settings.motion}>{Object.entries(HOME_ABOUT_GLANCE_MOTION_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select><small className="admin-help">Visitors who prefer reduced motion see the still diagram.</small></div>
        <div className="admin-field"><label htmlFor="about-glance-palette">Diagram palette</label><select id="about-glance-palette" name="palette" defaultValue={settings.palette}>{Object.entries(HOME_ABOUT_GLANCE_PALETTE_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></div>
      </div>
      <fieldset className="admin-fieldset"><legend>Visible diagram elements</legend>
        <label className="admin-check"><input type="checkbox" name="showConnections" defaultChecked={settings.showConnections} /> Connecting streams into and out of APRF</label>
        <label className="admin-check"><input type="checkbox" name="showHub" defaultChecked={settings.showHub} /> APRF center and caption</label>
        <label className="admin-check"><input type="checkbox" name="showPeopleIcons" defaultChecked={settings.showPeopleIcons} /> Person icons beside empowered groups</label>
      </fieldset>
    </SaveForm>
    <form action={resetHomeAboutGlance} className="admin-form-actions"><button type="submit" className="admin-button is-secondary">Restore original diagram settings</button></form>
  </section>;
}
