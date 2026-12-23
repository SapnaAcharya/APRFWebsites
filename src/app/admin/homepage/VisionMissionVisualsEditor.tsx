import Image from "next/image";
import type { MediaItem } from "@/lib/admin/media";
import { HOME_VM_ICONS, HOME_VM_MOTION_LABELS, HOME_VM_PALETTE_LABELS, type HomeVisionMissionVisuals } from "@/lib/content/home-vision-mission";
import SaveForm from "../SaveForm";
import { resetHomeVisionMissionVisuals, saveHomeVisionMissionVisuals } from "../home-vision-mission-actions";

const ICON_LABELS = { evidence: "Evidence", innovation: "Innovation", research: "Research", growth: "Growth", nepal: "Nepal", globe: "Globe", summit: "Summit" } as const;

export default function VisionMissionVisualsEditor({ settings, library }: { settings: HomeVisionMissionVisuals; library: MediaItem[] }) {
  const images = library.filter((media) => media.mimeType.startsWith("image/"));
  const rows = (kind: "mission" | "vision", label: string, artwork: HomeVisionMissionVisuals["missionArtwork"]) => (
    <fieldset className="admin-fieldset" key={kind}>
      <legend>{label}</legend>
      {artwork.map((item, i) => (
        <div className="admin-field-grid" key={i}>
          <div className="admin-field">
            <label htmlFor={`vm-${kind}-icon-${i}`}>Item {i + 1} icon fallback</label>
            <select id={`vm-${kind}-icon-${i}`} name={`${kind}Icon${i}`} defaultValue={item.icon}>
              {HOME_VM_ICONS.map((icon) => <option key={icon} value={icon}>{ICON_LABELS[icon]}</option>)}
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor={`vm-${kind}-image-${i}`}>Item artwork</label>
            <select id={`vm-${kind}-image-${i}`} name={`${kind}Image${i}`} defaultValue={item.mediaId ?? "icon"}>
              <option value="icon">Use icon fallback</option>
              {images.map((media) => <option key={media.id} value={media.id}>{media.altText || media.originalName}</option>)}
            </select>
          </div>
          {item.image && <Image className="admin-research-art-preview" src={item.image} alt="" width={48} height={48} />}
        </div>
      ))}
    </fieldset>
  );

  return (
    <section className="admin-embedded" aria-labelledby="vm-visuals-title">
      <div className="admin-card-head">
        <div>
          <h3 id="vm-visuals-title">Vision &amp; mission card visuals</h3>
          <p className="admin-card-sub admin-collection-sub">Choose unique artwork for each statement item. The cards use a plain background and reveal their content as visitors scroll.</p>
        </div>
      </div>
      <SaveForm action={saveHomeVisionMissionVisuals} submitLabel="Save card visuals">
        <div className="admin-field-grid">
          <div className="admin-field">
            <label htmlFor="vm-motion">Card reveal</label>
            <select id="vm-motion" name="motion" defaultValue={settings.motion}>
              {Object.entries(HOME_VM_MOTION_LABELS).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
            </select>
            <small className="admin-help">Device reduced-motion preferences are always respected.</small>
          </div>
          <div className="admin-field">
            <label htmlFor="vm-palette">Card accent</label>
            <select id="vm-palette" name="palette" defaultValue={settings.palette}>
              {Object.entries(HOME_VM_PALETTE_LABELS).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
            </select>
          </div>
        </div>
        {rows("mission", "Mission artwork", settings.missionArtwork)}
        {rows("vision", "Vision artwork", settings.visionArtwork)}
        <small className="admin-help">Use each uploaded image once. The image appears in one card item; matching fallback icons are used when no image is selected.</small>
      </SaveForm>
      <form action={resetHomeVisionMissionVisuals} className="admin-form-actions">
        <button type="submit" className="admin-button is-secondary">Restore original card visuals</button>
      </form>
    </section>
  );
}
