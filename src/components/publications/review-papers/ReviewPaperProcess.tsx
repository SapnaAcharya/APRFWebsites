"use client";

import { useRef } from "react";
import {
  Search,
  BookOpen,
  GitCompareArrows,
  Lightbulb,
  FileCheck,
  FileText,
} from "lucide-react";
import { useScrollStep } from "@/components/publications/graphics/useScrollStep";

/*
 * The review process as a funnel: many sources go in at the top, are
 * compared and narrowed, and one set of conclusions comes out. Each band
 * lights up as the section scrolls. Stage titles and descriptions are
 * unchanged from the earlier tabbed version.
 * Styles: .rp-* in src/styles/pages/publications/graphics.css.
 */

const stages = [
  {
    number: "01",
    title: "Define the Research Question",
    description:
      "Establish the topic, scope, and central question that the review aims to explore.",
    icon: Search,
  },
  {
    number: "02",
    title: "Explore Existing Literature",
    description:
      "Identify relevant publications, studies, reports, and other available sources.",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "Compare Research Findings",
    description:
      "Examine similarities, differences, and relationships across the selected sources.",
    icon: GitCompareArrows,
  },
  {
    number: "04",
    title: "Synthesize Key Insights",
    description:
      "Organize the findings into themes and develop an overall understanding.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Present Conclusions",
    description:
      "Communicate the overall insights, limitations, and possible areas for further research.",
    icon: FileCheck,
  },
];

/* Funnel band widths (percent of the funnel column), top edge of each band */
const widths = [100, 84, 68, 52, 38, 28];

export default function ReviewPaperProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScrollStep(ref, stages.length);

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

        <div className="rp-funnel fam-research" ref={ref}>
          {/* many sources going in */}
          <div className="rp-sources" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <FileText key={i} size={18} strokeWidth={1.5} style={{ "--r": `${(i % 3) * 7 - 7}deg` } as React.CSSProperties} />
            ))}
          </div>

          <ol className="rp-stages">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const state =
                index < step ? " is-reached" : index === step ? " is-current" : "";
              const top = widths[index];
              const bottom = widths[index + 1];
              const inset = (w: number) => `${(100 - w) / 2}%`;

              return (
                <li key={stage.number} className={`rp-stage${state}`}>
                  <div className="rp-band-wrap" aria-hidden="true">
                    <div
                      className="rp-band"
                      style={{
                        clipPath: `polygon(${inset(top)} 0, calc(100% - ${inset(top)}) 0, calc(100% - ${inset(bottom)}) 100%, ${inset(bottom)} 100%)`,
                      }}
                    >
                      <Icon size={20} />
                    </div>
                  </div>

                  <div className="rp-text">
                    <span className="rp-num">{stage.number}</span>
                    <div>
                      <h3>{stage.title}</h3>
                      <p>{stage.description}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* one review paper comes out */}
          <div className="rp-output">
            <span className="rp-output-stem" aria-hidden="true" />
            <span className="rp-output-doc" aria-hidden="true">
              <FileCheck size={24} strokeWidth={1.6} />
            </span>
            <span className="rp-output-label">Review paper</span>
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
