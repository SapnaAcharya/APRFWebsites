"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import RidgeLines from "./RidgeLines";

/* Edit the closing statements here; they light up one by one. */
const STATEMENTS: ReactNode[] = [
  "Better evidence.",
  "Better policies.",
  <em key="future">A better future.</em>,
];

const INTRO =
  "Join the conversation and contribute to research and ideas shaping sustainable development.";

/*
 * Who APRF works with: one node each on the network, connected in this
 * order. General labels; replace with APRF's own list.
 * `angle` is the position around the APRF hub (0 = right, 90 = bottom).
 */
const PARTNERS = [
  { label: "Government", angle: -90 },
  { label: "Universities", angle: -30 },
  { label: "Civil society", angle: 30 },
  { label: "Development partners", angle: 90 },
  { label: "Researchers", angle: 210 },
];
/* The empty seat for the visitor */
const YOU_ANGLE = 150;

/* ---- Geometry (viewBox 0 0 480 440) ---- */
const CX = 240;
const CY = 220;
const R = 160;
const HUB_R = 44;

function at(angle: number, r = R): [number, number] {
  const a = (angle * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

/* Timing (0–1 across the PLAY_SECONDS sequence) */
const PLAY_SECONDS = 5;
const PARTNER_START = 0.05;
const PARTNER_STEP = 0.12;
const RING = [0.62, 0.72] as const;
const YOU = [0.72, 0.82] as const;
const FINAL = [0.82, 0.9] as const;

/** A motion value that runs 0→1 across `range`, or stays 1 when `full`. */
function useGrow(
  progress: MotionValue<number>,
  range: readonly [number, number],
  full: boolean,
) {
  return useTransform(progress, [range[0], range[1]], full ? [1, 1] : [0, 1]);
}

/** Label placement around the ring: text sits outside its node. */
function labelProps(angle: number, x: number, y: number) {
  const cos = Math.cos((angle * Math.PI) / 180);
  const sin = Math.sin((angle * Math.PI) / 180);
  if (Math.abs(cos) < 0.2) {
    // top / bottom: centred above or below
    return { x, y: y + (sin < 0 ? -20 : 30), textAnchor: "middle" as const };
  }
  return {
    x: x + (cos > 0 ? 18 : -18),
    y: y + 4,
    textAnchor: cos > 0 ? ("start" as const) : ("end" as const),
  };
}

function Partner({
  label,
  angle,
  index,
  progress,
  full,
}: {
  label: string;
  angle: number;
  index: number;
  progress: MotionValue<number>;
  full: boolean;
}) {
  const start = PARTNER_START + index * PARTNER_STEP;
  const line = useGrow(progress, [start, start + 0.08], full);
  const node = useGrow(progress, [start + 0.06, start + 0.1], full);
  const lineOpacity = useTransform(line, (v) => (v > 0.01 ? 1 : 0));

  const [x1, y1] = at(angle, HUB_R);
  const [x, y] = at(angle);

  return (
    <g>
      <motion.path
        d={`M${x1} ${y1} L${x} ${y}`}
        className="cn-link"
        style={{ pathLength: line, opacity: lineOpacity }}
      />
      <motion.g className="cn-grow" style={{ scale: node, opacity: node }}>
        <circle cx={x} cy={y} r="14" className="cn-halo" />
        <circle cx={x} cy={y} r="6" className="cn-node" />
      </motion.g>
      <motion.text
        {...labelProps(angle, x, y)}
        className="cn-label"
        style={{ opacity: node }}
      >
        {label}
      </motion.text>
    </g>
  );
}

function Network({
  progress,
  full,
  joined,
}: {
  progress: MotionValue<number>;
  full: boolean;
  joined: boolean;
}) {
  const ring = useGrow(progress, RING, full);
  const ringOpacity = useTransform(ring, (v) => (v > 0.01 ? 1 : 0));
  const you = useGrow(progress, YOU, full);
  const youOpacity = useTransform(you, (v) => (v > 0.01 ? 1 : 0));
  const youSeat = useTransform(progress, [RING[1] - 0.04, RING[1]], full ? [1, 1] : [0, 1]);

  const [yx1, yy1] = at(YOU_ANGLE, HUB_R);
  const [yx, yy] = at(YOU_ANGLE);

  return (
    <svg
      className="cn-svg"
      viewBox="0 0 480 440"
      role="img"
      aria-label="APRF at the centre of a network connecting government, universities, civil society, development partners and researchers, with an open place for you."
    >
      {/* Partners also connect with each other through the network */}
      <motion.circle
        cx={CX}
        cy={CY}
        r={R}
        className="cn-ring"
        style={{ pathLength: ring, opacity: ringOpacity, rotate: -90 }}
      />

      {PARTNERS.map((p, i) => (
        <Partner
          key={p.label}
          {...p}
          index={i}
          progress={progress}
          full={full}
        />
      ))}

      {/* The visitor's seat: dashed until the last line reaches it */}
      <motion.path
        d={`M${yx1} ${yy1} L${yx} ${yy}`}
        className="cn-link cn-link-you"
        style={{ pathLength: you, opacity: youOpacity }}
      />
      <motion.g
        className={`cn-you${joined ? " is-joined" : ""}`}
        style={{ opacity: youSeat }}
      >
        <circle cx={yx} cy={yy} r="34" className="cn-you-pulse" />
        <circle cx={yx} cy={yy} r="26" className="cn-you-seat" />
        <text x={yx} y={yy + 6} textAnchor="middle" className="cn-you-text">
          You
        </text>
      </motion.g>

      {/* APRF hub */}
      <circle cx={CX} cy={CY} r={HUB_R + 14} className="cn-hub-halo" />
      <circle cx={CX} cy={CY} r={HUB_R} className="cn-hub" />
      <text x={CX} y={CY + 7} textAnchor="middle" className="cn-hub-text">
        APRF
      </text>
    </svg>
  );
}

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
  const opacity = useTransform(
    progress,
    [s, s + 0.08],
    full ? [1, 1] : [0.25, 1],
  );
  return (
    <motion.span
      className="cn-statement"
      style={{ opacity: full ? 1 : opacity }}
    >
      {children}
    </motion.span>
  );
}

/**
 * Closing call to action as a collaboration network. When the section comes
 * into view, lines reach out from APRF to each partner group, the partners
 * join in a ring, and finally a line reaches the empty "You" seat as the
 * button appears (about 5 seconds, once). Phones / reduced motion: shown
 * complete at once.
 */
export default function CtaStory() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // Not pinned: the network plays once as a short timed sequence when the
  // section comes into view (0 → 1 over PLAY_SECONDS).
  const scrollYProgress = useMotionValue(0);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  useEffect(() => {
    if (!inView) return;
    const controls = animate(scrollYProgress, 1, {
      duration: PLAY_SECONDS,
      ease: "linear",
    });
    return () => controls.stop();
  }, [inView, scrollYProgress]);

  const [stacked, setStacked] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const update = () => setStacked(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const full = stacked || !!reduce;

  const [joined, setJoined] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setJoined(v >= YOU[1]),
  );

  const finalOpacity = useGrow(scrollYProgress, FINAL, full);
  const finalY = useTransform(finalOpacity, [0, 1], [24, 0]);
  const finalPointer = useTransform(finalOpacity, (v) =>
    v > 0.3 ? "auto" : "none",
  );

  return (
    <section
      className="cs cn is-static"
      id="collaborate"
      ref={ref}
    >
      <div className="cs-sticky">
        <RidgeLines />

        <div className="container cn-grid">
          <div className="cn-text">
            <span className="section-label">COLLABORATE WITH APRF</span>

            <h2 className="cn-statements">
              {STATEMENTS.map((s, i) => (
                <Statement
                  key={i}
                  index={i}
                  progress={scrollYProgress}
                  full={full}
                >
                  {s}
                </Statement>
              ))}
            </h2>

            <motion.div
              className="cn-final"
              style={
                full
                  ? { opacity: 1, y: 0, pointerEvents: "auto" }
                  : { opacity: finalOpacity, y: finalY, pointerEvents: finalPointer }
              }
            >
              <p>{INTRO}</p>
              <Link href="/contact" className="primary-button">
                Connect with us <ArrowUpRight size={17} />
              </Link>
            </motion.div>
          </div>

          <div className="cn-visual">
            <Network
              progress={scrollYProgress}
              full={full}
              joined={full || joined}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
