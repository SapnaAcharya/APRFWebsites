import Image from "next/image";
import type { MediaItem } from "@/lib/admin/media";
import {
  HOME_RESEARCH_CARD_MOTION_LABELS,
  HOME_RESEARCH_DIAGRAM_MOTION_LABELS,
  HOME_RESEARCH_DOMAIN_SLUGS,
  HOME_RESEARCH_PALETTE_LABELS,
  type HomeResearchVisualSettings,
} from "@/lib/content/home-research-visuals";
import SaveForm from "../SaveForm";
import { resetHomeResearchVisuals, saveHomeResearchVisuals } from "../home-research-visual-actions";

const DOMAIN_NAMES = { economic: "Economic", social: "Social", environmental: "Environmental" } as const;

export default function ResearchDomainVisualsEditor({ settings, library }: { settings: HomeResearchVisualSettings; library: MediaItem[] }) {
  const images = library.filter((item) => item.mimeType.startsWith("image/"));
  return (
    <section className="admin-embedded admin-research-visuals" aria-labelledby="research-visuals-title">
      <div className="admin-card-head">
        <div>
          <h3 id="research-visuals-title">Research section visuals</h3>
          <p className="admin-card-sub admin-collection-sub">Control the card order and approved motion, then adjust the shared-purpose diagram. Card photos and wording remain in the controls above.</p>
        </div>
      </div>
      <SaveForm action={saveHomeResearchVisuals} submitLabel="Save research visuals">
        <fieldset className="admin-fieldset">
          <legend>Card order</legend>
          <div className="admin-field-grid">
            {HOME_RESEARCH_DOMAIN_SLUGS.map((slug) => (
              <div className="admin-field" key={slug}>
                <label htmlFor={`home-research-order-${slug}`}>{DOMAIN_NAMES[slug]} position</label>
                <select id={`home-research-order-${slug}`} name={`order_${slug}`} defaultValue={settings.order.indexOf(slug)}>
                  {HOME_RESEARCH_DOMAIN_SLUGS.map((_, index) => <option key={index} value={index}>{index + 1}</option>)}
                </select>
              </div>
            ))}
          </div>
          <small className="admin-help">Each domain needs a different position. The shared-purpose diagram follows the same order.</small>
        </fieldset>

        <div className="admin-field-grid">
          <div className="admin-field">
            <label htmlFor="home-research-card-motion">Research card motion</label>
            <select id="home-research-card-motion" name="cardMotion" defaultValue={settings.cardMotion}>
              {Object.entries(HOME_RESEARCH_CARD_MOTION_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </div>
          <label className="admin-check"><input type="checkbox" name="showCardIcons" defaultChecked={settings.showCardIcons} /> Show the built-in icons on research cards</label>
        </div>

        <fieldset className="admin-fieldset admin-research-visual-diagram">
          <legend>Shared-purpose diagram</legend>
          <label className="admin-check"><input type="checkbox" name="diagramVisible" defaultChecked={settings.diagramVisible} /> Show the diagram beside the research heading</label>
          {HOME_RESEARCH_DOMAIN_SLUGS.map((slug) => (
            <div className="admin-field-grid admin-research-diagram-art" key={slug}>
              <div className="admin-field">
                <label htmlFor={`home-research-art-${slug}`}>{DOMAIN_NAMES[slug]} diagram artwork</label>
                <select id={`home-research-art-${slug}`} name={`image_${slug}`} defaultValue={settings.artwork[slug].mediaId ?? "icon"}>
                  <option value="icon">Use the built-in domain icon</option>
                  {images.map((image) => <option key={image.id} value={image.id}>{image.altText || image.originalName}</option>)}
                </select>
                <small className="admin-help">Choose an image from Media or keep the built-in icon.</small>
              </div>
              {settings.artwork[slug].image && <Image className="admin-research-art-preview" src={settings.artwork[slug].image!} alt="" width={48} height={48} />}
            </div>
          ))}
          <div className="admin-field-grid">
            <div className="admin-field">
              <label htmlFor="home-research-diagram-motion">Diagram motion</label>
              <select id="home-research-diagram-motion" name="diagramMotion" defaultValue={settings.diagramMotion}>
                {Object.entries(HOME_RESEARCH_DIAGRAM_MOTION_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
              <small className="admin-help">Visitors who prefer reduced motion see a still diagram.</small>
            </div>
            <div className="admin-field">
              <label htmlFor="home-research-diagram-palette">Diagram color palette</label>
              <select id="home-research-diagram-palette" name="diagramPalette" defaultValue={settings.diagramPalette}>
                {Object.entries(HOME_RESEARCH_PALETTE_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
            </div>
          </div>
          <label className="admin-check"><input type="checkbox" name="showConnectors" defaultChecked={settings.showConnectors} /> Show connecting lines</label>
          <label className="admin-check"><input type="checkbox" name="showParticles" defaultChecked={settings.showParticles} /> Show moving dots along the lines</label>
          <label className="admin-check"><input type="checkbox" name="showHub" defaultChecked={settings.showHub} /> Show the shared-purpose hub</label>
        </fieldset>
      </SaveForm>
      <form action={resetHomeResearchVisuals} className="admin-form-actions">
        <button type="submit" className="admin-button is-secondary">Restore original research visuals</button>
      </form>
    </section>
  );
}
