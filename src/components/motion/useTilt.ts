"use client";

import {
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { MouseEvent } from "react";

/**
 * Pointer-follow 3D tilt for any motion element.
 *
 *   const tilt = useTilt(8);
 *   <motion.div style={tilt.style} onMouseMove={tilt.onMouseMove}
 *               onMouseLeave={tilt.onMouseLeave} />
 *
 * `max` is the largest tilt in degrees. Disabled for reduced motion.
 */
export function useTilt(max = 8) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(x, { stiffness: 140, damping: 16 });
  const rotateX = useSpring(y, { stiffness: 140, damping: 16 });

  function onMouseMove(e: MouseEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
    y.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
  }

  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return {
    style: { rotateX, rotateY, transformPerspective: 1000 },
    onMouseMove,
    onMouseLeave,
  };
}
