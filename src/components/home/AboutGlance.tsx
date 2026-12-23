"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE, STAGGER } from "@/components/motion/tokens";
import { renderAccent } from "@/lib/content/accent";
import type { HomeText } from "@/content/pages/home";
import type { HomeAboutGlanceSettings } from "@/lib/content/home-about-glance";

/*
 * The official "About APRF" text comes from the database (SiteContent key
 * "home.about.body") and is shown in full under "Read the full statement".
 * The graphic's words: Admin → Homepage → About APRF (defaults in src/content/pages/home.ts).
 */
const TONES = ["economic", "social", "environmental"] as const;

/* ---- Flow geometry (viewBox 0 0 560 300) ---- */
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
function Flow({ reduce, text, settings }: { reduce: boolean; text: HomeText["about"]; settings: HomeAboutGlanceSettings }) {
  const challenges = settings.configured ? settings.challenges : text.challenges;
  const empowers = settings.configured ? settings.empowers : text.empower;
  const row = (index: number, count: number) => count === 1 ? HUB.y : 56 + index * (188 / (count - 1));
  const still = reduce || settings.motion === "still";
  return (
    <svg
      className="af-svg"
      viewBox="0 0 560 300"
      role="img"
      aria-label={`${text.diagramDescription} Challenges: ${challenges.join(", ")}. Empowering: ${empowers.join(", ")}.`}
    >
      {/* Column headings */}
      <text x={LEFT_X} y="16" textAnchor="end" className="af-head">{text.challengesHeading}</text>
      <text x={RIGHT_X} y="16" className="af-head">{text.empowerHeading}</text>

      {/* Streams in, coloured by domain */}
      {settings.showConnections && challenges.map((label, i) => (
        <g key={`${label}-${i}`} className={`tone-${TONES[i % TONES.length]}`}>
          <motion.path d={inPath(row(i, challenges.length))} className="af-stream" variants={draw(T.in + i * STAGGER)} />
          {!still && settings.motion === "flow" && (
            <circle r="4" className="af-dot">
              <animateMotion dur="2.6s" begin={`${2.4 + i * 0.5}s`} repeatCount="indefinite" path={inPath(row(i, challenges.length))} />
            </circle>
          )}
        </g>
      ))}

      {/* Streams out to the people who act */}
      {settings.showConnections && empowers.map((_, i) => {
        const y = row(i, empowers.length);
        return (
        <g key={y}>
          <motion.path d={outPath(y)} className="af-stream is-out" variants={draw(T.out + i * STAGGER)} />
          {!still && settings.motion === "flow" && (
            <circle r="4" className="af-dot is-out">
              <animateMotion dur="2.6s" begin={`${3.2 + i * 0.5}s`} repeatCount="indefinite" path={outPath(y)} />
            </circle>
          )}
        </g>
      ); })}

      {/* Challenges (left) */}
      {challenges.map((label, i) => (
        <motion.g key={`${label}-${i}`} className={`tone-${TONES[i % TONES.length]}`} variants={fade(T.left + i * STAGGER)}>
          <circle cx={LEFT_X} cy={row(i, challenges.length)} r="12" className="af-node" />
          <text x={LEFT_X - 22} y={row(i, challenges.length) + 5} textAnchor="end" className="af-label">
            {label}
          </text>
        </motion.g>
      ))}

      {/* APRF hub */}
      {settings.showHub && <motion.g variants={fade(T.hub)}>
        <circle cx={HUB.x} cy={HUB.y} r={HUB.r + 12} className="af-hub-halo" />
        <circle cx={HUB.x} cy={HUB.y} r={HUB.r} className="af-hub" />
        <text x={HUB.x} y={HUB.y + 7} textAnchor="middle" className="af-hub-text">{text.hub}</text>
        <text x={HUB.x} y={HUB.y + HUB.r + 34} textAnchor="middle" className="af-hub-caption">
          {text.hubCaption}
        </text>
      </motion.g>}

      {/* People (right) */}
      {empowers.map((p, i) => (
        <motion.g key={i} variants={fade(T.right + i * STAGGER)}>
          <circle cx={RIGHT_X} cy={row(i, empowers.length)} r="17" className="af-node is-out" />
          {settings.showPeopleIcons && <PersonIcon x={RIGHT_X} y={row(i, empowers.length)} />}
          <text x={RIGHT_X + (settings.showPeopleIcons ? 26 : 0)} y={row(i, empowers.length) + 5} className="af-label">{p}</text>
        </motion.g>
      ))}

      <motion.text x={RIGHT_X} y="292" className="af-where" variants={fade(T.right + 0.4)}>
        {text.where}
      </motion.text>
    </svg>
  );
}

/**
 * "About APRF" as one picture (wide column) or as simple stacked lists
 * (narrow column; switched by a CSS container query). Full text on demand.
 */
export default function AboutGlance({ paragraphs, text, settings }: { paragraphs: string[]; text: HomeText["about"]; settings: HomeAboutGlanceSettings }) {
  const reduce = !!useReducedMotion();
  const challenges = settings.configured ? settings.challenges : text.challenges;
  const empowers = settings.configured ? settings.empowers : text.empower;
  const still = reduce || settings.motion === "still";

  return (
    <motion.div
      className="ag"
      data-ag-motion={settings.motion}
      data-ag-palette={settings.palette}
      id="about-glance"
      initial={still ? false : "hidden"}
      whileInView={still ? undefined : "show"}
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.p className="ag-lead" variants={fade(0)}>
        {renderAccent(text.lead, (s, k) => <strong key={k}>{s}</strong>)}
      </motion.p>

      {/* Wide: one flow diagram */}
      <div className="af">
        <Flow reduce={reduce} text={text} settings={settings} />
      </div>

      {/* Narrow: the same editable lists, stacked */}
      <div className="ag-stack">
        <span className="ag-fact-label">{text.challengesTitle}</span>
        <ul className="ag-chips">
          {challenges.map((label, i) => (
            <li key={`${label}-${i}`} className={`tone-${TONES[i % TONES.length]}`}>
              <i aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
        {settings.showConnections && <span className="ag-down" aria-hidden="true" />}
        {settings.showHub && <span className="ag-hub">
          {text.hub} <small>{text.hubCaption}</small>
        </span>}
        {settings.showConnections && <span className="ag-down" aria-hidden="true" />}
        <span className="ag-fact-label">{text.empowerTitle}</span>
        <ul className="ag-people">
          {empowers.map((p, i) => (
            <li key={i}>
              {settings.showPeopleIcons && <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </svg>}
              {p}
            </li>
          ))}
        </ul>
        <span className="ag-where">{text.where}</span>
      </div>

      {paragraphs.length > 0 && (
        <motion.details className="ag-more" variants={fade(T.right + 0.6)}>
          <summary>{text.readMore}</summary>
          {paragraphs.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </motion.details>
      )}
    </motion.div>
  );
}
