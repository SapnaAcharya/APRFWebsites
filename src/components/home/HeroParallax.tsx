"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/** Hero background that drifts and zooms slowly while the page scrolls. */
export default function HeroParallax() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 160]);
  const scale = useTransform(scrollY, [0, 700], [1.02, 1.2]);

  return (
    <motion.div
      className="hero-image"
      style={reduce ? undefined : { y, scale }}
    />
  );
}
