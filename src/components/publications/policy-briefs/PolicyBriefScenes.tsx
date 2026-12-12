"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Landmark, Building2, Briefcase, Users } from "lucide-react";
import { EconomicIcon, SocialIcon, EnvironmentalIcon } from "@/components/home/domainIcons";

/*
 * Three drawn scenes for "About Policy Briefs", one per existing message.
 * They are decorative (aria-hidden): the same meaning is in the visible
 * title and text beside each. They show no data, titles or counts.
 * Colours: --fam-* from .fam-policy, domain colours from foundation.css.
 * Styles: .ps-* in src/styles/pages/publications/policy-briefs.css.
 */

/* Fade-and-rise on first view. Ends fully visible; skipped for reduced motion. */
function useRise() {
  const reduce = useReducedMotion();
  return (i = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.4 },
          transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" as const },
        };
}

/* A connector that draws itself in on first view */
function useDraw() {
  const reduce = useReducedMotion();
  return (i = 0) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, amount: 0.4 },
          transition: { duration: 0.9, delay: 0.3 + i * 0.12, ease: "easeOut" as const },
        };
}

function Lines({ x, y, widths, gap = 9 }: { x: number; y: number; widths: number[]; gap?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} className="ps-line" x={x} y={y + i * gap} width={w} height="3.5" rx="1.75" />
      ))}
    </>
  );
}

/* Research-Based Insights: long research documents, one key line found, a short brief */
export function InsightsScene() {
  const rise = useRise();
  const draw = useDraw();
  const reduce = useReducedMotion();

  return (
    <svg className="ps-scene" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      {/* stack of long documents */}
      <motion.g {...rise(0)}>
        <rect className="ps-page is-faint" x="26" y="30" width="86" height="130" rx="5" transform="rotate(-6 69 95)" />
        <rect className="ps-page is-faint" x="34" y="26" width="86" height="130" rx="5" transform="rotate(3 77 91)" />
        <rect className="ps-page" x="40" y="24" width="86" height="134" rx="5" />
        <rect className="ps-ink" x="50" y="36" width="44" height="7" rx="2" />
        <Lines x={50} y={54} widths={[66, 58, 66, 50, 66, 60, 66, 44, 62, 52]} gap={9.5} />
        <rect className="ps-key" x="50" y="82.5" width="66" height="5" rx="2.5" />
      </motion.g>

      {/* magnifier slowly scanning along the key line */}
      <motion.g {...rise(1)}>
        <g className={reduce ? undefined : "ps-scan"}>
          <circle className="ps-lens" cx="104" cy="85" r="19" />
          <line className="ps-lens-handle" x1="118" y1="99" x2="132" y2="115" />
        </g>
      </motion.g>

      {/* the lines narrow to one short brief */}
      <motion.path className="ps-link" d="M130 70 C 160 70, 168 82, 190 82" {...draw(0)} />
      <motion.path className="ps-link" d="M130 112 C 160 112, 168 100, 190 100" {...draw(1)} />

      <motion.g {...rise(2)}>
        <rect className="ps-page is-strong" x="192" y="52" width="86" height="94" rx="4" />
        <path className="ps-fold" d="M264 52 H278 V66 Z" />
        <rect className="ps-tag" x="202" y="62" width="40" height="9" rx="4.5" />
        <rect className="ps-key" x="202" y="82" width="58" height="5" rx="2.5" />
        <Lines x={202} y={96} widths={[64, 50, 58]} gap={10} />
        <Lines x={202} y={128} widths={[40]} />
      </motion.g>
    </svg>
  );
}

/* Policy Perspectives: one issue seen through three lenses (domain colours) */
export function PerspectivesScene() {
  const rise = useRise();
  const reduce = useReducedMotion();
  const lenses = [
    { cx: 66, cy: 62, tone: "economic", Icon: EconomicIcon },
    { cx: 254, cy: 62, tone: "social", Icon: SocialIcon },
    { cx: 160, cy: 158, tone: "environmental", Icon: EnvironmentalIcon },
  ];

  return (
    <svg className="ps-scene" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      {lenses.map(({ cx, cy, tone }) => (
        <line
          key={tone}
          className={`ps-ray tone-${tone}${reduce ? "" : " ps-flow"}`}
          x1="160"
          y1="100"
          x2={cx}
          y2={cy}
        />
      ))}

      {/* the policy issue in the centre */}
      <motion.g {...rise(0)}>
        <rect className="ps-page is-strong" x="128" y="68" width="64" height="64" rx="8" />
        <rect className="ps-ink" x="138" y="79" width="30" height="6" rx="2" />
        <Lines x={138} y={94} widths={[44, 36, 44, 28]} gap={8.5} />
      </motion.g>

      {lenses.map(({ cx, cy, tone, Icon }, i) => (
        <motion.g key={tone} {...rise(i + 1)}>
          <g
            className={`ps-lens-group tone-${tone}${reduce ? "" : " ps-float"}`}
            style={{ animationDelay: `${i * -1.4}s` }}
          >
            <circle className="ps-lens-fill" cx={cx} cy={cy} r="30" />
            <circle className="ps-lens-ring" cx={cx} cy={cy} r="30" />
            <g transform={`translate(${cx - 13} ${cy - 13})`}>
              <Icon size={26} />
            </g>
          </g>
        </motion.g>
      ))}
    </svg>
  );
}

/* Informed Decisions: the brief reaches four kinds of reader */
export function DecisionsScene() {
  const rise = useRise();
  const draw = useDraw();
  const reduce = useReducedMotion();
  const readers = [
    { x: 40, Icon: Landmark },
    { x: 120, Icon: Building2 },
    { x: 200, Icon: Briefcase },
    { x: 280, Icon: Users },
  ];
  const route = (x: number) => `M160 62 C 160 90, ${x} 80, ${x} 112`;

  return (
    <svg className="ps-scene" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      {readers.map(({ x }, i) => (
        <motion.path key={x} className="ps-link" d={route(x)} {...draw(i)} />
      ))}

      {/* small dots carry the brief along each line */}
      {!reduce &&
        readers.map(({ x }, i) => (
          <circle key={x} className="ps-dot" r="3.5">
            <animateMotion dur="3.2s" begin={`${i * 0.5}s`} repeatCount="indefinite" path={route(x)} />
          </circle>
        ))}

      <motion.g {...rise(0)}>
        <rect className="ps-page is-strong" x="130" y="8" width="60" height="56" rx="4" />
        <rect className="ps-tag" x="138" y="16" width="30" height="7" rx="3.5" />
        <rect className="ps-key" x="138" y="30" width="42" height="4.5" rx="2.25" />
        <Lines x={138} y={41} widths={[44, 34]} gap={8} />
      </motion.g>

      {readers.map(({ x, Icon }, i) => (
        <motion.g key={x} {...rise(i + 1)}>
          <circle className="ps-person" cx={x} cy="132" r="13" />
          <path className="ps-person" d={`M${x - 22} 182 C ${x - 22} 154, ${x + 22} 154, ${x + 22} 182 Z`} />
          <circle className="ps-badge" cx={x + 18} cy="118" r="12" />
          <g transform={`translate(${x + 11} ${111})`}>
            <Icon size={14} strokeWidth={2} />
          </g>
        </motion.g>
      ))}
    </svg>
  );
}
