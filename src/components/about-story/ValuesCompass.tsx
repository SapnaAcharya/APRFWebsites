"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { EASE } from "@/components/motion/tokens";
import { values } from "@/components/about/InstitutionalValues";
import { StepTag } from "./story";
import { VALUE_ICONS } from "./icons";

/*
 * The five institutional values as a compass rose: values are "what
 * guides us", so each one is a point of the compass around APRF. The
 * needle swings and settles on the chosen value (like a real compass);
 * the first value is chosen when the section comes into view. Only APRF's
 * official wording is shown: the value's name and its description.
 * Nothing moves on its own after that. Styles: .vc-* and .vo-* (nodes,
 * panel) in src/app/about/about-story.css.
 */

const N = values.length;
const STEP = 360 / N; // degrees between two points
const C = 200; // centre of the drawing (viewBox 0 0 400 400)

/** Point at radius r and compass angle deg (0 = up, clockwise). */
function pt(r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(C + r * Math.cos(a)).toFixed(1)},${(C + r * Math.sin(a)).toFixed(1)}`;
}

/** Where each value's button sits around the rose, in % of the stage. */
function nodePlace(i: number) {
  const a = ((i * STEP - 90) * Math.PI) / 180;
  const x = Math.cos(a);
  return {
    left: 50 + 41 * x,
    top: 50 + 44 * Math.sin(a),
    // buttons on the sides grow outwards so they never cover the rose
    shift: x > 0.3 ? "0%" : x < -0.3 ? "-100%" : "-50%",
  };
}

export default function ValuesCompass() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [rot, setRot] = useState(0); // needle angle, kept continuous

  const choose = (i: number) => {
    setActive(i);
    setTouched(true);
    // turn the shortest way round
    setRot((r) => r + ((((i * STEP - r) % 360) + 540) % 360) - 180);
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + N) % N;
    choose(next);
    document.getElementById(`vo-tab-${values[next].id}`)?.focus();
  };

  const v = values[active];
  const Icon = VALUE_ICONS[v.id];

  return (
    <section className="ui-section is-dark ui-on-dark vo" id="values">
      <div className="ui-container">
        <StepTag ids={["values"]} />
        <SectionHeading
          title="The principles"
          accent="that guide us."
          intro="Five core values shape our institutional identity, guide our work, and strengthen our commitment to meaningful impact."
          align="center"
        />

        <div className="vo-grid is-stacked">
          <div className="vc-stage" ref={ref}>
            <svg viewBox="0 0 400 400" className="vc-svg" aria-hidden="true">
              <defs>
                <radialGradient id="vc-face">
                  <stop offset="0" stopColor="#1a5a3d" />
                  <stop offset="1" stopColor="#0b2c1f" />
                </radialGradient>
              </defs>

              {/* dial: face, rings and degree ticks */}
              <circle cx={C} cy={C} r="178" fill="url(#vc-face)" className="vc-dial" />
              <circle cx={C} cy={C} r="168" className="vc-ring" />
              <circle cx={C} cy={C} r="112" className="vc-ring is-inner" />
              {Array.from({ length: 72 }, (_, k) => {
                const major = k % (72 / N) === 0;
                const [x1, y1] = pt(major ? 150 : 160, k * 5).split(",");
                const [x2, y2] = pt(168, k * 5).split(",");
                return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} className={`vc-tick${major ? " is-major" : ""}`} />;
              })}

              {/* small in-between points */}
              {values.map((_, i) => {
                const ang = i * STEP + STEP / 2;
                return (
                  <polygon
                    key={`m${i}`}
                    points={`${pt(78, ang)} ${pt(18, ang + 30)} ${C},${C} ${pt(18, ang - 30)}`}
                    className="vc-minor"
                  />
                );
              })}

              {/* the five value points, each shaded in two halves (3D) */}
              {values.map((val, i) => {
                const ang = i * STEP;
                const on = i === active;
                return (
                  <g key={val.id} className={`vc-point${on ? " is-on" : ""}`} onClick={() => choose(i)}>
                    <polygon points={`${pt(146, ang)} ${pt(30, ang - 36)} ${C},${C}`} className="vc-half is-lit" />
                    <polygon points={`${pt(146, ang)} ${pt(30, ang + 36)} ${C},${C}`} className="vc-half is-shade" />
                  </g>
                );
              })}

              {/* needle: swings on arrival, then follows the chosen value */}
              <motion.g
                className="vc-needle"
                initial={false}
                animate={{ rotate: seen || reduce ? rot : rot - 140 }}
                transition={
                  reduce ? { duration: 0 } : { type: "spring", stiffness: 55, damping: 8, mass: 0.9 }
                }
              >
                <polygon points={`${C},${C - 162} ${C + 6},${C} ${C - 6},${C}`} className="vc-needle-n" />
                <polygon points={`${C},${C + 162} ${C + 6},${C} ${C - 6},${C}`} className="vc-needle-s" />
              </motion.g>

              {/* hub */}
              <circle cx={C} cy={C} r="30" className="vc-hub" />
              <text x={C} y={C} dy="0.35em" textAnchor="middle" className="vc-hub-text">APRF</text>
            </svg>

            <div className="vo-nodes" role="tablist" aria-label="Institutional values">
              {values.map((val, i) => {
                const pos = nodePlace(i);
                const NodeIcon = VALUE_ICONS[val.id];
                return (
                  <button
                    key={val.id}
                    id={`vo-tab-${val.id}`}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-controls="vo-panel"
                    tabIndex={i === active ? 0 : -1}
                    className={`vo-node${i === active ? " is-on" : ""}`}
                    style={{
                      left: `${pos.left}%`,
                      top: `${pos.top}%`,
                      transform: `translate(${pos.shift}, -50%)`,
                    }}
                    onClick={() => choose(i)}
                    onKeyDown={(e) => onKey(e, i)}
                  >
                    <span className="vo-node-icon">
                      <NodeIcon size={22} />
                    </span>
                    <span className="vo-node-text">{val.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="vo-panel" id="vo-panel" role="tabpanel" aria-labelledby={`vo-tab-${v.id}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={v.id}
                className="vo-panel-inner"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <div className="vo-panel-head">
                  <div className="vo-panel-top">
                    <span className="vo-panel-icon">
                      <Icon size={28} />
                    </span>
                    <span className="vo-num">Value {v.number} of 0{N}</span>
                  </div>
                  <h3>{v.title}</h3>
                </div>
                <div className="vo-panel-text">
                <p>{v.description}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            {!touched && <p className="vo-hint">Pick a value on the compass to explore it.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
