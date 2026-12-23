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
import type { PublicationsText } from "@/content/pages/publications";

/*
 * The review process as a funnel: many sources go in at the top, are
 * compared and narrowed, and one set of conclusions comes out. Each band
 * lights up as the section scrolls. Stage titles and descriptions are
 * unchanged from the earlier tabbed version.
 * Styles: .rp-* in src/styles/pages/publications/graphics.css.
 */

/* One icon per stage, in order (wording: text.stages) */
const STAGE_ICONS = [Search, BookOpen, GitCompareArrows, Lightbulb, FileCheck];

/* Funnel band widths (percent of the funnel column), top edge of each band */
const widths = [100, 84, 68, 52, 38, 28];

export default function ReviewPaperProcess({ text }: { text: PublicationsText["reviewPapers"]["process"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useScrollStep(ref, text.stages.length);

  return (
    <section className="review-process section">
      <div className="container">
        <div className="review-process-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{text.heading}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <div className="rp-funnel fam-research" ref={ref}>
          {/* many sources going in */}
          <div className="rp-sources" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <FileText key={i} size={18} strokeWidth={1.5} style={{ "--r": `${(i % 3) * 7 - 7}deg` } as React.CSSProperties} />
            ))}
          </div>

          <ol className="rp-stages">
            {text.stages.map((stage, index) => {
              const Icon = STAGE_ICONS[index % STAGE_ICONS.length];
              const number = String(index + 1).padStart(2, "0");
              const state =
                index < step ? " is-reached" : index === step ? " is-current" : "";
              const top = widths[Math.min(index, widths.length - 2)];
              const bottom = widths[Math.min(index + 1, widths.length - 1)];
              const inset = (w: number) => `${(100 - w) / 2}%`;

              return (
                <li key={index} className={`rp-stage${state}`}>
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
                    <span className="rp-num">{number}</span>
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
            <span className="rp-output-label">{text.outputLabel}</span>
          </div>
        </div>

        <p className="review-editorial-note">{text.note}</p>
      </div>
    </section>
  );
}
