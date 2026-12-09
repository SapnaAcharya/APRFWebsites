"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type TargetAndTransition,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { WorkIcon, type WorkIconName } from "./HowWeWork";

/*
 * "How would you like to work with APRF?"
 * The visitor picks a way to collaborate and a small story plays: a "you"
 * dot travels along the path into APRF, APRF pulses as it works, then the
 * dot carries on to the outcome, whose tick draws itself and whose word
 * appears letter by letter. The description and button change to match.
 *
 * Until the visitor picks one, the options take turns automatically; a thin
 * bar fills under the active option to show the countdown. The card rises
 * into view with a slight 3D tilt. Reduced motion: no movement at all.
 *
 * The ways follow APRF's own wording in the About text ("applied research,
 * high-level expert consulting, and collaborative policy dialogues").
 * Edit them here. Styles: .cp-* in src/app/home.css.
 */
const WAYS: {
  key: string;
  icon: WorkIconName;
  label: string;
  text: string;
  outcome: string;
  cta: string;
}[] = [
  {
    key: "research",
    icon: "research",
    label: "Commission research",
    text: "Work with APRF on applied research that brings evidence to your policy question.",
    outcome: "Evidence",
    cta: "Discuss a research project",
  },
  {
    key: "consulting",
    icon: "consulting",
    label: "Policy consulting",
    text: "Draw on APRF's high-level expert consulting for a policy challenge you face.",
    outcome: "Expert advice",
    cta: "Request consulting",
  },
  {
    key: "dialogue",
    icon: "dialogue",
    label: "Join a dialogue",
    text: "Take part in APRF's collaborative policy dialogues and share your perspective.",
    outcome: "Shared ideas",
    cta: "Join the conversation",
  },
  {
    key: "partner",
    icon: "partner",
    label: "Partner with us",
    text: "Build a lasting partnership towards impactful, sustainable policy.",
    outcome: "Lasting impact",
    cta: "Become a partner",
  },
];

const AUTO_MS = 4500; // time each option stays selected while auto-cycling

/* Diagram geometry (viewBox 0 0 520 170) */
const Y = 78;
const YOU_X = 70;
const HUB_X = 260;
const OUT_X = 450;
const NODE_R = 30;
const HUB_R = 42;

/* Story timing, in seconds after a choice is made */
const T = {
  start: 0.3,  // short pause before it begins
  toHub: 0.6,  // "you" travels to APRF
  work: 0.35,  // APRF pulses
  toOut: 0.55, // carries on to the outcome
};
const AT_HUB = T.start + T.toHub;
const LEAVE_HUB = AT_HUB + T.work;
const AT_OUT = LEAVE_HUB + T.toOut;

/**
 * One run of the story for the chosen way. Remounted (key) on every choice,
 * so it replays from the start. `still` = reduced motion: final state only.
 */
function Flow({ outcome, still }: { outcome: string; still: boolean }) {
  const total = AT_OUT - T.start;
  const t = (s: number) => (s - T.start) / total; // seconds → 0–1 keyframe time
  const from = (v: TargetAndTransition) => (still ? false : v);

  return (
    <>
      {/* You → APRF, then APRF → outcome */}
      <motion.path
        d={`M${YOU_X + NODE_R} ${Y} H${HUB_X - HUB_R}`}
        className="cp-line"
        initial={from({ pathLength: 0 })}
        animate={{ pathLength: 1 }}
        transition={{ duration: T.toHub, delay: T.start, ease: EASE }}
      />
      <motion.path
        d={`M${HUB_X + HUB_R} ${Y} H${OUT_X - NODE_R}`}
        className="cp-line"
        initial={from({ pathLength: 0 })}
        animate={{ pathLength: 1 }}
        transition={{ duration: T.toOut, delay: LEAVE_HUB, ease: EASE }}
      />

      {/* The travelling "you" dot (hidden behind APRF while it works) */}
      {!still && (
        <motion.circle
          cy={Y}
          r="7"
          className="cp-traveller"
          initial={{ cx: YOU_X + NODE_R, opacity: 0 }}
          animate={{
            cx: [YOU_X + NODE_R, HUB_X - HUB_R, HUB_X, HUB_X + HUB_R, OUT_X - NODE_R],
            opacity: [1, 1, 1, 1, 0],
          }}
          transition={{
            duration: total,
            delay: T.start,
            times: [0, t(AT_HUB), t(AT_HUB + T.work / 2), t(LEAVE_HUB), 1],
            ease: "easeInOut",
          }}
        />
      )}

      {/* APRF "working": a ring ripples out from the hub */}
      {!still && (
        <motion.circle
          cx={HUB_X}
          cy={Y}
          className="cp-ripple"
          initial={{ r: HUB_R, opacity: 0 }}
          animate={{ r: [HUB_R, HUB_R + 30], opacity: [0.9, 0] }}
          transition={{ duration: 0.8, delay: AT_HUB - 0.05, ease: "easeOut" }}
        />
      )}

      {/* Outcome: lights up, tick draws, word appears letter by letter */}
      <motion.circle
        cx={OUT_X}
        cy={Y}
        r={NODE_R}
        className="cp-out"
        initial={from({ fillOpacity: 0.15, strokeOpacity: 0.35 })}
        animate={{ fillOpacity: 1, strokeOpacity: 1 }}
        transition={{ duration: 0.4, delay: AT_OUT - 0.05 }}
      />
      <motion.path
        d={`M${OUT_X - 10} ${Y} l7 7 l13 -14`}
        className="cp-out-tick"
        // opacity too: an undrawn line still shows its round end as a dot
        initial={from({ pathLength: 0, opacity: 0 })}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: AT_OUT, ease: EASE }}
      />
      <text x={OUT_X} y={Y + NODE_R + 26} textAnchor="middle" className="cp-out-text">
        {Array.from(outcome).map((ch, i) => (
          <motion.tspan
            key={i}
            initial={from({ opacity: 0 })}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: AT_OUT + 0.1 + i * 0.035 }}
          >
            {ch}
          </motion.tspan>
        ))}
      </text>
    </>
  );
}

