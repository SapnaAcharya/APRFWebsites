import ReadAlong from "@/components/motion/ReadAlong";
import EnvironmentalRoles from "./EnvironmentalRoles";
import EnvironmentalValley from "./EnvironmentalValley";

/*
 * Understanding Environmental Sustainability, in three numbered steps (same
 * layout as the Social page's "Understanding Social Development"):
 *  1. What environmental policies do: the three roles from the first
 *     paragraph, drawn and merging into "a sustainable future"
 *     (EnvironmentalRoles.tsx).
 *  2. Three interconnected areas: the official areas as windows on one
 *     valley (EnvironmentalValley.tsx), each linking to its area below.
 *  3. Link to the research areas section.
 * The section's two paragraphs stay, unchanged, as the captions of steps 1
 * and 2. Keeps the #environmental-overview anchor the hero's "Explore
 * Environmental Research" button scrolls to.
 * Styles: .es-* and .ev-* in src/app/policy-research/environmental/environmental-story.css.
 */
export default function EnvironmentalPolicyOverview() {
  return (
    <section className="ev-section section" id="environmental-overview">
      <div className="container">
        <div className="ev-heading">
          <span className="section-label">UNDERSTANDING ENVIRONMENTAL SUSTAINABILITY</span>
          <h2 className="section-heading">
            Shaping a Sustainable Future Through
            <span className="green-text"> Better Policies.</span>
          </h2>
        </div>

        {/* 1. What environmental policies do */}
        <figure className="es-figure">
          <figcaption className="es-step">
            <span aria-hidden="true">1</span> Environmental policies play a role in
          </figcaption>
          <div className="es-card">
            <EnvironmentalRoles />
            <ReadAlong
              className="es-caption"
              text="Environmental policies play an important role in addressing environmental challenges, managing natural resources, and supporting sustainable development."
            />
          </div>
        </figure>

        {/* 2. The three research areas as windows on one valley */}
        <figure className="es-figure">
          <figcaption className="es-step">
            <span aria-hidden="true">2</span> Three interconnected areas
          </figcaption>
          <div className="es-card">
            <EnvironmentalValley />
            <ReadAlong
              className="es-caption"
              text="Through its Environmental Policy Research domain, APRF focuses on three interconnected areas: climate action, green economy, and pollution control and waste management."
            />
          </div>
        </figure>

        {/* 3. On to the research areas */}
        <a href="#environmental-research-areas" className="es-step es-step-link">
          <span aria-hidden="true">3</span> Explore Research Areas
        </a>
      </div>
    </section>
  );
}
