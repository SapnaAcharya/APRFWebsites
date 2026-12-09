/*
 * One motion language for the homepage. Every entrance, line drawing and
 * reveal uses these values, so the page moves as one piece.
 */

/** Ease-out curve: quick start, soft landing. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Durations in seconds. */
export const DURATION = {
  fast: 0.45, // small UI changes (labels, tooltips)
  base: 0.7, // text and card entrances
  draw: 1.2, // SVG line drawing
} as const;

/** Delay between items in a staggered sequence. */
export const STAGGER = 0.12;