export default function CollabPicker() {
  const ref = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = !!useReducedMotion();
  const inView = useInView(ref, { amount: 0.5 });
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  // Take turns until the visitor chooses one themselves.
  const auto = !reduce && !touched && inView;
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % WAYS.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [auto, active]);

  const choose = (i: number) => {
    setActive(i);
    setTouched(true);
  };

  // Arrow keys move between options (standard tab behaviour).
  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + WAYS.length) % WAYS.length;
    choose(next);
    tabs.current[next]?.focus();
  };

  const way = WAYS[active];

  return (
    // The card rises into view with a slight 3D tilt
    <motion.div
      className="cp"
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 40, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: EASE }}
      style={{ transformPerspective: 1000 }}
    >
      <p className="cp-ask" id="cp-ask">How would you like to work with APRF?</p>

      <div className="cp-tabs" role="tablist" aria-labelledby="cp-ask">
        {WAYS.map((w, i) => (
          <motion.button
            key={w.key}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`cp-tab-${w.key}`}
            aria-selected={i === active}
            aria-controls="cp-panel"
            tabIndex={i === active ? 0 : -1}
            className={`cp-tab${i === active ? " is-active" : ""}`}
            onClick={() => choose(i)}
            onKeyDown={(e) => onKey(e, i)}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 + i * 0.08, ease: EASE }}
          >
            <span className="cp-tab-icon">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <WorkIcon name={w.icon} />
              </svg>
            </span>
            {w.label}
            {/* Countdown to the next option while they take turns */}
            {auto && i === active && (
              <span
                key={`timer-${active}`}
                className="cp-timer"
                style={{ animationDuration: `${AUTO_MS}ms` }}
                aria-hidden="true"
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* You → APRF → outcome */}
      <svg className="cp-flow" viewBox="0 0 520 170" aria-hidden="true">
        <path d={`M${YOU_X + NODE_R} ${Y} H${OUT_X - NODE_R}`} className="cp-track" />

        {/* You */}
        <circle cx={YOU_X} cy={Y} r={NODE_R + 8} className="cp-halo" />
        <circle cx={YOU_X} cy={Y} r={NODE_R} className="cp-you" />
        <text x={YOU_X} y={Y + 6} textAnchor="middle" className="cp-you-text">You</text>

        {/* The story, replayed for each choice once the card has been seen */}
        {(seen || reduce) ? (
          <Flow key={way.key} outcome={way.outcome} still={reduce} />
        ) : (
          <circle cx={OUT_X} cy={Y} r={NODE_R} className="cp-out" fillOpacity={0.15} strokeOpacity={0.35} />
        )}

        {/* The chosen way, shown on the path */}
        <AnimatePresence mode="wait">
          <motion.g
            key={`chip-${way.key}`}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <circle cx={(YOU_X + HUB_X) / 2} cy={Y - 44} r="18" className="cp-chip" />
            <svg x={(YOU_X + HUB_X) / 2 - 12} y={Y - 56} width="24" height="24" viewBox="0 0 48 48" className="cp-chip-icon">
              <WorkIcon name={way.icon} />
            </svg>
          </motion.g>
        </AnimatePresence>

        {/* APRF (drawn last so the travelling dot passes behind it) */}
        <circle cx={HUB_X} cy={Y} r={HUB_R + 12} className="cp-hub-halo" />
        <circle cx={HUB_X} cy={Y} r={HUB_R} className="cp-hub" />
        <text x={HUB_X} y={Y + 7} textAnchor="middle" className="cp-hub-text">APRF</text>
      </svg>

      <div
        className="cp-panel"
        id="cp-panel"
        role="tabpanel"
        aria-labelledby={`cp-tab-${way.key}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={way.key}
            className="cp-panel-inner"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <p>{way.text}</p>
            <Link href="/contact" className="primary-button">
              {way.cta} <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
