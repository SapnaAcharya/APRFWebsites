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
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/*
 * "From evidence to action" as a staircase: each stage is one step up, and
 * the steps light up in turn as the section scrolls into view. All wording
 * is unchanged from the earlier tabbed version.
 * Styles: .rf-* in src/styles/pages/publications/graphics.css.
 */

/* One icon per step, in order (wording: text.steps) */
const STEP_ICONS = [AlertCircle, BookOpen, Search, Lightbulb, ClipboardCheck];

export default function RecommendationFramework({ text }: { text: PublicationsText["policyRecommendations"]["framework"] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { step } = useScrollStep(ref, text.steps.length);

  return (
    <section className="section policy-rec-framework">
      <div className="container">
        <div className="policy-rec-framework-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{withGreen(text.heading)}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <ol className="rf-stairs fam-policy" ref={ref}>
          {text.steps.map((item, index) => {
            const Icon = STEP_ICONS[index % STEP_ICONS.length];
            const number = String(index + 1).padStart(2, "0");
            const state =
              index < step ? " is-reached" : index === step ? " is-current" : "";

            return (
              <li
                key={index}
                className={`rf-step${state}`}
                style={{ "--i": index } as React.CSSProperties}
              >
                <div className="rf-text">
                  <div className="rf-badge">
                    <span className="rf-icon"><Icon size={20} /></span>
                    <span className="rf-num">{number}</span>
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
          <p>{text.note}</p>
        </div>
      </div>
    </section>
  );
}
