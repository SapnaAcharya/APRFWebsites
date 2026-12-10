import ReadAlong from "@/components/motion/ReadAlong";
import EconomicAreaDiagram from "./EconomicAreaDiagrams";
import FocusAreaRail from "./FocusAreaRail";
import FocusAreaScene from "./FocusAreaScenes";
import { economicAreas } from "./economicAreas";

/*
 * The five economic research areas, all visible at once.
 * A rail names the five areas (pinned beside them on wide screens, tracking
 * the one being read; FocusAreaRail.tsx). Each area shows APRF's official
 * description with a small scene (FocusAreaScenes.tsx), beside a diagram
 * built from that description's own wording (EconomicAreaDiagrams.tsx).
 * Data: economicAreas.ts. Styles: .ef-* in
 * src/app/policy-research/economic/economic-story.css.
 */
export default function EconomicFocusAreas() {
  return (
    <section className="ef section" id="economic-research-areas">
      <div className="container">
        <div className="ef-heading">
          <span className="section-label">OUR ECONOMIC RESEARCH DOMAINS</span>
          <h2 className="section-heading">
            Five Focus Areas.
            <span className="green-text"> One Connected Economy.</span>
          </h2>
          <ReadAlong
            className="section-description"
            text="Economic policy involves interconnected decisions across public finance, industries, employment, technology and government institutions. APRF's economic policy research domain is organised around five focus areas."
          />
        </div>

        <div className="ef-body">
          <FocusAreaRail />

          <div className="ef-list">
            {economicAreas.map((a, i) => (
              <article key={a.number} id={`economic-area-${a.number}`} className="ef-area" aria-labelledby={`economic-area-${a.number}-title`}>
                <div className="ef-text">
                  <span className="ef-eyebrow">Focus area {a.number}</span>
                  <h3 id={`economic-area-${a.number}-title`}>{a.title}</h3>
                  {/* Official description, verbatim; ReadAlong only styles it */}
                  <ReadAlong text={a.description} />
                  <FocusAreaScene index={i} />
                </div>

                <EconomicAreaDiagram index={i} title={a.title} icon={a.icon} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
