"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE, STAGGER } from "@/components/motion/tokens";
import type { HomeHowWeWorkVisualSettings } from "@/lib/content/home-how-we-work";

export type WorkIconName = "research" | "consulting" | "dialogue" | "policy" | "partner";
type IconName = WorkIconName;

/*
 * APRF's way of working, taken from the About text: "applied research,
 * high-level expert consulting, and collaborative policy dialogues to
 * formulate impactful policies." The steps come from the database
 * (HomeStep table); each step's key picks its icon below.
 */
const ICON_NAMES: readonly IconName[] = ["research", "consulting", "dialogue", "policy", "partner"];

const iconFor = (key: string): IconName =>
  (ICON_NAMES as readonly string[]).includes(key) ? (key as IconName) : "research";

export type HowWeWorkStep = { key: string; title: string; image?: { src: string; alt: string } };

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
export default function HowWeWork({
  heading,
  caption,
  steps,
  image,
  visuals,
}: {
  heading: string;
  caption: string;
  steps: HowWeWorkStep[];
  /** Optional faded background photo (Admin → Homepage → How APRF works). */
  image?: string;
  visuals: HomeHowWeWorkVisualSettings;
}) {
  const reduce = !!useReducedMotion();
  const still = reduce || visuals.motion === "still";
  const STEPS = steps.map((s) => ({ title: s.title, icon: iconFor(s.key), image: s.image }));
  const step = DURATION.draw / Math.max(STEPS.length, 1);
  const listStyle = {
    "--hw-step-count": Math.max(STEPS.length, 1),
    "--hw-line-right": `calc((100% - ${Math.max(STEPS.length - 1, 0) * 24}px) / ${Math.max(STEPS.length, 1)} - 32px)`,
  } as React.CSSProperties;

  if (STEPS.length === 0) return null;

  return (
    <motion.div
      className={image && visuals.background !== "none" ? "hw has-bg" : "hw"}
      id="how-we-work"
      data-hw-palette={visuals.palette}
      data-hw-background={visuals.background}
      data-hw-motion={visuals.motion}
      style={image ? ({ "--hw-bg": `url(${JSON.stringify(image)})` } as React.CSSProperties) : undefined}
      initial={still ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <div className="hw-head">
        <span className="hw-label">{heading}</span>
        <span className="hw-caption">{caption}</span>
      </div>

      <ol className="hw-steps" style={listStyle}>
        {/* Connecting line behind the icons */}
        {visuals.showConnector && <motion.li
          className="hw-line"
          aria-hidden="true"
          variants={{
            hidden: visuals.motion === "draw" ? { scaleX: 0, scaleY: 0 } : { opacity: 0 },
            show: {
              opacity: 1,
              scaleX: 1,
              scaleY: 1,
              transition: { duration: still ? 0 : visuals.motion === "draw" ? DURATION.draw : DURATION.base, ease: EASE },
            },
          }}
        >
          {/* Keeps travelling from research to policy once drawn */}
          {!still && visuals.showPulse && <i className="hw-pulse" />}
        </motion.li>}

        {STEPS.map((s, i) => (
          <motion.li
            key={s.title}
            className={`hw-step${visuals.highlightFinalStep && i === STEPS.length - 1 ? " is-goal" : ""}`}
            variants={{
              hidden: visuals.motion === "draw" ? { opacity: 0, y: 14 } : { opacity: 0 },
              show: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: still ? 0 : DURATION.base,
                  delay: still ? 0 : i * step + STAGGER,
                  ease: EASE,
                },
              },
            }}
          >
            {visuals.showIcons && <span className="hw-icon">
              {s.image ? (
                <Image className="hw-photo" src={s.image.src} alt={s.image.alt} width={128} height={128} sizes="64px" />
              ) : (
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <WorkIcon name={s.icon} />
                </svg>
              )}
            </span>}
            {visuals.showNumbers && <span className="hw-num">{String(i + 1).padStart(2, "0")}</span>}
            <strong>{s.title}</strong>
          </motion.li>
        ))}
      </ol>
    </motion.div>
  );
}
