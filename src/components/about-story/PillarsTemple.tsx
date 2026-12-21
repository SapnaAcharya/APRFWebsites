"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { EASE } from "@/components/motion/tokens";
import { StepTag } from "./story";
import { PillarIcon } from "./icons";
import type { AboutPillar } from "@/lib/content/about";
import { withEm } from "@/lib/content/accent";
import type { AboutPillarsVisualSettings } from "@/lib/content/about-pillars-visuals";

/*
 * Core Pillars drawn as what they are: three columns (Evidence,
 * Innovation, Sustainability) holding up a roof labelled APRF.
 * The columns are shaded like real cylinders (3D), rise from the ground
 * one by one when scrolled into view, then the roof settles on top.
 * Each column carries its own symbol (magnifier, lightbulb, leaf) carved
 * near the top; the chosen column glows.
 * Pick a column (or its tab) to read that pillar's official text.
 * Styles: .pt3-* in src/app/about/about-story.css.
 */

const COL_TOP = 150;
const COL_BOTTOM = 352;

export default function PillarsTemple({
  pillars,
  heading,
  intro,
  visuals,
}: {
  pillars: AboutPillar[];
  heading: string;
  intro: string;
  visuals: AboutPillarsVisualSettings;
}) {
  const reduce = !!useReducedMotion();
  const [active, setActive] = useState(0);
  if (pillars.length === 0) return null;
  const selectedIndex = Math.min(active, pillars.length - 1);
  const p = pillars[selectedIndex];

  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + pillars.length) % pillars.length;
    setActive(next);
    document.getElementById(`pt3-tab-${pillars[next].id}`)?.focus();
  };

  const animated = !reduce && visuals.motion !== "still";
  const columnXs = pillars.length === 3
    ? [140, 260, 380]
    : pillars.map((_, i) => pillars.length === 1 ? 260 : 100 + i * (320 / (pillars.length - 1)));
  const colWidth = pillars.length <= 3 ? 54 : Math.max(28, Math.min(48, 320 / pillars.length * 0.52));
  const rise = (i: number) => ({
    initial: animated ? { scaleY: 0, opacity: 0 } : false,
    whileInView: { scaleY: 1, opacity: 1 },
    viewport: { once: true, amount: 0.5 },
    transition: { duration: animated ? 0.8 : 0, delay: visuals.motion === "cascade" ? 0.2 + i * 0.18 : 0.2, ease: EASE },
  });

  return (
    <section className="ui-section pt3" id="core-pillars" data-pt3-motion={visuals.motion} data-pt3-palette={visuals.palette}>
      <div className="ui-container">
        <StepTag ids={["core-pillars"]} />
        <SectionHeading
          title={withEm(heading)}
          intro={intro}
          align="center"
        />

        <div className="pt3-grid">
          <div className="pt3-visual">
            <svg viewBox="0 0 520 440" className="pt3-svg" aria-hidden="true">
              <defs>
                {/* cylinder shading: dark edge → light → dark edge (shared stone colours) */}
                <linearGradient id="pt3-stone" x1="0" x2="1">
                  <stop offset="0" style={{ stopColor: "var(--pt3-edge, var(--av-left))" }} />
                  <stop offset=".35" stopColor="var(--pt3-light, #ffffff)" />
                  <stop offset=".7" style={{ stopColor: "var(--pt3-mid, var(--av-top))" }} />
                  <stop offset="1" style={{ stopColor: "var(--pt3-edge, var(--av-right))" }} />
                </linearGradient>
                <linearGradient id="pt3-stone-on" x1="0" x2="1">
                  <stop offset="0" stopColor="var(--pt3-on-edge, #0b5c33)" />
                  <stop offset=".35" stopColor="var(--pt3-on-light, #39c979)" />
                  <stop offset=".7" stopColor="var(--pt3-on-mid, #1f9a58)" />
                  <stop offset="1" stopColor="var(--pt3-on-edge, #0a4a2a)" />
                </linearGradient>
                <radialGradient id="pt3-halo">
                  <stop offset="0" stopColor="#71d49b" stopOpacity=".45" />
                  <stop offset="1" stopColor="#71d49b" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="pt3-roof" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--pt3-roof, #1a5a3d)" />
                  <stop offset="1" stopColor="var(--pt3-roof-dark, #0b291e)" />
                </linearGradient>
              </defs>

              {/* ground shadow + steps (stylobate) */}
              {visuals.showBase && <ellipse cx="260" cy="408" rx="230" ry="16" className="pt3-shadow" />}
              {visuals.showBase && <motion.g
                initial={animated ? { opacity: 0, y: 12 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: animated ? 0.6 : 0, ease: EASE }}
              >
                <rect x="60" y="370" width="400" height="22" rx="3" className="pt3-step is-low" />
                <rect x="78" y="352" width="364" height="20" rx="3" className="pt3-step" />
              </motion.g>}

              {/* glow behind the chosen column */}
              <circle
                cx={columnXs[selectedIndex]}
                cy={(COL_TOP + COL_BOTTOM) / 2}
                r="95"
                fill="url(#pt3-halo)"
                className="pt3-halo"
              />

              {/* the three columns */}
              {pillars.map((pl, i) => {
                const colX = columnXs[i];
                const x = colX - colWidth / 2;
                const on = i === selectedIndex;
                const nameY = (COL_TOP + 52 + COL_BOTTOM - 12) / 2; // below the symbol
                return (
                  <motion.g
                    key={pl.id}
                    className={`pt3-col${on ? " is-on" : ""}`}
                    style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                    onClick={() => setActive(i)}
                    {...rise(i)}
                  >
                    {/* capital and base blocks */}
                    <rect x={x - 8} y={COL_TOP - 14} width={colWidth + 16} height="14" rx="2" className="pt3-cap" />
                    <rect x={x - 6} y={COL_BOTTOM - 12} width={colWidth + 12} height="12" className="pt3-cap" />
                    {/* shaft with flutes */}
                    <rect
                      x={x}
                      y={COL_TOP}
                      width={colWidth}
                      height={COL_BOTTOM - 12 - COL_TOP}
                      fill={on ? "url(#pt3-stone-on)" : "url(#pt3-stone)"}
                      className="pt3-shaft"
                    />
                    {[0.25, 0.5, 0.75].map((f) => (
                      <path key={f} d={`M${x + colWidth * f} ${COL_TOP + 6} V${COL_BOTTOM - 18}`} className="pt3-flute" />
                    ))}
                    {/* carved symbol: a sunken disc with the pillar's icon */}
                    {visuals.showSymbols && <><circle cx={colX} cy={COL_TOP + 28} r="18" className="pt3-carve-disc" />
                    <PillarIcon id={visuals.icons[pl.id] ?? pl.id} x={colX - 12} y={COL_TOP + 16} size={24} strokeWidth={2} className="pt3-carve" /></>}
                    {/* name, running up the column */}
                    <text
                      x={colX}
                      y={nameY}
                      transform={`rotate(-90 ${colX} ${nameY})`}
                      textAnchor="middle"
                      dy="0.35em"
                      className="pt3-col-name"
                    >
                      {pl.title.length > 22 ? `${pl.title.slice(0, 21).trimEnd()}…`.toUpperCase() : pl.title.toUpperCase()}
                    </text>
                  </motion.g>
                );
              })}

              {/* roof: beam + pediment, lands after the columns */}
              {visuals.showRoof && <motion.g
                initial={animated ? { opacity: 0, y: -40 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: animated ? 0.7 : 0, delay: visuals.motion === "still" ? 0 : 0.9, ease: EASE }}
              >
                <rect x="70" y="112" width="380" height="24" rx="3" fill="url(#pt3-roof)" />
                <path d="M60 112 L260 38 L460 112 Z" fill="url(#pt3-roof)" />
                <path d="M96 104 L260 46 L424 104 Z" className="pt3-roof-inner" />
                <text x="260" y="92" textAnchor="middle" className="pt3-roof-text">{visuals.roofLabel}</text>
              </motion.g>}
            </svg>

            <div className="pt3-tabs" role="tablist" aria-label="Core pillars">
              {pillars.map((pl, i) => (
                <button
                  key={pl.id}
                  id={`pt3-tab-${pl.id}`}
                  type="button"
                  role="tab"
                  aria-selected={i === selectedIndex}
                  aria-controls="pt3-panel"
                  tabIndex={i === selectedIndex ? 0 : -1}
                  className={`pt3-tab${i === selectedIndex ? " is-on" : ""}`}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span className="pt3-tab-num">{pl.number}</span>
                  <span className="pt3-tab-title">{pl.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt3-panel" id="pt3-panel" role="tabpanel" aria-labelledby={`pt3-tab-${p.id}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={p.id}
                initial={visuals.motion === "still" || reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: visuals.motion === "still" || reduce ? 0 : 0.3, ease: EASE }}
              >
                <div className="pt3-panel-top">
                  <span className="pt3-panel-icon">
                    <PillarIcon id={p.id} size={28} />
                  </span>
                  <span className="pt3-num">Pillar {p.number}</span>
                </div>
                <h3>{p.title}</h3>
                {/* official wording only (APRF profile): the pillar and its description */}
                <p>{p.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
