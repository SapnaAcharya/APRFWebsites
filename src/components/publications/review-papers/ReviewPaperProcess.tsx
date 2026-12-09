"use client";

import { useState } from "react";
import {
  Search,
  BookOpen,
  GitCompareArrows,
  Lightbulb,
  FileCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const stages = [
  {
    number: "01",
    title: "Define the Research Question",
    description:
      "Establish the topic, scope, and central question that the review aims to explore.",
    detail:
      "A clearly defined research question helps establish what information is relevant and which boundaries the review should follow.",
    icon: Search,
  },
  {
    number: "02",
    title: "Explore Existing Literature",
    description:
      "Identify relevant publications, studies, reports, and other available sources.",
    detail:
      "Relevant sources may include academic studies, institutional reports, policy documents, and other credible materials appropriate to the topic.",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "Compare Research Findings",
    description:
      "Examine similarities, differences, and relationships across the selected sources.",
    detail:
      "Comparing sources can help reveal where findings are consistent, where perspectives differ, and how the available evidence relates.",
    icon: GitCompareArrows,
  },
  {
    number: "04",
    title: "Synthesize Key Insights",
    description:
      "Organize the findings into themes and develop an overall understanding.",
    detail:
      "Synthesis brings individual findings together into a coherent discussion while keeping the strengths and limitations of the sources in view.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Present Conclusions",
    description:
      "Communicate the overall insights, limitations, and possible areas for further research.",
    detail:
      "The final paper can explain what the reviewed literature contributes, where uncertainty remains, and which questions may require further investigation.",
    icon: FileCheck,
  },
];

export default function ReviewPaperProcess() {
  const [activeStage, setActiveStage] = useState(0);

  const current = stages[activeStage];
  const CurrentIcon = current.icon;

  return (
    <section className="review-process section">
      <div className="container">
        <div className="review-process-heading">
          <span className="section-label">UNDERSTANDING THE PROCESS</span>

          <h2 className="section-heading">
            From Existing Literature to Meaningful Insights.
          </h2>

          <p className="section-description">
            Explore an illustrative sequence showing how existing research
            may be examined and brought together in a review paper.
          </p>
        </div>

        <div className="review-process-layout">
          <div className="review-process-stages">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = activeStage === index;

              return (
                <button
                  type="button"
                  key={stage.number}
                  className={`review-stage ${isActive ? "active" : ""}`}
                  onClick={() => setActiveStage(index)}
                  aria-pressed={isActive}
                >
                  <span className="review-stage-number">
                    {stage.number}
                  </span>

                  <Icon size={20} />

                  <span className="review-stage-title">
                    {stage.title}
                  </span>

                  <ArrowRight size={17} className="review-stage-arrow" />
                </button>
              );
            })}
          </div>

          <div className="review-process-detail" aria-live="polite">
            <span className="review-detail-label">
              STAGE {current.number}
            </span>

            <div className="review-detail-icon">
              <CurrentIcon size={30} />
            </div>

            <h3>{current.title}</h3>
            <p>{current.detail}</p>

            <div className="review-detail-navigation">
              <span>
                {activeStage + 1} of {stages.length}
              </span>

              <div>
                <button
                  type="button"
                  aria-label="Previous stage"
                  disabled={activeStage === 0}
                  onClick={() =>
                    setActiveStage((value) => Math.max(0, value - 1))
                  }
                >
                  <ArrowLeft size={18} />
                </button>

                <button
                  type="button"
                  aria-label="Next stage"
                  disabled={activeStage === stages.length - 1}
                  onClick={() =>
                    setActiveStage((value) =>
                      Math.min(stages.length - 1, value + 1)
                    )
                  }
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="review-editorial-note">
          Illustrative explanation only. Actual review methods and paper
          structures depend on the research question and selected approach.
        </p>
      </div>
    </section>
  );
}