"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

/*
 * "Our people" as one connected story of how APRF is guided:
 *   Advisory Board  —guides→  Team of Experts  —delivers→  APRF's work
 *
 * As the page scrolls, a glowing pulse travels along the connectors; each
 * card wakes up when the pulse reaches it and its small scene starts to
 * play (the board raises its areas of expertise, the experts work at their
 * three desks, APRF's outputs go out). Before that, a card waits in grey.
 *
 * Real names and portraits are not available yet, so nothing here shows a
 * person's name, face or a head count: the scenes show roles only. The
 * research domains (economic, social, environmental) come from APRF's
 * official introduction; the board's areas of expertise are not confirmed
 * yet, so none are named.
 * Styles: .pg-* in src/app/about/about-story.css.
 */

const DOMAINS = [
  { id: "economic", label: "Economic" },
  { id: "social", label: "Social" },
  { id: "environmental", label: "Environmental" },
];

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

/** A person seen from the front: head and shoulders, feet at (x, y). */
function Person({ x, y, s = 1, className = "" }: { x: number; y: number; s?: number; className?: string }) {
  return (
    <g className={`pg-person ${className}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-17" r="7" />
      <path d="M-11 4 Q-11 -8 0 -8 Q11 -8 11 4 Z" />
    </g>
  );
}

/* tiny icons for the board's discussion (drawn around 0,0): ideas and
   advice in general; the board's areas of expertise are not confirmed yet */
const ICONS = {
  idea: <path d="M0 -7 A5 5 0 0 1 3 2 V4 H-3 V2 A5 5 0 0 1 0 -7 Z M-2 6.5 H2" />,
  dots: <path d="M-5 0 H-4.9 M0 0 H0.1 M5 0 H5.1" />,
  check: <path d="M-5 0 L-1.5 3.5 L5 -3.5" />,
  compass: <path d="M0 -6 L2.5 0 L0 6 L-2.5 0 Z" />,
};

/** Advisory Board: four members at a round table, sharing ideas and advice. */
function BoardScene() {
  const seats = [
    { x: 76, y: 66, bx: 76, by: 22, icon: ICONS.idea },
    { x: 164, y: 66, bx: 164, by: 22, icon: ICONS.dots },
    { x: 54, y: 122, bx: 24, by: 74, icon: ICONS.check },
    { x: 186, y: 122, bx: 216, by: 74, icon: ICONS.compass },
  ];
  const bubble = (s: (typeof seats)[number], i: number) => (
    <g key={`b${i}`} className="pg-bubble" style={v({ "--i": i })}>
      <rect x={s.bx - 15} y={s.by - 12} width="30" height="24" rx="8" />
      <path d={`M${s.bx - 3} ${s.by + 12} L${s.bx} ${s.by + 17} L${s.bx + 3} ${s.by + 12} Z`} />
      <g transform={`translate(${s.bx} ${s.by})`} className="pg-bubble-icon">{s.icon}</g>
    </g>
  );
  return (
    <svg viewBox="0 0 240 150" className="pg-art" aria-hidden="true">
      {seats.slice(0, 2).map((s, i) => <Person key={i} x={s.x} y={s.y} className={i ? "is-brand" : ""} />)}
      <ellipse cx="120" cy="100" rx="72" ry="26" className="pg-table-side" />
      <ellipse cx="120" cy="92" rx="72" ry="26" className="pg-table" />
      {/* papers on the table, and the guidance itself: a compass */}
      <rect x="82" y="84" width="18" height="12" rx="2" className="pg-paper" transform="rotate(-12 91 90)" />
      <rect x="140" y="84" width="18" height="12" rx="2" className="pg-paper" transform="rotate(10 149 90)" />
      <g className="pg-compass">
        <circle cx="120" cy="92" r="13" />
        <path d="M120 82 L124 92 L120 102 L116 92 Z" />
      </g>
      {seats.slice(2).map((s, i) => <Person key={i + 2} x={s.x} y={s.y} s={1.1} className={i ? "" : "is-brand"} />)}
      {seats.map(bubble)}
    </svg>
  );
}

/** Team of Experts: three desks, one per research domain, each with its work in progress. */
function TeamScene() {
  return (
    <svg viewBox="0 0 240 150" className="pg-art" aria-hidden="true">
      {/* interdisciplinary: the desks are linked */}
      <path d="M42 112 Q120 136 198 112" className="pg-links" />
      <path d="M42 112 Q81 92 120 96 Q159 92 198 112" className="pg-links" />

      {/* economic: a chart that grows */}
      <g className="pg-desk is-economic">
        <Person x={42} y={92} s={0.85} />
        <rect x="14" y="92" width="56" height="8" rx="3" className="pg-desk-top" />
        <rect x="20" y="100" width="4" height="16" className="pg-desk-leg" />
        <rect x="60" y="100" width="4" height="16" className="pg-desk-leg" />
        <g className="pg-chart">
          <rect x="18" y="36" width="48" height="34" rx="4" className="pg-board" />
          <rect x="25" y="54" width="7" height="12" className="pg-bar" style={v({ "--i": 0 })} />
          <rect x="36" y="48" width="7" height="18" className="pg-bar" style={v({ "--i": 1 })} />
          <rect x="47" y="42" width="7" height="24" className="pg-bar" style={v({ "--i": 2 })} />
        </g>
      </g>

      {/* social: people coming together */}
      <g className="pg-desk is-social">
        <Person x={120} y={78} s={0.85} />
        <rect x="92" y="78" width="56" height="8" rx="3" className="pg-desk-top" />
        <rect x="98" y="86" width="4" height="16" className="pg-desk-leg" />
        <rect x="138" y="86" width="4" height="16" className="pg-desk-leg" />
        <g className="pg-gather">
          <circle cx="120" cy="30" r="15" className="pg-board" />
          <circle cx="108" cy="31" r="4" className="pg-dot" style={v({ "--dx": -6 })} />
          <circle cx="120" cy="26" r="4" className="pg-dot" />
          <circle cx="132" cy="31" r="4" className="pg-dot" style={v({ "--dx": 6 })} />
        </g>
      </g>

      {/* environmental: a leaf that grows */}
      <g className="pg-desk is-environmental">
        <Person x={198} y={92} s={0.85} />
        <rect x="170" y="92" width="56" height="8" rx="3" className="pg-desk-top" />
        <rect x="176" y="100" width="4" height="16" className="pg-desk-leg" />
        <rect x="216" y="100" width="4" height="16" className="pg-desk-leg" />
        <g className="pg-sprout">
          <path d="M190 70 H206 L203 62 H193 Z" className="pg-pot" />
          <path d="M198 62 V46" className="pg-stem" />
          <path d="M198 50 Q186 46 186 36 Q198 38 198 50 Z" className="pg-leaf" />
          <path d="M198 46 Q210 42 210 32 Q198 34 198 46 Z" className="pg-leaf is-2" />
        </g>
      </g>
    </svg>
  );
}

/** APRF's work: research, publications and dialogue going out from APRF. */
function WorkScene() {
  const outputs = [
    { x: 40, y: 36, label: "Research", d: "M-10 -13 H6 L10 -9 V13 H-10 Z M-6 -6 H6 M-6 -1 H6 M-6 4 H2" },
    { x: 200, y: 36, label: "Publications", d: "M-11 -10 Q-5 -13 0 -10 Q5 -13 11 -10 V12 Q5 9 0 12 Q-5 9 -11 12 Z M0 -10 V12" },
    { x: 120, y: 132, label: "Dialogue", d: "M-12 -9 H8 V5 H-4 L-9 10 V5 H-12 Z M2 -3 H12 V9 H9 V13 L5 9 H2 Z" },
  ];
  return (
    <svg viewBox="0 0 240 172" className="pg-art" aria-hidden="true">
      <circle cx="120" cy="72" r="46" className="pg-orbit" />
      {outputs.map((o, i) => (
        <g key={o.label} className="pg-out" style={v({ "--i": i, "--dx": 120 - o.x, "--dy": 72 - o.y })}>
          <path d={`M120 72 L${o.x} ${o.y}`} className="pg-out-path" />
          <g transform={`translate(${o.x} ${o.y})`}>
            <g className="pg-out-item">
              <circle r="19" className="pg-out-bg" />
              <path d={o.d} className="pg-out-icon" />
            </g>
          </g>
          <text x={o.x} y={o.y + 32} textAnchor="middle" className="pg-out-label">{o.label}</text>
        </g>
      ))}
      <circle cx="120" cy="72" r="26" className="pg-core" />
      <text x="120" y="72" dy="0.35em" textAnchor="middle" className="pg-core-text">APRF</text>
    </svg>
  );
}

function Arrow({ word, arrowRef }: { word: string; arrowRef: React.RefObject<HTMLSpanElement | null> }) {
  return (
    <span className="pg-arrow" aria-hidden="true" ref={arrowRef}>
      <span className="pg-arrow-row">
        <span className="pg-arrow-line" />
        <span className="pg-arrow-fill" />
        <span className="pg-arrow-dot" />
        <ArrowRight size={18} className="pg-arrow-head" />
      </span>
      <span className="pg-arrow-text">{word}</span>
    </span>
  );
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function AboutPeople() {
  const reduce = !!useReducedMotion();
  const flowRef = useRef<HTMLDivElement>(null);
  const arrow1 = useRef<HTMLSpanElement>(null);
  const arrow2 = useRef<HTMLSpanElement>(null);

  /* the pulse: 0..1 while the flow passes through the screen */
  const { scrollYProgress } = useScroll({ target: flowRef, offset: ["start 0.85", "end 0.6"] });
  const [step, setStep] = useState(0);
  const apply = (p: number) => {
    arrow1.current?.style.setProperty("--f", clamp((p - 0.12) / 0.3).toFixed(3));
    arrow2.current?.style.setProperty("--f", clamp((p - 0.52) / 0.3).toFixed(3));
    const n = p < 0.02 ? 0 : p < 0.42 ? 1 : p < 0.82 ? 2 : 3;
    setStep((s) => (s === n ? s : n));
  };
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!reduce) apply(p);
  });
  useEffect(() => {
    const id = requestAnimationFrame(() => apply(reduce ? 1 : scrollYProgress.get()));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);
  const on = (n: number) => (step >= n ? " is-on" : "");

  return (
    <section className="ui-section pg" id="people">
      <div className="ui-container">
        <SectionHeading
          label="Our people"
          title="The people behind"
          accent="APRF's work."
          intro="Strategic guidance from our Advisory Board and interdisciplinary expertise from our Team of Experts shape everything APRF delivers."
          align="center"
        />

        <div className="pg-flow" ref={flowRef}>
          <Link href="/about/advisory-board" id="advisory-board" className={`pg-node is-board${on(1)}`}>
            <span className="pg-visual"><BoardScene /></span>
            <span className="pg-kicker">Governance</span>
            <span className="pg-title">Advisory Board</span>
            <span className="pg-text">Strategic guidance to strengthen APRF&apos;s mission and impact.</span>
            <span className="pg-cta">View the Advisory Board <ArrowUpRight size={16} aria-hidden="true" /></span>
          </Link>

          <Arrow word="guides" arrowRef={arrow1} />

          <Link href="/about/team" id="team" className={`pg-node is-team${on(2)}`}>
            <span className="pg-visual"><TeamScene /></span>
            <span className="pg-kicker">Research team</span>
            <span className="pg-title">Team of Experts</span>
            <span className="pg-text">Interdisciplinary expertise to support informed policy development.</span>
            <span className="pg-tags">
              {DOMAINS.map((d, i) => (
                <span key={d.id} className={`pg-tag is-${d.id}`} style={v({ "--i": i })}>{d.label}</span>
              ))}
            </span>
            <span className="pg-cta">Meet the Team of Experts <ArrowUpRight size={16} aria-hidden="true" /></span>
          </Link>

          <Arrow word="delivers" arrowRef={arrow2} />

          <div className={`pg-node is-work${on(3)}`}>
            <span className="pg-visual"><WorkScene /></span>
            <span className="pg-kicker">The result</span>
            <span className="pg-title">APRF&apos;s work</span>
            <span className="pg-text">Evidence-based research and policy solutions in Nepal and beyond.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
