"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

/** Container that tilts in 3D following the pointer. */
export default function TiltVisual({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(x, { stiffness: 120, damping: 14 });
  const rotateX = useSpring(y, { stiffness: 120, damping: 14 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    y.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className="tilt-scene" onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div
        className={className}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
