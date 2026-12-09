
"use client";

import { useState } from "react";
import {
  FileText,
  Globe2,
  Search,
  Brain,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

const paperStages = [
  {
    number: "01",
    title: "Issue and Context",
    short: "Introduce the policy question",
    description:
      "Establish the policy issue and explain the broader economic, social, environmental, or institutional context in which it arises.",
    question: "What issue are we examining?",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Background and Evidence",
    short: "Explore relevant information",
    description:
      "Consider relevant research, available information, historical context, and existing knowledge related to the subject.",
    question: "What information helps us understand this issue?",
    icon: Search,
  },
  {
    number: "03",
    title: "Analytical Perspectives",
    short: "Examine different viewpoints",
    description:
      "Explore different interpretations, contributing factors, stakeholder perspectives, and possible implications.",
    question: "How can this issue be understood from different viewpoints?",
    icon: Brain,
  },
  {
    number: "04",
    title: "Discussion and Insights",
    short: "Develop an informed discussion",
    description:
      "Bring together the perspectives and analysis to develop a clearer understanding of the policy question.",
    question: "What insights emerge from the discussion?",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Conclusions and Implications",
    short: "Consider the wider implications",
    description:
      "Summarize the central arguments and discuss relevant implications, questions, or areas for further consideration.",
    question: "What should readers take away from the analysis?",
    icon: FileText,
  },
];

export default function PerspectivePaperStructure() {
  const [activeStage, setActiveStage] = useState(0);

  const selectedStage = paperStages[activeStage];
  const ActiveIcon = selectedStage.icon;

  return (
    <section className="section perspective-structure">
      <div className="container">
        <div className="perspective-structure-heading">
          <span className="section-label">
            UNDERSTANDING THE PUBLICATION
          </span>

          <h2 className="section-heading">
            Inside a{" "}
            <span className="green-text">Perspective Paper</span>
          </h2>

          <p className="section-description">
            Explore an illustrative structure showing how a
            perspective paper may develop an issue from its
            context to wider policy implications.
          </p>
        </div>

        <div className="perspective-structure-layout">
          <div className="perspective-stage-list">
            {paperStages.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = activeStage === index;

              return (
                <button
                  type="button"
                  key={stage.number}
                  className={`perspective-stage ${
                    isActive ? "active" : ""
                  }`}
                  onClick={() => setActiveStage(index)}
                  aria-pressed={isActive}
                >
                  <span className="perspective-stage-number">
                    {stage.number}
                  </span>

                  <span className="perspective-stage-icon">
                    <Icon size={20} />
                  </span>

                  <span className="perspective-stage-text">
                    <strong>{stage.title}</strong>
                    <small>{stage.short}</small>
                  </span>

                  <ArrowRight
                    size={17}
                    className="perspective-stage-arrow"
                  />
                </button>
              );
            })}
          </div>

          <div className="perspective-stage-detail" aria-live="polite">
            <div className="perspective-stage-detail-top">
              <span>ILLUSTRATIVE PAPER STRUCTURE</span>
              <span>
                {String(activeStage + 1).padStart(2, "0")} / 05
              </span>
            </div>

            <div className="perspective-stage-detail-icon">
              <ActiveIcon size={30} />
            </div>

            <h3>{selectedStage.title}</h3>

            <p>{selectedStage.description}</p>

            <div className="perspective-stage-question">
              <span>GUIDING QUESTION</span>
              <strong>{selectedStage.question}</strong>
            </div>

            <div className="perspective-stage-navigation">
              <button
                type="button"
                disabled={activeStage === 0}
                onClick={() =>
                  setActiveStage((value) => Math.max(0, value - 1))
                }
              >
                Previous
              </button>

              <button
                type="button"
                disabled={activeStage === paperStages.length - 1}
                onClick={() =>
                  setActiveStage((value) =>
                    Math.min(paperStages.length - 1, value + 1)
                  )
                }
              >
                Next Stage
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <p className="perspective-structure-note">
          This is a proposed explanatory structure only. The
          organization and content of actual perspective papers
          may vary according to their subject and author.
        </p>
      </div>
    </section>
  );
}
