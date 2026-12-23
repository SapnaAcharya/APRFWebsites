"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "framer-motion";

/*
 * Wrapper that adds the class "is-playing" the first time it scrolls into
 * view. CSS animations hang off that class, so short "explain once"
 * animations (they play a few times, then stop) start when the visitor
 * can actually see them, instead of finishing off-screen.
 */
export default function PlayInView({
  as: Tag = "div",
  className = "",
  amount = 0.4,
  dataAttributes,
  children,
}: {
  as?: "div" | "section";
  className?: string;
  /** share of the element that must be visible; lower it for very tall elements */
  amount?: number;
  dataAttributes?: Record<string, string>;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount });
  return (
    <Tag ref={ref} className={`${className}${seen ? " is-playing" : ""}`} {...dataAttributes}>
      {children}
    </Tag>
  );
}
