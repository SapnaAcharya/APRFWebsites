
import {
  Search,
  BarChart3,
  Compass,
  ArrowUpRight,
} from "lucide-react";

const policySteps = [
  {
    number: "01",
    icon: Search,
    title: "Understand the Challenge",
    description:
      "Identify important economic, social, and environmental policy challenges.",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Examine the Evidence",
    description:
      "Explore available research, information, and relevant policy perspectives.",
  },
  {
    number: "03",
    icon: Compass,
    title: "Inform Policy Action",
    description:
      "Present practical considerations that can support informed decision-making.",
  },
];

export default function PolicyRecommendationsIntro() {
  return (
    <section className="section policy-rec-intro">
      <div className="container">
        <div className="policy-rec-intro-grid">
          <div className="policy-rec-intro-heading">
            <span className="section-label">
              RESEARCH INTO ACTION
            </span>

            <h2 className="section-heading">
              Evidence Is the Beginning.{" "}
              <span className="green-text">
                Action Is the Goal.
              </span>
            </h2>

            <p className="policy-rec-intro-lead">
              Better policy decisions begin with a clear
              understanding of the challenges and the evidence
              surrounding them.
            </p>
          </div>

          <div className="policy-rec-intro-content">
            <p>
              Policy recommendations communicate possible
              responses to important development challenges.
              They connect research insights with practical
              considerations for policymakers, institutions,
              and other stakeholders.
            </p>

            <p>
              Across economic, social, and environmental policy
              areas, research-based perspectives can contribute
              to informed discussions and better understanding
              of potential policy directions.
            </p>

            <a
              href="#recommendation-domains"
              className="policy-rec-intro-link"
            >
              Explore Research Domains
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="policy-rec-process">
          <div className="policy-rec-process-heading">
            <span className="section-label">
              THE CONNECTION
            </span>

            <h3>
              From Understanding Challenges to Informing Decisions
            </h3>
          </div>

          <div className="policy-rec-process-grid">
            {policySteps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  className="policy-rec-process-card"
                  key={step.number}
                >
                  <div className="policy-rec-process-top">
                    <span>{step.number}</span>

                    <div className="policy-rec-process-icon">
                      <Icon size={23} />
                    </div>
                  </div>

                  <h4>{step.title}</h4>

                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>

          <p className="policy-rec-process-note">
            An illustrative explanation of how research can
            inform policy discussions, not a formally approved
            APRF methodology.
          </p>
        </div>
      </div>
    </section>
  );
}
