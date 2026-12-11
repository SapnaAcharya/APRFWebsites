"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROVINCE_SHAPES } from "./nepalShapes";
import { DURATION, EASE } from "@/components/motion/tokens";

/* -------------------------------------------------------------------------
 * Official statements (from APRF's official documents). Keep word for word.
 * ---------------------------------------------------------------------- */
const VISION =
  "To be the premier center for evidence-based policy innovation, driving sustainable impact both in Nepal and globally.";
const MISSION =
  "Fostering sustainable development in Nepal and beyond through evidence-based, innovative policy research.";

/* -------------------------------------------------------------------------
 * Icons (64 x 64 line drawings, same style as the hero flow)
 * ---------------------------------------------------------------------- */
type IconName = "evidence" | "innovation" | "research" | "growth" | "nepal" | "globe" | "summit";

function Icon({ name }: { name: IconName }) {
  switch (name) {
    case "evidence": // magnifier over a bar chart
      return (
        <>
          <path d="M10 52 H46 M16 52 V40 M25 52 V32 M34 52 V37" />
          <path d="M40 15 a11 11 0 1 1 0 22 a11 11 0 1 1 0 -22 M48 34 L56 42" />
        </>
      );
    case "innovation": // lightbulb
      return (
        <path d="M32 9 C 21 9 15 17 15 25 C 15 32 19 36 23 40 V45 H41 V40 C 45 36 49 32 49 25 C 49 17 43 9 32 9 Z M25 50 H39 M27 55 H37" />
      );
    case "research": // policy document
      return <path d="M18 8 H38 L48 18 V56 H18 Z M38 8 V18 H48 M24 28 H42 M24 36 H42 M24 44 H36" />;
    case "growth": // seedling
      return (
        <path d="M16 54 H48 M32 54 V28 M32 40 C 22 40 15 34 15 24 C 25 24 32 30 32 40 Z M32 32 C 32 21 39 13 51 13 C 51 25 43 32 32 32 Z" />
      );
    case "globe":
      return (
        <path d="M32 10 a22 22 0 1 1 0 44 a22 22 0 1 1 0 -44 M10 32 H54 M14 21 H50 M14 43 H50 M32 10 C 22 20 22 44 32 54 C 42 44 42 20 32 10" />
      );
    case "summit": // mountain with a flag
      return <path d="M8 54 L28 22 L36 34 L42 27 L56 54 Z M28 22 V7 L41 11 L28 15" />;
    case "nepal": // Nepal outline (from the real province shapes) + arrow outward
      return (
        <>
          <svg x="3" y="14" width="44" height="26" viewBox="0 0 1000 580">
            {Object.values(PROVINCE_SHAPES).map((s, i) => (
              <path key={i} d={s.d} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <path d="M40 48 H58 M52 42 L58 48 L52 54" />
        </>
      );
  }
}

function IconCircle({ name, small }: { name: IconName; small?: boolean }) {
  return (
    <span className={`vm-icon${small ? " is-small" : ""}`}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <Icon name={name} />
      </svg>
    </span>
  );
}

/* -------------------------------------------------------------------------
 * Phone / reduced-motion version: two "icon equations"
 * ---------------------------------------------------------------------- */
type Term = { icon: IconName; label: string } | "+" | "→";

const MISSION_EQUATION: Term[] = [
  { icon: "evidence", label: "Evidence-based" },
  "+",
  { icon: "innovation", label: "Innovative policy research" },
  "→",
  { icon: "growth", label: "Sustainable development" },
  { icon: "nepal", label: "Nepal & beyond" },
];

const VISION_EQUATION: Term[] = [
  { icon: "summit", label: "Premier center" },
  "+",
  { icon: "innovation", label: "Policy innovation" },
  "→",
  { icon: "growth", label: "Sustainable impact" },
  { icon: "globe", label: "Nepal & globally" },
];

function Equation({ terms }: { terms: Term[] }) {
  const reduce = useReducedMotion();
  return (
    <motion.ul
      className="vm-equation"
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ show: { transition: { staggerChildren: 0.12 } } }}
    >
      {terms.map((t, i) => (
        <motion.li
          key={i}
          className={typeof t === "string" ? "vm-op" : "vm-term"}
          aria-hidden={typeof t === "string" || undefined}
          variants={{
            hidden: { opacity: 0, y: 14 },
            show: { opacity: 1, y: 0, transition: { duration: DURATION.fast, ease: EASE } },
          }}
        >
          {typeof t === "string" ? (
            t
          ) : (
            <>
              <IconCircle name={t.icon} small />
              <span>{t.label}</span>
            </>
          )}
        </motion.li>
      ))}
    </motion.ul>
  );
}

/**
 * One statement as a picture: kicker, icon equation, the official wording
 * behind "Read the statement", and a link to the full page.
 */
function StatementBody({ which }: { which: "mission" | "vision" }) {
  const mission = which === "mission";
  return (
    <>
      <span className="vm-kicker">
        {mission ? "OUR MISSION · THE PATH" : "OUR VISION · THE DESTINATION"}
      </span>
      <Equation terms={mission ? MISSION_EQUATION : VISION_EQUATION} />
      <details className="vm-more">
        <summary>Read the statement</summary>
        <p className="vm-official">{mission ? MISSION : VISION}</p>
        <Link href={mission ? "/about/mission" : "/about/vision"} className="text-link">
          {mission ? "Read our mission" : "Read our vision"} <ArrowRight size={16} />
        </Link>
      </details>
    </>
  );
}

function StatementCards() {
  return (
    <div className="vm-cards">
      <article className="vm-card">
        <StatementBody which="mission" />
      </article>
      <article className="vm-card">
        <StatementBody which="vision" />
      </article>
    </div>
  );
}

/* -------------------------------------------------------------------------
 * Desktop version: "The climb" (pinned while you scroll)
 *   0.05 → 0.70  trail draws up the mountain, passing the mission milestones
 *   0.72         flag rises on the summit (premier center)
 *   0.78 → 1.00  rings spread from the summit; vision tags appear
 * ---------------------------------------------------------------------- */
const TRAIL =
  "M110 505 C 200 495 250 460 300 430 S 420 395 380 350 S 330 300 400 280 S 500 240 470 190 S 505 130 520 96";

const MILESTONES: { x: number; y: number; icon: IconName; label: string; at: number }[] = [
  { x: 300, y: 430, icon: "evidence", label: "Evidence-based", at: 0.2 },
  { x: 380, y: 350, icon: "innovation", label: "Innovative policy research", at: 0.33 },
  { x: 400, y: 280, icon: "growth", label: "Sustainable development", at: 0.46 },
  { x: 470, y: 190, icon: "nepal", label: "Nepal & beyond", at: 0.58 },
];

const VISION_TAGS: { icon: IconName; label: string; at: number }[] = [
  { icon: "summit", label: "Premier center", at: 0.74 },
  { icon: "innovation", label: "Evidence-based policy innovation", at: 0.8 },
  { icon: "growth", label: "Sustainable impact", at: 0.86 },
  { icon: "globe", label: "Nepal & globally", at: 0.92 },
];

const SUMMIT_AT = 0.72;

// Every point where something switches on; state only changes at these.
const THRESHOLDS = [
  ...MILESTONES.map((m) => m.at),
  SUMMIT_AT,
  ...VISION_TAGS.map((t) => t.at),
].sort((a, b) => a - b);

function Climb() {
  const ref = useRef<HTMLDivElement>(null);
  const [passed, setPassed] = useState(0); // how many thresholds are behind us
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = THRESHOLDS.filter((t) => v >= t).length;
    setPassed((prev) => (prev === n ? prev : n));
  });
  // Has the scroll reached point `at`?
  const reached = (at: number) => passed >= THRESHOLDS.filter((t) => t <= at).length;

  const trail = useTransform(scrollYProgress, [0.05, 0.7], [0, 1]);
  const flagY = useTransform(scrollYProgress, [SUMMIT_AT, SUMMIT_AT + 0.06], [14, 0]);
  // Kept inside the pinned box so no ring is cut off at its edges
  const ring1 = useTransform(scrollYProgress, [0.78, 0.98], [0, 110]);
  const ring2 = useTransform(scrollYProgress, [0.82, 1], [0, 170]);
  const ring3 = useTransform(scrollYProgress, [0.86, 1], [0, 230]);
  const ringOpacity = useTransform(scrollYProgress, [0.76, 0.8], [0, 1]);

  const missionActive = !reached(SUMMIT_AT);

  return (
    <div className="vm-climb" ref={ref}>
      <div className="vm-sticky">
        {/* Centred section heading (same pattern on every section) */}
        <header className="container home-head vm-head">
          <span className="section-label">VISION &amp; MISSION</span>
          <h2 className="section-heading">
            From mission <span className="green-text">to vision.</span>
          </h2>
        </header>

        <div className="container vm-grid">
          {/* Official statements; the active one is highlighted */}
          <div className="vm-text">
            <div className={`vm-statement${missionActive ? " is-active" : ""}`}>
              <StatementBody which="mission" />
            </div>

            <div className={`vm-statement${!missionActive ? " is-active" : ""}`}>
              <StatementBody which="vision" />
            </div>
          </div>

          {/* The mountain scene */}
          <div className="vm-scene" aria-hidden="true">
            <svg viewBox="0 0 800 540" className="vm-svg">
              <defs>
                <linearGradient id="vm-peak" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#dfece3" />
                  <stop offset="1" stopColor="#f5f9f6" />
                </linearGradient>
              </defs>

              {/* Vision rings spreading out from the summit */}
              <motion.g style={{ opacity: ringOpacity }} className="vm-rings">
                <motion.circle cx={520} cy={80} r={ring1} />
                <motion.circle cx={520} cy={80} r={ring2} />
                <motion.circle cx={520} cy={80} r={ring3} />
              </motion.g>

              {/* Background ridges */}
              <path className="vm-ridge" d="M0 540 L0 400 L120 330 L210 380 L330 300 L430 360 L560 280 L680 350 L800 300 L800 540 Z" />

              {/* Main peak + snow cap */}
              <path className="vm-peak" d="M20 540 L260 300 L330 340 L520 80 L700 300 L760 270 L800 330 L800 540 Z" fill="url(#vm-peak)" />
              <path className="vm-snow" d="M520 80 L478 138 L500 130 L512 146 L528 128 L546 144 L566 124 Z" />

              {/* Trail: faint full route + the part already climbed */}
              <path className="vm-trail-ghost" d={TRAIL} />
              <motion.path className="vm-trail" d={TRAIL} style={{ pathLength: trail }} />

              {/* Mission milestones */}
              {MILESTONES.map((m) => {
                const on = reached(m.at);
                return (
                  <g key={m.label} className={`vm-milestone${on ? " is-on" : ""}`}>
                    <circle cx={m.x} cy={m.y} r={22} className="vm-node" />
                    <svg x={m.x - 14} y={m.y - 14} width={28} height={28} viewBox="0 0 64 64" className="vm-node-icon">
                      <Icon name={m.icon} />
                    </svg>
                    <text x={m.x + 32} y={m.y + 5} className="vm-node-label">{m.label}</text>
                  </g>
                );
              })}

              {/* Summit flag (premier center) */}
              <g className={`vm-flag${reached(SUMMIT_AT) ? " is-on" : ""}`}>
                <motion.g style={{ y: flagY }}>
                  <path d="M520 80 V30" className="vm-flag-pole" />
                  <path d="M520 30 L556 40 L520 50 Z" className="vm-flag-cloth" />
                </motion.g>
              </g>
            </svg>

            {/* Vision tags appear around the summit */}
            <ul className="vm-tags">
              {VISION_TAGS.map((t) => (
                <li key={t.label} className={reached(t.at) ? "is-on" : undefined}>
                  <IconCircle name={t.icon} small />
                  {t.label}
                </li>
              ))}
            </ul>

            {/* Progress: path → destination */}
            <div className="vm-progress">
              <span className={missionActive ? "is-active" : undefined}>Mission</span>
              <i>
                <motion.b style={{ scaleX: scrollYProgress }} />
              </i>
              <span className={!missionActive ? "is-active" : undefined}>Vision</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Vision & Mission, shown as pictures:
 * - Desktop (≥1000px): "the climb" (Climb above).
 * - Phones, tablets, reduced motion: two icon equations (StatementCards).
 * Which one shows is decided by CSS (.vm-desktop / .vm-mobile in home.css),
 * so nothing jumps while the page loads.
 */
export default function VisionMission(): ReactNode {
  return (
    <section className="vm-section" id="vision-mission">
      <div className="vm-desktop">
        <Climb />
      </div>
      <div className="vm-mobile">
        <div className="container">
          <header className="home-head">
            <span className="section-label">VISION &amp; MISSION</span>
            <h2 className="section-heading vm-mobile-title">
              From mission <span className="green-text">to vision.</span>
            </h2>
          </header>
          <StatementCards />
        </div>
      </div>
    </section>
  );
}
