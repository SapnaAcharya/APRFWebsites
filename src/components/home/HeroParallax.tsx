"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * Hero background that drifts and zooms slowly while the page scrolls.
 * The photo itself sits on an inner layer (.hero-kb) that also zooms in very
 * slowly on load (the "Ken Burns" effect, CSS in home.css), so the two
 * movements don't fight over the same transform.
 */
export default function HeroParallax() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 160]);
  const scale = useTransform(scrollY, [0, 700], [1.02, 1.2]);

  return (
    <motion.div
      className="hero-image"
      style={reduce ? undefined : { y, scale }}
    >
      <div className="hero-kb" />
    </motion.div>
  );
}
