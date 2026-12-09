"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/components/motion/tokens";

/**
 * "From evidence to impact": a visual summary of what APRF does, so visitors
 * understand it from pictures instead of reading.
 *
 *   [Research] ──▶ [Policy] ──▶ [Impact]
 *
 * - On load, each line illustration draws itself, then the arrow to the next.
 * - Afterwards a small glowing dot keeps travelling along the arrows.
 * - Reduced motion: shown complete, without movement.
 *
 * Edit the words/captions in STAGES. Each icon is drawn in a 64 x 64 box;
 * to swap one, replace its paths in ICONS (use {draw("path", at)} for lines).
 */
const STAGES = [
  { key: "research", title: "Research", caption: "Data & field evidence" },
  { key: "policy", title: "Policy", caption: "Dialogue & recommendations" },
  { key: "impact", title: "Impact", caption: "A sustainable Nepal" },
] as const;

const STEP = 0.9; // seconds between one stage and the next

export default function HeroFlow() {
  const reduce = !!useReducedMotion();

  // A path that draws itself, starting at `at` seconds.
  const draw = (d: string, at: number) => (
    <motion.path
      d={d}
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.9, delay: at, ease: EASE }}
    />
  );

  const ICONS: Record<(typeof STAGES)[number]["key"], (at: number) => ReactNode> = {
    // Bar chart under a magnifying glass
    research: (at) => (
      <>
        {draw("M10 52 H46", at)}
        {draw("M16 52 V40 M25 52 V32 M34 52 V37", at + 0.1)}
        {draw("M40 15 a11 11 0 1 1 0 22 a11 11 0 1 1 0 -22", at + 0.25)}
        {draw("M48 34 L56 42", at + 0.45)}
      </>
    ),
    // Institution with columns (where policy is made)
    policy: (at) => (
      <>
        {draw("M9 25 L32 12 L55 25 Z", at)}
        {draw("M16 29 V45 M26 29 V45 M38 29 V45 M48 29 V45", at + 0.15)}
        {draw("M12 49 H52 M9 54 H55", at + 0.3)}
      </>
    ),
    // Seedling growing from the ground
    impact: (at) => (
      <>
        {draw("M16 54 H48", at)}
        {draw("M32 54 V28", at + 0.1)}
        {draw("M32 40 C 22 40 15 34 15 24 C 25 24 32 30 32 40 Z", at + 0.25)}
        {draw("M32 32 C 32 21 39 13 51 13 C 51 25 43 32 32 32 Z", at + 0.35)}
      </>
    ),
  };

  return (
    <figure className="hero-flow" aria-label="How APRF works: research informs policy, which leads to impact for a sustainable Nepal.">
      <figcaption className="hf-label">From evidence to impact</figcaption>

      <div className="hf-row">
        {STAGES.map((s, i) => {
          const at = 0.6 + i * STEP;
          return (
            <div className="hf-item" key={s.key}>
              <motion.div
                className="hf-stage"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: at - 0.2, ease: EASE }}
              >
                <div className="hf-icon">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    {ICONS[s.key](at)}
                  </svg>
                </div>
                <strong>{s.title}</strong>
                <span>{s.caption}</span>
              </motion.div>

              {i < STAGES.length - 1 && (
                <div className="hf-link" aria-hidden="true">
                  <motion.i
                    className="hf-link-line"
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: at + 0.55, ease: EASE }}
                  />
                  {!reduce && (
                    <i
                      className="hf-dot"
                      style={{ animationDelay: `${at + 1.2 + i * 0.6}s` }}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </figure>
  );
}
