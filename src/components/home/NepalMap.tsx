"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import TextReveal from "@/components/motion/TextReveal";
import { NEPAL_VIEWBOX, PROVINCE_SHAPES } from "./nepalShapes";
import { DURATION, EASE } from "@/components/motion/tokens";

/*
 * Edit province text here. `note` is optional extra text shown in the card.
 * Shapes come from nepalShapes.ts (generated from official boundary data).
 */
const PROVINCES = [
  { code: "NP07", num: 7, name: "Sudurpashchim", capital: "Godawari" },
  { code: "NP06", num: 6, name: "Karnali", capital: "Birendranagar" },
  { code: "NP05", num: 5, name: "Lumbini", capital: "Deukhuri" },
  { code: "NP04", num: 4, name: "Gandaki", capital: "Pokhara" },
  {
    code: "NP03",
    num: 3,
    name: "Bagmati",
    capital: "Hetauda",
    note: "Home to Kathmandu, the federal capital.",
  },
  { code: "NP02", num: 2, name: "Madhesh", capital: "Janakpur" },
  { code: "NP01", num: 1, name: "Koshi", capital: "Biratnagar" },
] as { code: string; num: number; name: string; capital: string; note?: string }[];

const AUTO_TOUR_MS = 2600; // time each province stays highlighted on the tour

/**
 * Interactive map of Nepal's seven provinces.
 *
 * - Scrolling in: the map lies tilted back in 3D and flattens as it arrives,
 *   the borders draw themselves, then each province fills in (west → east).
 * - Then it tours the provinces automatically, one every few seconds.
 * - Hover / click a province, or use the list, to pick one (pauses the tour).
 * - Reduced motion: no tilt, no drawing, no auto tour.
 */
export default function NepalMap() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(mapRef, { amount: 0.45 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [drawn, setDrawn] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const tilt = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  // Start the tour once the drawing animation has finished.
  useEffect(() => {
    if (!inView || drawn) return;
    const t = setTimeout(() => setDrawn(true), reduce ? 0 : 2200);
    return () => clearTimeout(t);
  }, [inView, drawn, reduce]);

  useEffect(() => {
    if (reduce || paused || !inView || !drawn) return;
    const t = setInterval(
      () => setActive((a) => (a + 1) % PROVINCES.length),
      AUTO_TOUR_MS,
    );
    return () => clearInterval(t);
  }, [reduce, paused, inView, drawn]);

  const select = (i: number) => {
    setActive(i);
    setPaused(true);
  };

  const current = PROVINCES[active];
  const currentShape = PROVINCE_SHAPES[current.code];

  return (
    <section className="nepal-map-section" id="nepal" ref={sectionRef}>
      <div className="container nm-grid">
        <div className="nm-text">
          <motion.span
            className="section-label"
            initial={reduce ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: DURATION.base, ease: EASE }}
          >
            NEPAL
          </motion.span>

          {/* Edit the heading and paragraph here. *starred* words are mint. */}
          <TextReveal
            as="h2"
            text="Policy for a *federal Nepal.*"
          />
          <TextReveal
            variant="fade"
            delay={0.3}
            text="Since the 2015 constitution, Nepal has been organised into seven provinces, each with its own economic, social and environmental priorities. APRF's research, including its work on fiscal federalism, looks at policy across this landscape."
          />

          <ul
            className="nm-list"
            aria-label="Provinces of Nepal"
            onMouseLeave={() => setPaused(false)}
          >
            {PROVINCES.map((p, i) => (
              <li key={p.code}>
                <button
                  type="button"
                  className={i === active ? "is-active" : undefined}
                  aria-pressed={i === active}
                  onClick={() => select(i)}
                  onMouseEnter={() => select(i)}
                  onFocus={() => select(i)}
                >
                  <span>{p.num}</span>
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="nm-map-wrap"
          ref={mapRef}
          onMouseLeave={() => setPaused(false)}
        >
          <motion.div
            className="nm-map"
            style={reduce ? undefined : { rotateX: tilt, scale, transformPerspective: 1200 }}
          >
            <svg
              viewBox={`0 0 ${NEPAL_VIEWBOX.width} ${NEPAL_VIEWBOX.height}`}
              role="img"
              aria-label={`Map of Nepal's seven provinces. Highlighted: ${current.name} Province.`}
            >
              {PROVINCES.map((p, i) => {
                const s = PROVINCE_SHAPES[p.code];
                return (
                  <motion.path
                    key={p.code}
                    d={s.d}
                    className={`nm-province${i === active ? " is-active" : ""}`}
                    initial={reduce ? false : { pathLength: 0, fillOpacity: 0 }}
                    whileInView={{ pathLength: 1, fillOpacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      pathLength: { duration: 1.4, delay: i * 0.08, ease: EASE },
                      fillOpacity: { duration: 0.6, delay: 1 + i * 0.12 },
                    }}
                    onMouseEnter={() => select(i)}
                    onClick={() => select(i)}
                  />
                );
              })}

              {/* Highlight layer: the active province, lifted above the rest */}
              <AnimatePresence>
                {drawn && (
                  <motion.path
                    key={current.code}
                    d={currentShape.d}
                    className="nm-highlight"
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: 1, y: -6 }}
                    exit={{ opacity: 0, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    pointerEvents="none"
                  />
                )}
              </AnimatePresence>

              {/* Province numbers */}
              {PROVINCES.map((p, i) => {
                const s = PROVINCE_SHAPES[p.code];
                return (
                  <motion.g
                    key={`n-${p.code}`}
                    className={`nm-num${i === active && drawn ? " is-active" : ""}`}
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 1.6 + i * 0.08 }}
                    pointerEvents="none"
                  >
                    <circle cx={s.cx} cy={s.cy} r={15} />
                    <text x={s.cx} y={s.cy} dy="0.35em">{p.num}</text>
                  </motion.g>
                );
              })}
            </svg>
          </motion.div>

          {/* Info card for the highlighted province */}
          <div className="nm-card" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: DURATION.fast, ease: EASE }}
              >
                <span className="nm-card-kicker">Province {current.num}</span>
                <strong>{current.name}</strong>
                <span className="nm-card-meta">Capital: {current.capital}</span>
                {current.note && <span className="nm-card-note">{current.note}</span>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
