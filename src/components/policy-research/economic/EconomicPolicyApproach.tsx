
"use client";

import { useState } from "react";
import {
  Search,
  Database,
  ChartNoAxesCombined,
  Lightbulb,
  MessagesSquare,
  ArrowRight,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";

interface ResearchStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  activities: string[];
  outcome: string;
  icon: LucideIcon;
}

const researchStages: ResearchStage[] = [
  {
    number: "01",
    title: "Identify Economic Challenges",
    subtitle: "Understanding the questions",
    description:
      "Begin by understanding the economic issues, policy questions and development priorities that require closer examination.",
    activities: [
      "Identify relevant economic issues",
      "Understand the policy context",
      "Define research questions",
    ],
    outcome: "Clearly defined research questions",
    icon: Search,
  },
  {
    number: "02",
    title: "Gather Relevant Evidence",
    subtitle: "Building an evidence base",
    description:
      "Identify relevant information and existing knowledge that can help explain the economic issue being examined.",
    activities: [
      "Review relevant research and publications",
      "Identify available economic data",
      "Consider relevant stakeholder perspectives",
    ],
    outcome: "Relevant evidence and research material",
    icon: Database,
  },
  {
    number: "03",
    title: "Analyse Policy Context",
    subtitle: "Examining the wider picture",
    description:
      "Explore the policy environment, institutional arrangements and economic relationships associated with the research question.",
    activities: [
      "Examine relevant policy frameworks",
      "Explore institutional relationships",
      "Analyse available evidence",
    ],
    outcome: "Structured analysis of the policy context",
    icon: ChartNoAxesCombined,
  },
  {
    number: "04",
    title: "Develop Policy Insights",
    subtitle: "Connecting findings with options",
    description:
      "Organise research findings and consider potential policy options in response to the issues being examined.",
    activities: [
      "Organise research findings",
      "Identify possible policy options",
      "Develop evidence-informed insights",
    ],
    outcome: "Research insights and potential policy options",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Inform Decision-Making",
    subtitle: "Communicating research insights",
    description:
      "Present research findings in accessible formats to contribute to informed policy discussion and decision-making.",
    activities: [
      "Communicate research findings",
      "Support informed policy discussions",
      "Share relevant research outputs",
    ],
    outcome: "Accessible research insights for decision-makers",
    icon: MessagesSquare,
  },
];

export default function EconomicPolicyApproach() {
  const [activeStage, setActiveStage] = useState(0);

  const selectedStage = researchStages[activeStage];
  const ActiveIcon = selectedStage.icon;

  const goToStage = (index: number) => {
    setActiveStage(
      Math.max(0, Math.min(index, researchStages.length - 1))
    );
  };

  return (
    <section className="economic-approach section" id="economic-approach">
      <div className="container">
        <div className="economic-approach-heading">
          <span className="section-label">
            RESEARCH IN ACTION
          </span>

          <h2 className="section-heading">
            From Economic Questions to
            <span className="green-text"> Policy Insights</span>
          </h2>

          <p className="section-description">
            Explore an illustrative research journey showing how
            economic policy questions can be examined through
            evidence, analysis and informed policy perspectives.
          </p>
        </div>

        <div className="economic-approach-layout">
          <div className="economic-approach-stages">
            <div className="economic-approach-progress">
              <span
                style={{
                  width: `${((activeStage + 1) / researchStages.length) * 100}%`,
                }}
              />
            </div>

            {researchStages.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = activeStage === index;

              return (
                <button
                  type="button"
                  key={stage.number}
                  className={`economic-approach-stage ${
                    isActive ? "active" : ""
                  }`}
                  onClick={() => goToStage(index)}
                  aria-pressed={isActive}
                >
                  <span className="economic-approach-stage-number">
                    {stage.number}
                  </span>

                  <span className="economic-approach-stage-icon">
                    <Icon size={21} strokeWidth={1.7} />
                  </span>

                  <span className="economic-approach-stage-text">
                    <strong>{stage.title}</strong>
                    <small>{stage.subtitle}</small>
                  </span>

                  <ArrowRight
                    className="economic-approach-stage-arrow"
                    size={17}
                  />
                </button>
              );
            })}
          </div>

          <div className="economic-approach-detail" aria-live="polite">
            <div className="economic-approach-detail-top">
              <span>RESEARCH STAGE {selectedStage.number}</span>
              <div className="economic-approach-detail-icon">
                <ActiveIcon size={29} strokeWidth={1.6} />
              </div>
            </div>

            <h3>{selectedStage.title}</h3>

            <p className="economic-approach-detail-description">
              {selectedStage.description}
            </p>

            <div className="economic-approach-activities">
              <h4>Key considerations</h4>

              <ul>
                {selectedStage.activities.map((activity) => (
                  <li key={activity}>
                    <span />
                    {activity}
                  </li>
                ))}
              </ul>
            </div>

            <div className="economic-approach-outcome">
              <span>EXPECTED CONTRIBUTION</span>
              <strong>{selectedStage.outcome}</strong>
            </div>

            <div className="economic-approach-navigation">
              <button
                type="button"
                onClick={() => goToStage(activeStage - 1)}
                disabled={activeStage === 0}
                aria-label="Previous research stage"
              >
                <ArrowLeft size={17} />
                Previous
              </button>

              <span>
                {String(activeStage + 1).padStart(2, "0")} / 05
              </span>

              <button
                type="button"
                onClick={() => goToStage(activeStage + 1)}
                disabled={activeStage === researchStages.length - 1}
                aria-label="Next research stage"
              >
                Next
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>

        <div className="economic-approach-note">
          <span>NOTE</span>
          <p>
            The stages shown offer one way to think about policy research;
            the methods used depend on the research question and available
            evidence.
          </p>
        </div>
      </div>
    </section>
  );
}
