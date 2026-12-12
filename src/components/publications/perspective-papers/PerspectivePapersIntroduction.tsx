
import DocAnatomy, { type DocPart } from "@/components/publications/graphics/DocAnatomy";

const parts: [DocPart, DocPart, DocPart] = [
  {
    icon: "search",
    title: "Examine Complex Issues",
    description:
      "Explore important policy questions by examining their context, contributing factors, and wider development implications.",
  },
  {
    icon: "scale",
    title: "Consider Different Viewpoints",
    description:
      "Present and examine different perspectives to support a more comprehensive understanding of policy challenges.",
  },
  {
    icon: "lightbulb",
    title: "Develop New Insights",
    description:
      "Explore ideas and analytical viewpoints that can contribute to informed policy discussions and further research.",
  },
];

export default function PerspectivePapersIntroduction() {
  return (
    <section
      className="section perspective-intro"
      id="perspective-introduction"
    >
      <div className="container">
        <div className="perspective-intro-heading">
          <span className="section-label">
            ABOUT PERSPECTIVE PAPERS
          </span>

          <h2 className="section-heading">
            Looking Beyond the{" "}
            <span className="green-text">Surface of Policy Issues</span>
          </h2>

          <p className="section-description">
            Perspective papers provide an opportunity to examine
            policy questions through analytical viewpoints,
            contextual understanding, and critical discussion.
            They can help readers consider different dimensions
            of an issue and its potential implications.
          </p>
        </div>

        <div className="ra-panel fam-perspectives">
          <DocAnatomy parts={parts} />
        </div>

        <p className="perspective-intro-note">
          The description above explains the intended role of
          this publication category. Individual papers and their
          editorial formats will be presented according to their
          verified publication information.
        </p>
      </div>
    </section>
  );
}
