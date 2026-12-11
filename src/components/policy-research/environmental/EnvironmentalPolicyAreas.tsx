import ReadAlong from "@/components/motion/ReadAlong";
import EnvironmentalAreaInterior from "./EnvironmentalAreaInteriors";
import EnvironmentalAreaRail from "./EnvironmentalAreaRail";
import { environmentalAreaAnchor, environmentalAreas } from "./environmentalAreas";

/*
 * The three environmental research areas as always-open illustrated
 * chapters (same pattern as the Social page's research areas).
 * A rail names the areas (pinned beside them on wide screens, tracking the
 * one being read; EnvironmentalAreaRail.tsx). Each area shows its
 * descriptions and focus points beside a close-up view of that area
 * (EnvironmentalAreaInteriors.tsx). Replaces the earlier accordion and the
 * separate "Environmental Policy Landscape" section. Keeps the
 * #environmental-research-areas anchor that the overview and the Policy
 * Research domains list link to. Data: environmentalAreas.ts.
 * Styles: .ex-* in src/app/policy-research/environmental/environmental-story.css.
 */
export default function EnvironmentalPolicyAreas() {
  return (
    <section className="ex section" id="environmental-research-areas">
      <div className="container">
        <div className="ex-heading">
          <span className="section-label">OUR ENVIRONMENTAL RESEARCH DOMAINS</span>
          <h2 className="section-heading">
            Exploring the Policies That Shape
            <span className="green-text"> Our Environment.</span>
          </h2>
          <ReadAlong
            className="section-description"
            text="Explore APRF's three environmental policy research areas and discover the policy themes connected to each domain."
          />
        </div>

        <div className="ex-body">
          <EnvironmentalAreaRail />

          <div className="ex-list">
            {environmentalAreas.map((a, i) => {
              const anchor = environmentalAreaAnchor(a.id);
              return (
                <article key={a.id} id={anchor} className="ex-area" aria-labelledby={`${anchor}-title`}>
                  <div className="ex-text">
                    <span className="ex-eyebrow">Research area {a.number}</span>
                    <h3 id={`${anchor}-title`}>{a.title}</h3>
                    <p className="ex-lead">{a.shortDescription}</p>
                    <ReadAlong text={a.expandedDescription} />
                    <h4>Key areas of focus</h4>
                    <ul className="ex-focus">
                      {a.focus.map(({ text, icon: Icon }, k) => (
                        <li key={text} style={{ "--i": k } as React.CSSProperties}>
                          <span aria-hidden="true">
                            <Icon size={18} strokeWidth={1.9} />
                          </span>
                          {text}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="ex-figure">
                    <EnvironmentalAreaInterior index={i} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
