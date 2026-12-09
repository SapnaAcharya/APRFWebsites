"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";

/**
 * Wraps the hero text: as the user scrolls down, it drifts up and fades.
 * Edit the [0, 500] range to make the fade finish sooner or later (pixels).
 */
export default function HeroScrollFade({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -60]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.15]);

  return (
    <motion.div
      className={className}
      style={reduce ? undefined : { y, opacity }}
    >
      {children}
    </motion.div>
  );
}
