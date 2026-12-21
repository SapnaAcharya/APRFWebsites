import Image from "next/image";
import type { MediaItem } from "@/lib/admin/media";
import {
  HOME_HERO_FLOW_MOTION_LABELS,
  HOME_HERO_FLOW_PALETTE_LABELS,
  HOME_HERO_FLOW_STAGES,
  type HomeHeroFlowSettings,
} from "@/lib/content/home-hero-flow";
import SaveForm from "../SaveForm";
import Field from "../Field";
import { resetHomeHeroFlow, saveHomeHeroFlow } from "../home-hero-flow-actions";

const STAGE_NAMES = { evidence: "Evidence", policy: "Policy", impact: "Impact" } as const;

export default function HeroFlowEditor({ settings, library }: { settings: HomeHeroFlowSettings; library: MediaItem[] }) {
  const images = library.filter((item) => item.mimeType.startsWith("image/"));
  return (
    <section className="admin-collection admin-embedded" aria-labelledby="hero-flow-editor-title">
      <div className="admin-card-head">
        <div>
          <h3 id="hero-flow-editor-title">Evidence → Policy → Impact illustration</h3>
          <p className="admin-card-sub admin-collection-sub">Edit each stage and choose from approved appearance options. The layout stays consistent on the website.</p>
        </div>
      </div>
      <SaveForm action={saveHomeHeroFlow} submitLabel="Save illustration">
        <Field id="hero-flow-title" name="flowTitle" label="Graphic heading" kind="text" value={settings.title} required help="Shown above the three stages." />
        <Field id="hero-flow-description" name="flowDescription" label="Accessible description" kind="textarea" value={settings.description} help="A short explanation for screen reader users. Up to 240 characters." />

        <div className="admin-hero-flow-stages">
          {HOME_HERO_FLOW_STAGES.map((id) => {
            const stage = settings.stages.find((item) => item.id === id)!;
            return (
              <fieldset className="admin-fieldset" key={id}>
                <legend>{STAGE_NAMES[id]}</legend>
                <div className="admin-field-grid">
                  <Field id={`hero-flow-${id}-title`} name={`title_${id}`} label="Stage label" kind="text" value={stage.title} required help="Up to 40 characters." />
                  <Field id={`hero-flow-${id}-caption`} name={`caption_${id}`} label="Caption" kind="text" value={stage.caption} help="Up to 90 characters." />
                </div>
                <div className="admin-field-grid">
                  <div className="admin-field">
                    <label htmlFor={`hero-flow-${id}-image`}>Stage artwork</label>
                    <select id={`hero-flow-${id}-image`} name={`image_${id}`} defaultValue={stage.mediaId ?? "icon"}>
                      <option value="icon">Use the built-in illustrated icon</option>
                      {images.map((image) => <option key={image.id} value={image.id}>{image.altText || image.originalName}</option>)}
                    </select>
                    <small className="admin-help">Choose an uploaded image from the Media library, or keep the built-in icon.</small>
                    {stage.image && <Image className="admin-hero-flow-image-preview" src={stage.image} alt="" width={64} height={64} />}
                  </div>
                  <div className="admin-field">
                    <label htmlFor={`hero-flow-${id}-order`}>Stage position</label>
                    <select id={`hero-flow-${id}-order`} name={`order_${id}`} defaultValue={stage.order}>
                      {HOME_HERO_FLOW_STAGES.map((_, index) => <option key={index} value={index}>{index + 1}</option>)}
                    </select>
                    <small className="admin-help">Each stage needs a different position.</small>
                  </div>
                </div>
              </fieldset>
            );
          })}
        </div>

        <div className="admin-field-grid">
          <div className="admin-field">
            <label htmlFor="hero-flow-motion">Motion</label>
            <select id="hero-flow-motion" name="motion" defaultValue={settings.motion}>
              {Object.entries(HOME_HERO_FLOW_MOTION_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
            <small className="admin-help">Visitors who prefer reduced motion see the illustration still.</small>
          </div>
          <div className="admin-field">
            <label htmlFor="hero-flow-palette">Color palette</label>
            <select id="hero-flow-palette" name="palette" defaultValue={settings.palette}>
              {Object.entries(HOME_HERO_FLOW_PALETTE_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </div>
        </div>

        <fieldset className="admin-fieldset">
          <legend>Visible illustration shapes</legend>
          <label className="admin-check"><input type="checkbox" name="showIcons" defaultChecked={settings.showIcons} /> Show stage icons or images</label>
          <label className="admin-check"><input type="checkbox" name="showConnectors" defaultChecked={settings.showConnectors} /> Show connecting arrows</label>
          <label className="admin-check"><input type="checkbox" name="showTravelingDot" defaultChecked={settings.showTravelingDot} /> Show the moving connector dot</label>
        </fieldset>

        <fieldset className="admin-fieldset admin-hero-location-settings">
          <legend>Nepal map and Kathmandu marker</legend>
          <label className="admin-check"><input type="checkbox" name="locationVisible" defaultChecked={settings.location.visible} /> Show the location visual</label>
          <label className="admin-check"><input type="checkbox" name="locationMap" defaultChecked={settings.location.showMap} /> Show the Nepal map</label>
          <label className="admin-check"><input type="checkbox" name="locationPin" defaultChecked={settings.location.showPin} /> Show the Kathmandu marker</label>
          <div className="admin-field-grid">
            <div className="admin-field">
              <label htmlFor="hero-location-palette">Map and marker colors</label>
              <select id="hero-location-palette" name="locationPalette" defaultValue={settings.location.palette}>
                {Object.entries(HOME_HERO_FLOW_PALETTE_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
            </div>
            <div className="admin-field">
              <label htmlFor="hero-location-motion">Marker motion</label>
              <select id="hero-location-motion" name="locationMotion" defaultValue={settings.location.motion}>
                <option value="pulse">Gentle pulse</option>
                <option value="still">Still marker</option>
              </select>
              <small className="admin-help">The pulse is also disabled for visitors who prefer reduced motion.</small>
            </div>
          </div>
        </fieldset>
      </SaveForm>
      <form action={resetHomeHeroFlow} className="admin-form-actions">
        <button type="submit" className="admin-button is-secondary">Restore original hero visuals</button>
      </form>
    </section>
  );
}
