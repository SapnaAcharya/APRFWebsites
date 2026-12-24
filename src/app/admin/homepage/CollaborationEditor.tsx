import Image from "next/image";
import type { MediaItem } from "@/lib/admin/media";
import type { HomeText } from "@/content/pages/home";
import { HOME_COLLABORATION_ICONS, type HomeCollaborationSettings } from "@/lib/content/home-collaboration";
import SaveForm from "../SaveForm";
import ImagePicker from "../ImagePicker";
import { resetHomeCollaborationSettings, saveHomeCollaborationSettings } from "../home-collaboration-actions";
const ICON_LABELS = { research: "Research", consulting: "Consulting", dialogue: "Dialogue", policy: "Policy", partner: "Partner" } as const;
export default function CollaborationEditor({ settings, library, legacy }: { settings: HomeCollaborationSettings; library: MediaItem[]; legacy: HomeText["collaborate"] }) {
  const images = library.filter((m) => m.mimeType.startsWith("image/"));
  const ways = settings.configured ? settings.ways : settings.ways.map((way, i) => ({ ...way, ...legacy.ways[i] }));
  const slots = Array.from({ length: 6 }, (_, i) => ways[i]);
  return <section className="admin-embedded" aria-labelledby="collaboration-settings-title">
    <div className="admin-card-head"><div><h3 id="collaboration-settings-title">Collaboration options and illustration</h3><p className="admin-card-sub admin-collection-sub">Manage one to six options, their order, icon or Media Library artwork, button and diagram motion. Existing visitor picker behavior is preserved.</p></div></div>
    <SaveForm action={saveHomeCollaborationSettings} submitLabel="Save collaboration settings">
      {slots.map((way, i) => <fieldset className="admin-fieldset" key={i}><legend>Option {i + 1}</legend>
        <label className="admin-check"><input type="checkbox" name={`active_${i}`} defaultChecked={!!way} /> Show this option</label>
        <div className="admin-field-grid">
          <div className="admin-field"><label htmlFor={`collab-key-${i}`}>Stable key</label><input id={`collab-key-${i}`} name={`key_${i}`} defaultValue={way?.key ?? `option-${i + 1}`} required={!!way} maxLength={32} /></div>
          <div className="admin-field"><label htmlFor={`collab-pos-${i}`}>Display position</label><select id={`collab-pos-${i}`} name={`position_${i}`} defaultValue={i}>{slots.map((_, pos) => <option key={pos} value={pos}>{pos + 1}</option>)}</select></div>
          <div className="admin-field"><label htmlFor={`collab-icon-${i}`}>Icon fallback</label><select id={`collab-icon-${i}`} name={`icon_${i}`} defaultValue={way?.icon ?? HOME_COLLABORATION_ICONS[i % HOME_COLLABORATION_ICONS.length]}>{HOME_COLLABORATION_ICONS.map((icon) => <option key={icon} value={icon}>{ICON_LABELS[icon]}</option>)}</select></div>
          <div className="admin-field"><label htmlFor={`collab-label-${i}`}>Option label</label><input id={`collab-label-${i}`} name={`label_${i}`} defaultValue={way?.label ?? ""} maxLength={100} required={!!way} /></div>
          <div className="admin-field"><label htmlFor={`collab-outcome-${i}`}>Diagram outcome</label><input id={`collab-outcome-${i}`} name={`outcome_${i}`} defaultValue={way?.outcome ?? ""} maxLength={100} required={!!way} /></div>
          <div className="admin-field"><label htmlFor={`collab-cta-${i}`}>Button text</label><input id={`collab-cta-${i}`} name={`cta_${i}`} defaultValue={way?.cta ?? ""} maxLength={100} required={!!way} /></div>
          <div className="admin-field"><label htmlFor={`collab-link-${i}`}>Button destination</label><input id={`collab-link-${i}`} name={`goesTo_${i}`} defaultValue={way?.goesTo ?? "/contact"} required={!!way} /></div>
        </div>
        <ImagePicker id={`collab-art-${i}`} name={`image_${i}`} legend="Artwork image (optional)" help="Choose an image from the gallery or upload a new one. Without one the option shows its icon. Save the collaboration settings to keep your choice." noneTile="Icon" noneLabel="Use the icon" images={images} chosen={way?.mediaId ?? null} />
        <div className="admin-field"><label htmlFor={`collab-text-${i}`}>Description</label><textarea id={`collab-text-${i}`} name={`text_${i}`} defaultValue={way?.text ?? ""} rows={3} maxLength={1000} required={!!way} /></div>
        {way?.image && <Image className="admin-research-art-preview" src={way.image} alt="" width={48} height={48} />}
      </fieldset>)}
      <div className="admin-field-grid">
        <div className="admin-field"><label htmlFor="collab-motion">Illustration motion</label><select id="collab-motion" name="motion" defaultValue={settings.motion}><option value="story">Play the story animation</option><option value="still">Show a still diagram</option></select></div>
        <div className="admin-field"><label htmlFor="collab-palette">Color palette</label><select id="collab-palette" name="palette" defaultValue={settings.palette}><option value="green">APRF green</option><option value="blue">Research blue</option><option value="gold">Warm gold</option></select></div>
      </div>
      <fieldset className="admin-fieldset"><legend>Illustration elements and behavior</legend>
        <label className="admin-check"><input type="checkbox" name="autoCycle" defaultChecked={settings.autoCycle} /> Automatically cycle through options until visitor chooses</label>
        <label className="admin-check"><input type="checkbox" name="showRidges" defaultChecked={settings.showRidges} /> Background ridge lines</label>
        <label className="admin-check"><input type="checkbox" name="showConnector" defaultChecked={settings.showConnector} /> Connecting path</label>
        <label className="admin-check"><input type="checkbox" name="showTraveller" defaultChecked={settings.showTraveller} /> Moving visitor dot</label>
        <label className="admin-check"><input type="checkbox" name="showRipple" defaultChecked={settings.showRipple} /> APRF activity ripple</label>
        <label className="admin-check"><input type="checkbox" name="showOutcome" defaultChecked={settings.showOutcome} /> Outcome marker</label>
      </fieldset>
      <small className="admin-help">Keep at least one option active. Positions and stable keys must be unique, and use each artwork image once. Reduced-motion preferences are honored automatically.</small>
    </SaveForm>
    <form action={resetHomeCollaborationSettings} className="admin-form-actions"><button type="submit" className="admin-button is-secondary">Restore original collaboration settings</button></form>
  </section>;
}
