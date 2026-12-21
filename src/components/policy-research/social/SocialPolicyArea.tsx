import ReadAlong from "@/components/motion/ReadAlong";
import SocialAreaInterior from "./SocialAreaInteriors";
import SocialAreaRail from "./SocialAreaRail";
import { areaIcon, type PolicyArea } from "../areaRegistry";
import { withGreen } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";

/*
 * The social research areas (Admin → Research areas) as always-open illustrated chapters
 * (same pattern as the Economic page's focus areas).
 * A rail names the areas (pinned beside them on wide screens, tracking the
 * one being read; SocialAreaRail.tsx). Each area shows its description and
 * focus points beside an inside view of that area (SocialAreaInteriors.tsx).
 * Keeps the #social-research-areas anchor that "Explore Research Areas" and
 * the hero link to. An area added in the admin gets a generic interior.
 * Data: lib/db/research-areas.ts. Styles: .sx-* in
 * src/app/policy-research/social/social-story.css.
 */
export default function SocialPolicyAreas({ text, areas }: { text: PolicyResearchText["social"]["areas"]; areas: PolicyArea[] }) {
  return (
    <section className="sx section" id="social-research-areas">
      <div className="container">
        <div className="sx-heading">
          <span className="section-label">{text.label}</span>
          <h2 className="section-heading">{withGreen(text.heading)}</h2>
          <ReadAlong className="section-description" text={text.description} />
        </div>

        <div className="sx-body">
          <SocialAreaRail areas={areas} />

          <div className="sx-list">
            {areas.map((a) => {
              const anchor = a.anchor;
              return (
                <article key={anchor} id={anchor} className="sx-area" aria-labelledby={`${anchor}-title`}>
                  <div className="sx-text">
                    <span className="sx-eyebrow">{text.eyebrow} {a.number}</span>
                    <h3 id={`${anchor}-title`}>{a.title}</h3>
                    {a.description && <ReadAlong text={a.description} />}
                    {a.focus.length > 0 && (
                      <>
                        <h4>{text.focusTitle}</h4>
                        <ul className="sx-focus">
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
                  <div className="sx-figure">
                    {a.image ? <img className="sx-art sx-art-image" src={a.image.path} alt={a.image.altText || a.title} loading="lazy" decoding="async" /> : <SocialAreaInterior index={a.artIndex} icon={a.icon} />}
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
