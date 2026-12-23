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
 *
 * `image` is the photo chosen in the admin (or the default); the inner layer
 * inherits it as its background.
 */
export default function HeroParallax({ image, animated = true }: { image: string; animated?: boolean }) {
  // still when the visitor asks for less motion, or when the admin chose "No animation"
  const reduce = useReducedMotion() || !animated;
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 160]);
  const scale = useTransform(scrollY, [0, 700], [1.02, 1.2]);
  const backgroundImage = `url(${JSON.stringify(image)})`;

  return (
    <motion.div
      className="hero-image"
      style={reduce ? { backgroundImage } : { backgroundImage, y, scale }}
    >
      <div className="hero-kb" style={animated ? undefined : { animation: "none" }} />
    </motion.div>
  );
}
