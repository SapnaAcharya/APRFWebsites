import ReadAlong from "@/components/motion/ReadAlong";
import EnvironmentalAreaInterior from "./EnvironmentalAreaInteriors";
import EnvironmentalAreaRail from "./EnvironmentalAreaRail";
import { areaIcon, type PolicyArea } from "../areaRegistry";
import { withGreen } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";

/*
 * The environmental research areas (Admin → Research areas) as always-open illustrated
 * chapters (same pattern as the Social page's research areas).
 * A rail names the areas (pinned beside them on wide screens, tracking the
 * one being read; EnvironmentalAreaRail.tsx). Each area shows its
 * descriptions and focus points beside a close-up view of that area
 * (EnvironmentalAreaInteriors.tsx). Replaces the earlier accordion and the
 * separate "Environmental Policy Landscape" section. Keeps the
 * #environmental-research-areas anchor that the overview and the Policy
 * Research domains list link to. An area added in the admin gets a generic
 * landscape. Data: lib/db/research-areas.ts.
 * Styles: .ex-* in src/app/policy-research/environmental/environmental-story.css.
 */
export default function EnvironmentalPolicyAreas({ text, areas }: { text: PolicyResearchText["environmental"]["areas"]; areas: PolicyArea[] }) {
  return (
    <section className="ex section" id="environmental-research-areas">
      <div className="container">
        <div className="ex-heading">
          <span className="section-label">{text.label}</span>
          <h2 className="section-heading">{withGreen(text.heading)}</h2>
          <ReadAlong className="section-description" text={text.description} />
        </div>

        <div className="ex-body">
          <EnvironmentalAreaRail areas={areas} />

          <div className="ex-list">
            {areas.map((a) => {
              const anchor = a.anchor;
              return (
                <article key={anchor} id={anchor} className="ex-area" aria-labelledby={`${anchor}-title`}>
                  <div className="ex-text">
                    <span className="ex-eyebrow">{text.eyebrow} {a.number}</span>
                    <h3 id={`${anchor}-title`}>{a.title}</h3>
                    {a.summary && <p className="ex-lead">{a.summary}</p>}
                    {a.description && <ReadAlong text={a.description} />}
                    {a.focus.length > 0 && (
                      <>
                        <h4>{text.focusTitle}</h4>
                        <ul className="ex-focus">
                          {a.focus.map(({ text: focusText, icon }, k) => {
                            const Icon = areaIcon(icon);
                            return (
                              <li key={k} style={{ "--i": k } as React.CSSProperties}>
                                <span aria-hidden="true">
                                  <Icon size={18} strokeWidth={1.9} />
                                </span>
                                {focusText}
                              </li>
                            );
                          })}
                        </ul>
                      </>
                    )}
                  </div>
                  <div className="ex-figure">
                    {a.image ? <img className="ex-art ex-art-image" src={a.image.path} alt={a.image.altText || a.title} loading="lazy" decoding="async" /> : <EnvironmentalAreaInterior index={a.artIndex} icon={a.icon} />}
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
