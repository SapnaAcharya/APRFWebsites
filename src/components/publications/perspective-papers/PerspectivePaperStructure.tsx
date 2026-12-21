"use client";

import { useRef } from "react";
import { FileText, Globe2, Search, Brain, Lightbulb } from "lucide-react";
import { useScrollStep } from "@/components/publications/graphics/useScrollStep";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/*
 * "Inside a Perspective Paper" as a drawn document: each of the five parts
 * is a section of the page, labelled alongside, filling in as the section
 * scrolls. Hovering a label highlights its part of the page. All wording is
 * unchanged from the earlier tabbed version.
 * Styles: .da-* in src/styles/pages/publications/graphics.css.
 */

/* Per stage, in order: icon and how many lines its part of the page has (wording: text.stages) */
const STAGE_ART = [
  { icon: Globe2, lines: 2 },
  { icon: Search, lines: 4 },
  { icon: Brain, lines: 4 },
  { icon: Lightbulb, lines: 3 },
  { icon: FileText, lines: 2 },
];

export default function PerspectivePaperStructure({ text }: { text: PublicationsText["perspectivePapers"]["structure"] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { step } = useScrollStep(ref, text.stages.length);

  return (
    <section className="section perspective-structure">
      <div className="container">
        <div className="perspective-structure-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{withGreen(text.heading)}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <ol className="da-anatomy fam-perspectives" ref={ref}>
          {text.stages.map((stage, index) => {
            const art = STAGE_ART[index % STAGE_ART.length];
            const Icon = art.icon;
            const number = String(index + 1).padStart(2, "0");
            const state =
              index < step ? " is-reached" : index === step ? " is-current" : "";

            return (
              <li key={index} className={`da-row${state}`}>
                {/* this part of the drawn page */}
                <div className="da-block" aria-hidden="true">
                  <span className="da-block-head">
                    <Icon size={15} />
                    <i />
                  </span>
                  {Array.from({ length: art.lines }, (_, i) => (
                    <i key={i} className="da-line" />
                  ))}
                </div>

                <span className="da-connector" aria-hidden="true" />

                <div className="da-label">
                  <span className="da-num">{number}</span>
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

        <p className="perspective-structure-note">{text.note}</p>
      </div>
    </section>
  );
}
