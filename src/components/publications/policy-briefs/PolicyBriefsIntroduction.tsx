import { BookOpen, Lightbulb, Target } from "lucide-react";

const themes = [
  {
    icon: BookOpen,
    number: "01",
    title: "Research-Based Insights",
    description:
      "Presenting research and evidence in a concise format to help readers understand important policy issues.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Policy Perspectives",
    description:
      "Highlighting relevant perspectives and considerations around economic, social, and environmental policy.",
  },
  {
    icon: Target,
    number: "03",
    title: "Informed Decisions",
    description:
      "Making research knowledge more accessible to policymakers, institutions, practitioners, and interested readers.",
  },
];

export default function PolicyBriefsIntroduction() {
  return (
    <section className="policy-briefs-intro section">
      <div className="container">
        <div className="policy-briefs-intro-heading">
          <div>
            <span className="section-label">ABOUT POLICY BRIEFS</span>
            <h2 className="section-heading">
              Research Made Accessible.
              <span className="green-text"> Insights Made Relevant.</span>
            </h2>
          </div>

          <p className="section-description">
            Policy briefs communicate research findings and policy issues in
            a focused, accessible format. They help readers engage with
            evidence, understand key considerations, and explore relevant
            policy perspectives.
          </p>
        </div>

        <div className="policy-briefs-themes">
          {themes.map((theme) => {
            const Icon = theme.icon;

            return (
              <article className="policy-brief-theme" key={theme.number}>
                <div className="policy-brief-theme-top">
                  <span>{theme.number}</span>
                  <Icon size={25} strokeWidth={1.6} />
                </div>

                <h3>{theme.title}</h3>
                <p>{theme.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}