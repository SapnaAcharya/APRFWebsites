"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { EASE } from "@/components/motion/tokens";

/**
 * Faint Himalaya-style ridge lines behind the closing CTA.
 * - Each ridge draws from left to right once the section scrolls into view.
 * - Ridges move at different speeds while scrolling (far = slow, near = fast),
 *   which gives a layered 3D depth effect.
 * To change the mountains, edit the RIDGES path data (viewBox 1200 x 300),
 * listed far → near.
 */
const RIDGES = [
  "M0 250 L110 200 L200 228 L320 130 L420 196 L540 92 L650 176 L760 112 L880 206 L1000 138 L1100 196 L1200 158",
  "M0 272 L140 226 L240 250 L360 176 L470 230 L590 148 L700 216 L820 160 L930 236 L1050 184 L1200 214",
  "M0 292 L160 256 L280 276 L400 222 L520 266 L640 206 L760 252 L880 214 L1000 266 L1120 232 L1200 248",
];

export default function RidgeLines({ still = false }: { still?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const staticMotion = !!reduce || still;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const far = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const mid = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const near = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const depth = [far, mid, near];

  return (
    <div ref={ref} className="cta-ridges" aria-hidden="true">
    <svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
      {RIDGES.map((d, i) => (
        <motion.g key={i} style={staticMotion ? undefined : { y: depth[i] }}>
          <motion.path
            d={d}
            initial={staticMotion ? false : { pathLength: 0 }}
            whileInView={staticMotion ? undefined : { pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 2.2, delay: i * 0.25, ease: EASE }}
          />
        </motion.g>
      ))}
    </svg>
    </div>
  );
}
