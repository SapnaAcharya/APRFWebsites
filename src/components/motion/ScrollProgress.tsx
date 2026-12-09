"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin bar fixed to the top of the window that fills as the page scrolls.
 * Drop <ScrollProgress /> into any page. Colour/height: .scroll-progress in globals.css.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
