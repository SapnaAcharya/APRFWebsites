"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE, STAGGER } from "@/components/motion/tokens";

/*
 * The official "About APRF" text, kept word for word. It is shown in full
 * under "Read the full statement"; the graphic above it is built from its
 * own phrases.
 */
const ABOUT_TEXT = [
  "The Apex Policy Research Foundation (APRF) is an independent, research-driven think tank committed to resolving the most pressing economic, social, and environmental challenges facing the world. By bridging the critical gap between rigorous empirical analysis and real-world application, we empower decision-makers, community leaders, and institutions in Nepal and beyond with the evidence-based research and actionable insights to shape innovative policies.",
  "Our work is driven by a core commitment to evidence, innovation, and sustainability. APRF adopts an interdisciplinary approach that combines applied research, high-level expert consulting, and collaborative policy dialogues to formulate impactful policies.",
];

const CHALLENGES = [
  { label: "Economic", tone: "economic" },
  { label: "Social", tone: "social" },
  { label: "Environmental", tone: "environmental" },
] as const;

const EMPOWERS = ["Decision-makers", "Community leaders", "Institutions"];

/* ---- Flow geometry (viewBox 0 0 560 300) ---- */
const ROWS = [60, 150, 240]; // y of the three nodes on each side
const LEFT_X = 118;
const RIGHT_X = 408;
const HUB = { x: 263, y: 150, r: 46 };

const inPath = (y: number) =>
  `M${LEFT_X + 12} ${y} C ${LEFT_X + 70} ${y}, ${HUB.x - HUB.r - 50} ${HUB.y}, ${HUB.x - HUB.r} ${HUB.y}`;
const outPath = (y: number) =>
  `M${HUB.x + HUB.r} ${HUB.y} C ${HUB.x + HUB.r + 50} ${HUB.y}, ${RIGHT_X - 70} ${y}, ${RIGHT_X - 12} ${y}`;

/* Entrance order (seconds): challenges → streams in → APRF → streams out → people */
const T = { left: 0.1, in: 0.4, hub: 1.0, out: 1.3, right: 1.9 };

const fade = (delay: number) => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DURATION.fast, delay, ease: EASE } },
});

const draw = (delay: number) => ({
  hidden: { pathLength: 0 },
  show: { pathLength: 1, transition: { duration: 0.7, delay, ease: EASE } },
});

function PersonIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 12} ${y - 12})`} className="af-person">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </g>
  );
}

/**
 * Challenges (economic, social, environmental) flow into APRF, which turns
 * analysis into application, and out to the people who act on it.
 * Coloured dots keep flowing along the streams once drawn.
 */
function Flow({ reduce }: { reduce: boolean }) {
  return (
    <svg
      className="af-svg"
      viewBox="0 0 560 300"
      role="img"
      aria-label="Economic, social and environmental challenges flow into APRF, which turns rigorous analysis into real-world application for decision-makers, community leaders and institutions in Nepal and beyond."
    >
      {/* Column headings */}
      <text x={LEFT_X} y="16" textAnchor="end" className="af-head">CHALLENGES</text>
      <text x={RIGHT_X} y="16" className="af-head">WE EMPOWER</text>

      {/* Streams in, coloured by domain */}
      {CHALLENGES.map((c, i) => (
        <g key={c.label} className={`tone-${c.tone}`}>
          <motion.path d={inPath(ROWS[i])} className="af-stream" variants={draw(T.in + i * STAGGER)} />
          {!reduce && (
            <circle r="4" className="af-dot">
              <animateMotion dur="2.6s" begin={`${2.4 + i * 0.5}s`} repeatCount="indefinite" path={inPath(ROWS[i])} />
            </circle>
          )}
        </g>
      ))}

      {/* Streams out to the people who act */}
      {ROWS.map((y, i) => (
        <g key={y}>
          <motion.path d={outPath(y)} className="af-stream is-out" variants={draw(T.out + i * STAGGER)} />
          {!reduce && (
            <circle r="4" className="af-dot is-out">
              <animateMotion dur="2.6s" begin={`${3.2 + i * 0.5}s`} repeatCount="indefinite" path={outPath(y)} />
            </circle>
          )}
        </g>
      ))}

      {/* Challenges (left) */}
      {CHALLENGES.map((c, i) => (
        <motion.g key={c.label} className={`tone-${c.tone}`} variants={fade(T.left + i * STAGGER)}>
          <circle cx={LEFT_X} cy={ROWS[i]} r="12" className="af-node" />
          <text x={LEFT_X - 22} y={ROWS[i] + 5} textAnchor="end" className="af-label">
            {c.label}
          </text>
        </motion.g>
      ))}

      {/* APRF hub */}
      <motion.g variants={fade(T.hub)}>
        <circle cx={HUB.x} cy={HUB.y} r={HUB.r + 12} className="af-hub-halo" />
        <circle cx={HUB.x} cy={HUB.y} r={HUB.r} className="af-hub" />
        <text x={HUB.x} y={HUB.y + 7} textAnchor="middle" className="af-hub-text">APRF</text>
        <text x={HUB.x} y={HUB.y + HUB.r + 34} textAnchor="middle" className="af-hub-caption">
          analysis → application
        </text>
      </motion.g>

      {/* People (right) */}
      {EMPOWERS.map((p, i) => (
        <motion.g key={p} variants={fade(T.right + i * STAGGER)}>
          <circle cx={RIGHT_X} cy={ROWS[i]} r="17" className="af-node is-out" />
          <PersonIcon x={RIGHT_X} y={ROWS[i]} />
          <text x={RIGHT_X + 26} y={ROWS[i] + 5} className="af-label">{p}</text>
        </motion.g>
      ))}

      <motion.text x={RIGHT_X} y="292" className="af-where" variants={fade(T.right + 0.4)}>
        in Nepal and beyond
      </motion.text>
    </svg>
  );
}

/**
 * "About APRF" as one picture (wide column) or as simple stacked lists
 * (narrow column; switched by a CSS container query). Full text on demand.
 */
export default function AboutGlance() {
  const reduce = !!useReducedMotion();

  return (
    <motion.div
      className="ag"
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.p className="ag-lead" variants={fade(0)}>
        An <strong>independent, research-driven think tank</strong>.
      </motion.p>

      {/* Wide: one flow diagram */}
      <div className="af">
        <Flow reduce={reduce} />
      </div>

      {/* Narrow: the same three steps, stacked */}
      <div className="ag-stack">
        <span className="ag-fact-label">Challenges</span>
        <ul className="ag-chips">
          {CHALLENGES.map((c) => (
            <li key={c.label} className={`tone-${c.tone}`}>
              <i aria-hidden="true" />
              {c.label}
            </li>
          ))}
        </ul>
        <span className="ag-down" aria-hidden="true" />
        <span className="ag-hub">
          APRF <small>analysis → application</small>
        </span>
        <span className="ag-down" aria-hidden="true" />
        <span className="ag-fact-label">We empower</span>
        <ul className="ag-people">
          {EMPOWERS.map((p) => (
            <li key={p}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </svg>
              {p}
            </li>
          ))}
        </ul>
        <span className="ag-where">in Nepal and beyond</span>
      </div>

      <motion.details className="ag-more" variants={fade(T.right + 0.6)}>
        <summary>Read the full statement</summary>
        {ABOUT_TEXT.map((t) => (
          <p key={t.slice(0, 24)}>{t}</p>
        ))}
      </motion.details>
    </motion.div>
  );
}
