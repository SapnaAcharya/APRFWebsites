"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE, STAGGER } from "@/components/motion/tokens";

export type WorkIconName = "research" | "consulting" | "dialogue" | "policy" | "partner";
type IconName = WorkIconName;

/*
 * APRF's way of working, taken from the About text: "applied research,
 * high-level expert consulting, and collaborative policy dialogues to
 * formulate impactful policies." Edit the steps here.
 */
const STEPS: { title: string; icon: IconName }[] = [
  { title: "Applied research", icon: "research" },
  { title: "High-level expert consulting", icon: "consulting" },
  { title: "Collaborative policy dialogues", icon: "dialogue" },
  { title: "Impactful policies", icon: "policy" },
];

/** Line icons on a 48 x 48 grid. Also used by CollabPicker.tsx. */
export function WorkIcon({ name }: { name: IconName }) {
  switch (name) {
    /* Each icon acts out its step (CSS in home.css, "hw-a-*"):
       research = bars rise, consulting = speech dots, dialogue = bubbles
       answer each other, policy = the tick is drawn. */
    case "research":
      return (
        <>
          <path d="M8 40h26" />
          <rect x="11" y="24" width="5" height="16" className="hw-a-bar" />
          <rect x="19" y="17" width="5" height="23" className="hw-a-bar" />
          <rect x="27" y="28" width="5" height="12" className="hw-a-bar" />
          <circle cx="35" cy="13" r="6" />
          <path d="M39.5 17.5l4.5 4.5" />
        </>
      );
    case "consulting":
      return (
        <>
          <circle cx="15" cy="20" r="5" />
          <circle cx="33" cy="20" r="5" />
          <path d="M6 40c0-6 4-10 9-10s9 4 9 10M24 40c0-6 4-10 9-10s9 4 9 10" />
          <circle cx="20" cy="8" r="1.6" className="hw-a-dot" />
          <circle cx="24" cy="8" r="1.6" className="hw-a-dot" />
          <circle cx="28" cy="8" r="1.6" className="hw-a-dot" />
        </>
      );
    case "dialogue":
      return (
        <>
          <path d="M6 9h20v13H14l-6 5v-5H6z" className="hw-a-bubble" />
          <path d="M42 19H22v13h12l6 5v-5h2z" className="hw-a-bubble is-reply" />
        </>
      );
    case "policy":
      return (
        <>
          <path d="M13 6h22v34H13z" />
          <path d="M18 13h12M18 18h12M18 23h7" />
          <path d="M18 31l4 4 9-9" className="hw-a-tick" />
        </>
      );
    case "partner": // two linked rings
      return (
        <>
          <circle cx="18" cy="24" r="10" />
          <circle cx="30" cy="24" r="10" />
        </>
      );
  }
}

/**
 * "How APRF works": four steps joined by a line that draws left to right
 * when scrolled into view; each step appears as the line reaches it.
 * Phones: the steps stack and the line runs down the left side.
 */
export default function HowWeWork() {
  const reduce = useReducedMotion();
  const step = DURATION.draw / STEPS.length;

  return (
    <motion.div
      className="hw"
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <div className="hw-head">
        <span className="hw-label">How APRF works</span>
        <span className="hw-caption">An interdisciplinary approach</span>
      </div>

      <ol className="hw-steps">
        {/* Connecting line behind the icons */}
        <motion.li
          className="hw-line"
          aria-hidden="true"
          variants={{
            hidden: { scaleX: 0, scaleY: 0 },
            show: {
              scaleX: 1,
              scaleY: 1,
              transition: { duration: DURATION.draw, ease: EASE },
            },
          }}
        >
          {/* Keeps travelling from research to policy once drawn */}
          {!reduce && <i className="hw-pulse" />}
        </motion.li>

        {STEPS.map((s, i) => (
          <motion.li
            key={s.title}
            className={`hw-step${i === STEPS.length - 1 ? " is-goal" : ""}`}
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: DURATION.base,
                  delay: i * step + STAGGER,
                  ease: EASE,
                },
              },
            }}
          >
            <span className="hw-icon">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <WorkIcon name={s.icon} />
              </svg>
            </span>
            <span className="hw-num">0{i + 1}</span>
            <strong>{s.title}</strong>
          </motion.li>
        ))}
      </ol>
    </motion.div>
  );
}
