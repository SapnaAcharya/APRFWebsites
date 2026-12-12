"use client";

import { useRef } from "react";
import {
  AlertCircle,
  BookOpen,
  Search,
  Lightbulb,
  ClipboardCheck,
  CheckCircle2,
} from "lucide-react";
import { useScrollStep } from "@/components/publications/graphics/useScrollStep";

/*
 * "From evidence to action" as a staircase: each stage is one step up, and
 * the steps light up in turn as the section scrolls into view. All wording
 * is unchanged from the earlier tabbed version.
 * Styles: .rf-* in src/styles/pages/publications/graphics.css.
 */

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
  const ref = useRef<HTMLOListElement>(null);
  const { step } = useScrollStep(ref, frameworkSteps.length);

  return (
    <section className="section policy-rec-framework">
      <div className="container">
        <div className="policy-rec-framework-heading">
          <span className="section-label">FROM EVIDENCE TO ACTION</span>

          <h2 className="section-heading">
            How Policy Ideas Become{" "}
            <span className="green-text">Actionable Insights</span>
          </h2>

          <p className="section-description">
            Explore an illustrative journey showing how research
            and policy analysis can inform practical policy options.
          </p>
        </div>

        <ol className="rf-stairs fam-policy" ref={ref}>
          {frameworkSteps.map((item, index) => {
            const Icon = item.icon;
            const state =
              index < step ? " is-reached" : index === step ? " is-current" : "";

            return (
              <li
                key={item.number}
                className={`rf-step${state}`}
                style={{ "--i": index } as React.CSSProperties}
              >
                <div className="rf-text">
                  <div className="rf-badge">
                    <span className="rf-icon"><Icon size={20} /></span>
                    <span className="rf-num">{item.number}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="rf-short">{item.short}</p>
                  <p className="rf-desc">{item.description}</p>
                  <p className="rf-question">{item.question}</p>
                </div>
                <div className="rf-stair" aria-hidden="true" />
              </li>
            );
          })}
        </ol>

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
