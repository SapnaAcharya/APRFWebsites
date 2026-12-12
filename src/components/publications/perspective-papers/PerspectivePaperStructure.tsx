"use client";

import { useRef } from "react";
import { FileText, Globe2, Search, Brain, Lightbulb } from "lucide-react";
import { useScrollStep } from "@/components/publications/graphics/useScrollStep";

/*
 * "Inside a Perspective Paper" as a drawn document: each of the five parts
 * is a section of the page, labelled alongside, filling in as the section
 * scrolls. Hovering a label highlights its part of the page. All wording is
 * unchanged from the earlier tabbed version.
 * Styles: .da-* in src/styles/pages/publications/graphics.css.
 */

const paperStages = [
  {
    number: "01",
    title: "Issue and Context",
    short: "Introduce the policy question",
    description:
      "Establish the policy issue and explain the broader economic, social, environmental, or institutional context in which it arises.",
    question: "What issue are we examining?",
    icon: Globe2,
    lines: 2,
  },
  {
    number: "02",
    title: "Background and Evidence",
    short: "Explore relevant information",
    description:
      "Consider relevant research, available information, historical context, and existing knowledge related to the subject.",
    question: "What information helps us understand this issue?",
    icon: Search,
    lines: 4,
  },
  {
    number: "03",
    title: "Analytical Perspectives",
    short: "Examine different viewpoints",
    description:
      "Explore different interpretations, contributing factors, stakeholder perspectives, and possible implications.",
    question: "How can this issue be understood from different viewpoints?",
    icon: Brain,
    lines: 4,
  },
  {
    number: "04",
    title: "Discussion and Insights",
    short: "Develop an informed discussion",
    description:
      "Bring together the perspectives and analysis to develop a clearer understanding of the policy question.",
    question: "What insights emerge from the discussion?",
    icon: Lightbulb,
    lines: 3,
  },
  {
    number: "05",
    title: "Conclusions and Implications",
    short: "Consider the wider implications",
    description:
      "Summarize the central arguments and discuss relevant implications, questions, or areas for further consideration.",
    question: "What should readers take away from the analysis?",
    icon: FileText,
    lines: 2,
  },
];

export default function PerspectivePaperStructure() {
  const ref = useRef<HTMLOListElement>(null);
  const { step } = useScrollStep(ref, paperStages.length);

  return (
    <section className="section perspective-structure">
      <div className="container">
        <div className="perspective-structure-heading">
          <span className="section-label">UNDERSTANDING THE PUBLICATION</span>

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

        <ol className="da-anatomy fam-perspectives" ref={ref}>
          {paperStages.map((stage, index) => {
            const Icon = stage.icon;
            const state =
              index < step ? " is-reached" : index === step ? " is-current" : "";

            return (
              <li key={stage.number} className={`da-row${state}`}>
                {/* this part of the drawn page */}
                <div className="da-block" aria-hidden="true">
                  <span className="da-block-head">
                    <Icon size={15} />
                    <i />
                  </span>
                  {Array.from({ length: stage.lines }, (_, i) => (
                    <i key={i} className="da-line" />
                  ))}
                </div>

                <span className="da-connector" aria-hidden="true" />

                <div className="da-label">
                  <span className="da-num">{stage.number}</span>
                  <div>
                    <h3>{stage.title}</h3>
                    <p className="da-short">{stage.short}</p>
                    <p className="da-desc">{stage.description}</p>
                    <p className="da-question">{stage.question}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="perspective-structure-note">
          This is a proposed explanatory structure only. The
          organization and content of actual perspective papers
          may vary according to their subject and author.
        </p>
      </div>
    </section>
  );
}
