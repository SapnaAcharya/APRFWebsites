
"use client";

import { useState } from "react";
import {
  AlertCircle,
  BookOpen,
  Search,
  Lightbulb,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const frameworkSteps = [
  {
    number: "01",
    title: "Policy Challenge",
    short: "Identify the issue",
    description:
      "Begin by defining a policy challenge, understanding who it affects, and examining the wider context in which it occurs.",
    question: "What is the problem, and why does it matter?",
    icon: AlertCircle,
  },
  {
    number: "02",
    title: "Research Evidence",
    short: "Understand the evidence",
    description:
      "Explore relevant research, available data, existing studies, and contextual information that can help explain the challenge.",
    question: "What does the available evidence tell us?",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "Policy Analysis",
    short: "Examine possible responses",
    description:
      "Consider the underlying causes, potential policy options, relevant stakeholders, and practical constraints.",
    question: "What options could address the challenge?",
    icon: Search,
  },
  {
    number: "04",
    title: "Recommendations",
    short: "Identify possible actions",
    description:
      "Translate research insights and policy analysis into clear, relevant, and evidence-informed policy options.",
    question: "What actions could decision-makers consider?",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Implementation Considerations",
    short: "Consider the way forward",
    description:
      "Consider institutional responsibilities, resources, coordination, and other factors that may influence implementation.",
    question: "What would be needed to put an option into practice?",
    icon: ClipboardCheck,
  },
];

export default function RecommendationFramework() {
  const [activeStep, setActiveStep] = useState(0);

  const currentStep = frameworkSteps[activeStep];
  const ActiveIcon = currentStep.icon;

  return (
    <section className="section policy-rec-framework">
      <div className="container">
        <div className="policy-rec-framework-heading">
          <span className="section-label">
            FROM EVIDENCE TO ACTION
          </span>

          <h2 className="section-heading">
            How Policy Ideas Become{" "}
            <span className="green-text">Actionable Insights</span>
          </h2>

          <p className="section-description">
            Explore an illustrative journey showing how research
            and policy analysis can inform practical policy options.
          </p>
        </div>

        <div className="policy-rec-framework-layout">
          <div className="policy-rec-framework-steps">
            {frameworkSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;

              return (
                <button
                  type="button"
                  key={step.number}
                  className={`policy-rec-framework-step ${
                    isActive ? "active" : ""
                  }`}
                  onClick={() => setActiveStep(index)}
                  aria-pressed={isActive}
                >
                  <span className="policy-rec-step-number">
                    {step.number}
                  </span>

                  <span className="policy-rec-step-icon">
                    <Icon size={21} />
                  </span>

                  <span className="policy-rec-step-text">
                    <strong>{step.title}</strong>
                    <small>{step.short}</small>
                  </span>

                  <ArrowRight
                    className="policy-rec-step-arrow"
                    size={18}
                  />
                </button>
              );
            })}
          </div>

          <div className="policy-rec-framework-detail" aria-live="polite">
            <div className="policy-rec-detail-top">
              <span>FRAMEWORK STAGE {currentStep.number}</span>
              <span>
                {String(activeStep + 1).padStart(2, "0")} / 05
              </span>
            </div>

            <div className="policy-rec-detail-icon">
              <ActiveIcon size={30} />
            </div>

            <h3>{currentStep.title}</h3>

            <p>{currentStep.description}</p>

            <div className="policy-rec-detail-question">
              <span>KEY QUESTION</span>
              <strong>{currentStep.question}</strong>
            </div>

            <div className="policy-rec-framework-navigation">
              <button
                type="button"
                onClick={() =>
                  setActiveStep((step) => Math.max(0, step - 1))
                }
                disabled={activeStep === 0}
              >
                Previous
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveStep((step) =>
                    Math.min(frameworkSteps.length - 1, step + 1)
                  )
                }
                disabled={activeStep === frameworkSteps.length - 1}
              >
                Next Stage <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="policy-rec-framework-note">
          <CheckCircle2 size={18} />
          <p>
            This is an illustrative policy-development framework
            intended to explain the relationship between research,
            analysis, and policy action. It is not a statement of
            APRF&apos;s formally approved methodology.
          </p>
        </div>
      </div>
    </section>
  );
}
