"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import RidgeLines from "./RidgeLines";
import CollabPicker from "./CollabPicker";

/* Edit the closing statements here; they light up one by one. */
const STATEMENTS: ReactNode[] = [
  "Better evidence.",
  "Better policies.",
  <em key="future">A better future.</em>,
];

const INTRO =
  "Join the conversation and contribute to research and ideas shaping sustainable development.";

/* Timing (0–1 across the PLAY_SECONDS sequence) */
const PLAY_SECONDS = 3;
const INTRO_IN = [0.7, 0.9] as const;

function Statement({
  children,
  index,
  progress,
  full,
}: {
  children: ReactNode;
  index: number;
  progress: MotionValue<number>;
  full: boolean;
}) {
  const s = index * 0.25;
  const opacity = useTransform(progress, [s, s + 0.15], [0.25, 1]);
  return (
    <motion.span className="cn-statement" style={{ opacity: full ? 1 : opacity }}>
      {children}
    </motion.span>
  );
}

/**
 * Closing call to action. The three statements light up one by one when the
 * section comes into view (about 3 seconds, once); beside them visitors pick
 * how they would like to work with APRF (CollabPicker.tsx).
 * Reduced motion: shown complete at once.
 */
export default function CtaStory() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const progress = useMotionValue(0);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  useEffect(() => {
    if (!inView) return;
    const controls = animate(progress, 1, { duration: PLAY_SECONDS, ease: "linear" });
    return () => controls.stop();
  }, [inView, progress]);

  const introOpacity = useTransform(progress, [...INTRO_IN], [0, 1]);
  const introY = useTransform(introOpacity, [0, 1], [16, 0]);

  return (
    <section className="cs cn is-static" id="collaborate" ref={ref}>
      <div className="cs-sticky">
        <RidgeLines />

        <div className="container cn-grid">
          {/* Centred section heading (same pattern on every section) */}
          <header className="cn-text home-head">
            <span className="section-label">COLLABORATE WITH APRF</span>

            <h2 className="section-heading cn-statements">
              {STATEMENTS.map((s, i) => (
                <Statement key={i} index={i} progress={progress} full={reduce}>
                  {s}
                </Statement>
              ))}
            </h2>

            <motion.p
              className="cn-intro"
              style={reduce ? undefined : { opacity: introOpacity, y: introY }}
            >
              {INTRO}
            </motion.p>
          </header>

          <div className="cn-visual">
            <CollabPicker />
          </div>
        </div>
      </div>
    </section>
  );
}
