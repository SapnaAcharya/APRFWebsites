import ReadAlong from "@/components/motion/ReadAlong";
import EconomicAreaDiagram from "./EconomicAreaDiagrams";
import FocusAreaRail from "./FocusAreaRail";
import FocusAreaScene from "./FocusAreaScenes";
import type { PolicyArea } from "../areaRegistry";
import { withGreen } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";

/*
 * The economic research areas (Admin → Research areas), all visible at once.
 * A rail names the areas (pinned beside them on wide screens, tracking
 * the one being read; FocusAreaRail.tsx). Each area shows APRF's official
 * description with a small scene (FocusAreaScenes.tsx), beside a diagram
 * built from that description's own wording (EconomicAreaDiagrams.tsx).
 * An area added in the admin gets a generic scene (its icon) and its focus
 * points instead of a diagram. Data: lib/db/research-areas.ts. Styles: .ef-* in
 * src/app/policy-research/economic/economic-story.css.
 */
export default function EconomicFocusAreas({ text, areas }: { text: PolicyResearchText["economic"]["areas"]; areas: PolicyArea[] }) {
  return (
    <section className="ef section" id="economic-research-areas">
      <div className="container">
        <div className="ef-heading">
          <span className="section-label">{text.label}</span>
          <h2 className="section-heading">{withGreen(text.heading)}</h2>
          <ReadAlong className="section-description" text={text.description} />
        </div>

        <div className="ef-body">
          <FocusAreaRail areas={areas} />

          <div className="ef-list">
            {areas.map((a) => (
              <article key={a.anchor} id={a.anchor} className="ef-area" aria-labelledby={`${a.anchor}-title`}>
                <div className="ef-text">
                  <span className="ef-eyebrow">{text.eyebrow} {a.number}</span>
                  <h3 id={`${a.anchor}-title`}>{a.title}</h3>
                  {/* Official description, verbatim; ReadAlong only styles it */}
                  {a.description && <ReadAlong text={a.description} />}
                  {a.image ? <img className="ef-scene ef-scene-image" src={a.image.path} alt={a.image.altText || a.title} loading="lazy" decoding="async" /> : <FocusAreaScene index={a.artIndex} icon={a.icon} />}
                </div>

                <EconomicAreaDiagram index={a.artIndex} title={a.title} icon={a.icon} focus={a.focus} text={text.diagrams} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
