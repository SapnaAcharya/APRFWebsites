"use client";

import { useState, type RefObject } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";

/*
 * Which of `count` steps is "reached" as an element scrolls through the
 * viewport: -1 before it starts, count - 1 once it is fully read.
 * With reduced motion every step counts as reached straight away.
 */
export function useScrollStep(ref: RefObject<HTMLElement | null>, count: number) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.55"],
  });
  const [step, setStep] = useState(-1);

  const update = (value: number) => {
    const next = value <= 0 ? -1 : Math.min(count - 1, Math.floor(value * count));
    setStep((current) => (current === next ? current : next));
  };

  useMotionValueEvent(scrollYProgress, "change", update);

  return { step: reduce ? count - 1 : step, progress: scrollYProgress, reduce };
}
