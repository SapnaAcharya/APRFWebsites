"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/**
 * Site-wide smooth scrolling (Lenis).
 *
 * Lenis smooths the native page scroll, so Framer Motion's useScroll,
 * position: sticky and anchor links all keep working as normal.
 * Users with "reduce motion" turned on get normal scrolling
 * (Lenis's respectReducedMotion option, on by default).
 *
 * To tune the feel, edit the options below:
 *   lerp    – 0.05 (very floaty) … 0.2 (snappy). 0.1 is a calm default.
 *   anchors – smooth-scroll to #section links on the same page.
 *
 * To let an inner scrollable box (e.g. a modal or long list) scroll
 * natively, add the attribute data-lenis-prevent to it.
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        anchors: true,
        autoRaf: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
