import ReadAlong from "@/components/motion/ReadAlong";
import SocialAreaInterior from "./SocialAreaInteriors";
import SocialAreaRail from "./SocialAreaRail";
import { socialAreaAnchor, socialAreas } from "./socialAreas";

/*
 * The three social research areas as always-open illustrated chapters
 * (same pattern as the Economic page's focus areas).
 * A rail names the areas (pinned beside them on wide screens, tracking the
 * one being read; SocialAreaRail.tsx). Each area shows its description and
 * focus points beside an inside view of that area (SocialAreaInteriors.tsx).
 * Keeps the #social-research-areas anchor that "Explore Research Areas" and
 * the hero link to. Data: socialAreas.ts. Styles: .sx-* in
 * src/app/policy-research/social/social-story.css.
 */
export default function SocialPolicyAreas() {
  return (
    <section className="sx section" id="social-research-areas">
      <div className="container">
        <div className="sx-heading">
          <span className="section-label">OUR SOCIAL POLICY FOCUS</span>
          <h2 className="section-heading">
            Investing in People.
            <span className="green-text"> Strengthening Social Systems.</span>
          </h2>
          <ReadAlong
            className="section-description"
            text="Explore the three key areas of social policy research that address essential foundations of human development and inclusive opportunities."
          />
        </div>

        <div className="sx-body">
          <SocialAreaRail />

          <div className="sx-list">
            {socialAreas.map((a, i) => {
              const anchor = socialAreaAnchor(a.id);
              return (
                <article key={a.id} id={anchor} className="sx-area" aria-labelledby={`${anchor}-title`}>
                  <div className="sx-text">
                    <span className="sx-eyebrow">Research area {a.number}</span>
                    <h3 id={`${anchor}-title`}>{a.title}</h3>
                    <ReadAlong text={a.description} />
                    <h4>Key areas of focus</h4>
                    <ul className="sx-focus">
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
                  <div className="sx-figure">
                    <SocialAreaInterior index={i} />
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
