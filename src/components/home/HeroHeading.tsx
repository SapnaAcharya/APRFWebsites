"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/components/motion/tokens";


function Line({
  children,
  index,
  scrollY,
  reduce,
}: {
  children: ReactNode;
  index: number;
  scrollY: MotionValue<number>;
  reduce: boolean;
}) {
  // On scroll, lower lines lift faster, so the heading "opens up" as it leaves.
  const lift = useTransform(scrollY, [0, 500], [0, -(index + 1) * 22]);

  return (
    <motion.span
      className="hh-line"
      style={reduce ? undefined : { y: lift }}
    >
      <motion.span
        className="hh-line-inner"
        initial={reduce ? false : { x: "-110%", opacity: 0 }}
        animate={{ x: "0%", opacity: 1 }}
        transition={{ duration: 1, delay: 0.15 + index * 0.14, ease: EASE }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/**
 * Hero <h1> that reveals line by line: each line slides up from behind a
 * mask on page load, then the lines separate slightly as you scroll away.
 *
 * Usage (edit the text in page.tsx):
 *   <HeroHeading lines={["Building Evidence", <>for a <em>Sustainable</em></>, "Nepal."]} />
 */
export default function HeroHeading({ lines }: { lines: ReactNode[] }) {
  const reduce = !!useReducedMotion();
  const { scrollY } = useScroll();

  return (
    <h1 className="hh">
      {lines.map((line, i) => (
        <Line key={i} index={i} scrollY={scrollY} reduce={reduce}>
          {line}
        </Line>
      ))}
    </h1>
  );
}
