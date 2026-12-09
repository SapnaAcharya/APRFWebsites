"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE, STAGGER } from "@/components/motion/tokens";
import { EconomicIcon, SocialIcon, EnvironmentalIcon } from "./domainIcons";

/*
 * "Three Areas. One Shared Purpose." drawn as a picture: the three domain
 * icons (in their domain colours) with lines that flow into one shared hub.
 * Sits beside the Research Domains heading. Styles: .rc-* in src/app/home.css.
 */

const NODES = [
  { tone: "economic", name: "Economic", Icon: EconomicIcon },
  { tone: "social", name: "Social", Icon: SocialIcon },
  { tone: "environmental", name: "Environmental", Icon: EnvironmentalIcon },
] as const;

// Lines run from each node (y = 30, 90, 150) to the hub (y = 90) in a 120 x 180 box.
const PATHS = [
  "M0 30 C 60 30 60 90 120 90",
  "M0 90 H120",
  "M0 150 C 60 150 60 90 120 90",
];

export default function DomainConverge() {
  const reduce = useReducedMotion();
  const show = (i: number) => ({
    initial: reduce ? false : { opacity: 0, x: -16 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: DURATION.base, ease: EASE, delay: i * STAGGER },
  });

  return (
    <div
      className="rc"
      role="img"
      aria-label="Economic, social and environmental policy research, joined by one shared purpose: a sustainable future for Nepal"
    >
      <ul className="rc-nodes" aria-hidden="true">
        {NODES.map(({ tone, name, Icon }, i) => (
          <motion.li key={tone} className={`rc-node tone-${tone}`} {...show(i)}>
            <span className="rc-icon">
              <Icon size={22} strokeWidth={4} />
            </span>
            {name}
          </motion.li>
        ))}
      </ul>

      <svg className="rc-lines" viewBox="0 0 120 180" width="120" height="180" preserveAspectRatio="none" aria-hidden="true">
        {PATHS.map((d, i) => (
          <g key={d} className={`tone-${NODES[i].tone}`}>
            <motion.path
              id={`rc-path-${i}`}
              d={d}
              className="rc-line"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: DURATION.draw, ease: EASE, delay: 0.3 + i * STAGGER }}
            />
            {!reduce && (
              // Hidden (opacity 0) until its first run, so it never sits at 0,0
              <circle r="3.5" className="rc-pulse" opacity="0">
                <animateMotion dur="3s" begin={`${2 + i * 0.5}s`} repeatCount="indefinite">
                  <mpath href={`#rc-path-${i}`} />
                </animateMotion>
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.1;0.85;1"
                  dur="3s"
                  begin={`${2 + i * 0.5}s`}
                  repeatCount="indefinite"
                />
              </circle>
            )}
          </g>
        ))}
      </svg>

      <motion.div
        className="rc-hub"
        aria-hidden="true"
        initial={reduce ? false : { opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: DURATION.base, ease: EASE, delay: 1.1 }}
      >
        <span className="rc-hub-ring">
          <b>1</b>
        </span>
        <span className="rc-hub-text">
          Shared purpose
          <small>A sustainable future for Nepal</small>
        </span>
      </motion.div>
    </div>
  );
}
