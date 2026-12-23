"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import TextReveal from "@/components/motion/TextReveal";

/*
 * Pillar text comes from the database (CorePillar table, shared with the
 * About page). The tree drawing has three parts, matched to the first three
 * pillars in order: roots, trunk and branches, canopy.
 */
export type HomePillar = { title: string; part: string; description: string };

/* ---- Tree geometry (viewBox 0 0 450 370, ground at y=250) ---- */

const ROOTS = [
  "M170 250 C 166 280, 140 300, 110 318",
  "M170 250 C 176 282, 202 302, 232 316",
  "M170 250 C 170 290, 168 318, 170 350",
  "M170 254 C 156 268, 120 270, 82 282",
  "M170 254 C 184 270, 220 272, 260 284",
  "M130 307 C 120 318, 110 334, 102 346",
  "M216 306 C 224 320, 234 334, 240 346",
];
/* Data points feeding the roots: the evidence base */
const ROOT_TIPS = [
  [110, 318], [232, 316], [170, 350], [82, 282], [260, 284], [102, 346], [240, 346],
];

const TRUNK = "M170 250 C 168 215, 172 180, 170 132";
const BRANCHES = [
  "M170 198 C 152 184, 130 174, 110 152",
  "M170 188 C 190 174, 212 164, 232 142",
  "M170 162 C 158 148, 146 130, 138 110",
  "M170 154 C 184 140, 196 122, 204 104",
  "M170 140 L 170 90",
];

/* Canopy leaf clusters: [cx, cy, r] */
const CANOPY: [number, number, number][] = [
  [170, 128, 40],
  [110, 148, 34],
  [232, 140, 34],
  [138, 104, 36],
  [204, 98, 36],
  [170, 78, 42],
];

/* Part labels, right of the tree: [y, pillar index] */
const LABELS: [number, number][] = [
  [88, 2],
  [180, 1],
  [300, 0],
];

/* Scroll windows (0–1 across the pinned section) for each part */
const WINDOWS = {
  roots: [0.03, 0.3],
  trunk: [0.34, 0.48],
  branches: [0.42, 0.62],
  canopy: [0.67, 0.93],
} as const;

/** Spread `count` staggered sub-windows across a window. */
function stagger(
  [start, end]: readonly [number, number],
  i: number,
  count: number,
): [number, number] {
  const span = (end - start) / (count * 0.5 + 0.5);
  const from = start + i * span * 0.5;
  return [from, Math.min(end, from + span)];
}

/** A root's data point pops in just as that root finishes drawing. */
function tipRange(i: number): [number, number] {
  const end = stagger(WINDOWS.roots, i, ROOTS.length)[1];
  return [end - 0.02, end + 0.02];
}

function GrowPath({
  d,
  progress,
  range,
  full,
  className,
}: {
  d: string;
  progress: MotionValue<number>;
  range: [number, number];
  full: boolean;
  className: string;
}) {
  const length = useTransform(progress, range, full ? [1, 1] : [0, 1]);
  // Hide until it starts: round caps on a zero-length path leave stray dots.
  const opacity = useTransform(length, (v) => (v > 0.01 ? 1 : 0));
  return (
    <motion.path
      d={d}
      className={className}
      style={{ pathLength: length, opacity }}
    />
  );
}

function Grow({
  progress,
  range,
  full,
  children,
  className,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  full: boolean;
  children: ReactNode;
  className?: string;
}) {
  const grown = useTransform(progress, range, full ? [1, 1] : [0, 1]);
  return (
    <motion.g className={className} style={{ scale: grown, opacity: grown }}>
      {children}
    </motion.g>
  );
}

