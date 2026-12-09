"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { DURATION, EASE } from "@/components/motion/tokens";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Starting vertical offset in px. */
  y?: number;
  /** Optional 3D entrance: starting tilt in degrees (e.g. rotateY={-14}). */
  rotateX?: number;
  rotateY?: number;
};

/** Fades and slides its content in when it scrolls into view (optionally in 3D). */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  rotateX = 0,
  rotateY = 0,
}: RevealProps) {
  const reduce = useReducedMotion();
  const is3d = rotateX !== 0 || rotateY !== 0;

  return (
    <motion.div
      className={className}
      style={is3d ? { transformPerspective: 1200 } : undefined}
      initial={reduce ? false : { opacity: 0, y, rotateX, rotateY }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: is3d ? 0.95 : DURATION.base, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