function Tree({
  pillars,
  progress,
  active,
  full,
}: {
  pillars: HomePillar[];
  progress: MotionValue<number>;
  active: number;
  full: boolean;
}) {
  const partClass = (i: number) =>
    `pt-part${full || i === active ? " is-active" : ""}`;
  const description = pillars
    .slice(0, 3)
    .map((p) => (p.part ? `${p.title}: ${p.part.toLowerCase()}` : p.title))
    .join("; ");

  return (
    <svg
      className="pt-tree"
      viewBox="0 0 450 370"
      role="img"
      aria-label={`A tree. ${description}.`}
    >
      <defs>
        {/* Soft soil that fades out at the edges (no hard box) */}
        <radialGradient id="pt-soil" cx="0.5" cy="0" r="0.75">
          <stop offset="0" stopColor="#39c979" stopOpacity=".16" />
          <stop offset="1" stopColor="#39c979" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pt-ground" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b7a3e" stopOpacity="0" />
          <stop offset=".5" stopColor="#0b7a3e" stopOpacity=".35" />
          <stop offset="1" stopColor="#0b7a3e" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Soil and ground line */}
      <path d="M-30 250 A 200 115 0 0 0 370 250 Z" fill="url(#pt-soil)" />
      <path d="M-10 250 H 350" className="pt-ground" stroke="url(#pt-ground)" />

      {/* 01 Evidence: roots and data points */}
      <g className={partClass(0)}>
        {ROOTS.map((d, i) => (
          <GrowPath
            key={d}
            d={d}
            progress={progress}
            range={stagger(WINDOWS.roots, i, ROOTS.length)}
            full={full}
            className="pt-root"
          />
        ))}
        {ROOT_TIPS.map(([x, y], i) => (
          <Grow
            key={`${x}-${y}`}
            progress={progress}
            range={tipRange(i)}
            full={full}
            className="pt-grow"
          >
            <circle cx={x} cy={y} r="4" className="pt-dot" />
          </Grow>
        ))}
      </g>

      {/* 02 Innovation: trunk and branches */}
      <g className={partClass(1)}>
        <GrowPath
          d={TRUNK}
          progress={progress}
          range={[WINDOWS.trunk[0], WINDOWS.trunk[1]]}
          full={full}
          className="pt-trunk"
        />
        {BRANCHES.map((d, i) => (
          <GrowPath
            key={d}
            d={d}
            progress={progress}
            range={stagger(WINDOWS.branches, i, BRANCHES.length)}
            full={full}
            className="pt-branch"
          />
        ))}
      </g>

      {/* 03 Sustainability: canopy */}
      <g className={partClass(2)}>
        {CANOPY.map(([cx, cy, r], i) => (
          <Grow
            key={`${cx}-${cy}`}
            progress={progress}
            range={stagger(WINDOWS.canopy, i, CANOPY.length)}
            full={full}
            className="pt-grow"
          >
            <circle cx={cx} cy={cy} r={r} className="pt-leaf" />
          </Grow>
        ))}
      </g>

      {/* Labels naming each part */}
      {LABELS.filter(([, i]) => pillars[i]).map(([y, i]) => (
        <g
          key={i}
          className={`pt-label${i <= active ? " is-shown" : ""}${
            full || i === active ? " is-active" : ""
          }`}
        >
          <path d={`M282 ${y} H 300`} className="pt-leader" />
          <circle cx="304" cy={y} r="3" />
          <text x="314" y={y + 4}>
            {pillars[i].title.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** "What guides our work?" as a tree that grows with scroll. */
export default function PillarsScroll({
  label,
  heading,
  pillars,
  backgroundImage,
}: {
  label: string;
  heading: string;
  pillars: HomePillar[];
  /** Photo behind the tree (Admin → Homepage → Our foundation). */
  backgroundImage?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.max(0, Math.min(pillars.length - 1, Math.floor(v * pillars.length))));
  });

  // On small screens / reduced motion the section stacks (see home.css):
  // show the whole tree at once with all three descriptions.
  const reduce = useReducedMotion();
  const [stacked, setStacked] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const update = () => setStacked(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const full = stacked || !!reduce;

  if (pillars.length === 0) return null;

  return (
    <section className="ps-section" id="foundation" ref={ref}>
      <div
        className="ps-sticky"
        style={backgroundImage ? ({ "--ps-bg": `url(${JSON.stringify(backgroundImage)})` } as React.CSSProperties) : undefined}
      >
        {/* Centred section heading (same pattern on every section) */}
        <header className="container home-head ps-head">
          <span className="section-label">{label}</span>
          <TextReveal
            as="h2"
            className="section-heading"
            text={heading}
          />
        </header>

        <div className="container ps-grid">
          <div className="ps-left">
            <ol className="ps-steps">
              {pillars.map((p, i) => (
                <li
                  key={p.title}
                  className={i === active ? "is-active" : undefined}
                >
                  <span>0{i + 1}</span>
                  {p.title}
                </li>
              ))}
            </ol>

            <div className="ps-progress" aria-hidden="true">
              <motion.div
                className="ps-progress-bar"
                style={{ scaleY: scrollYProgress }}
              />
            </div>
          </div>

          <div className="ps-stage pt-stage">
            <Tree pillars={pillars} progress={scrollYProgress} active={active} full={full} />

            <div className="pt-panels">
              {pillars.map((p, i) => (
                <div
                  key={p.title}
                  className={`ps-panel pt-panel${
                    i === active ? " is-active" : ""
                  }`}
                >
                  <span className="pt-part-name">
                    0{i + 1}{p.part ? ` · ${p.part}` : ""}
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
