"use client";

import { motion, useReducedMotion } from "framer-motion";

/*
 * Drawings for the centred collection header: sheets of the publication
 * type standing in a tray, one per research-domain colour, rising once when
 * scrolled into view. Decorative only: no titles, dates, numbers or findings.
 * Styles: .pcol-* in src/styles/pages/publications/graphics.css.
 */

export type CollectionArtKind = "briefs" | "articles";

const sheets = [
  { tone: "economic", x: 76, h: 92, rotate: -6, tab: 64 },
  { tone: "environmental", x: 148, h: 108, rotate: 0, tab: 149 },
  { tone: "social", x: 220, h: 96, rotate: 6, tab: 234 },
];

export default function CollectionArt({ kind }: { kind: CollectionArtKind }) {
  const reduce = useReducedMotion();

  return (
    <svg className="pcol-art fam-policy" viewBox="0 0 360 190" aria-hidden="true" focusable="false">
      {sheets.map(({ tone, x, h, rotate }, i) => {
        const top = 130 - h;
        return (
          <motion.g
            key={tone}
            initial={reduce ? false : { y: 34, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: i * 0.14, ease: "easeOut" }}
          >
            <g transform={`rotate(${rotate} ${x + 32} 120)`}>
              <rect className={`pcol-brief tone-${tone}`} x={x} y={top} width="64" height={h} rx="5" />
              <rect className={`pcol-brief-bar tone-${tone}`} x={x + 9} y={top + 12} width="30" height="6" rx="3" />

              {kind === "briefs" ? (
                [0, 1, 2, 3].map((n) => (
                  <rect
                    key={n}
                    className="pcol-brief-line"
                    x={x + 9}
                    y={top + 28 + n * 10}
                    width={n === 3 ? 28 : 46}
                    height="3.5"
                    rx="1.75"
                  />
                ))
              ) : (
                <>
                  {/* an article page: a figure block, then two text columns */}
                  <rect className={`pcol-figure tone-${tone}`} x={x + 9} y={top + 26} width="46" height="18" rx="2" />
                  {[0, 1, 2].map((n) => (
                    <g key={n}>
                      <rect className="pcol-brief-line" x={x + 9} y={top + 52 + n * 9} width="21" height="3" rx="1.5" />
                      <rect className="pcol-brief-line" x={x + 34} y={top + 52 + n * 9} width="21" height="3" rx="1.5" />
                    </g>
                  ))}
                </>
              )}
            </g>
          </motion.g>
        );
      })}

      <rect className="pcol-box" x="40" y="104" width="280" height="76" rx="12" />
      {sheets.map(({ tone, tab }) => (
        <rect key={tone} className={`pcol-tab-index tone-${tone}`} x={tab} y="96" width="62" height="18" rx="5" />
      ))}
      <rect className="pcol-box-line" x="64" y="136" width="90" height="5" rx="2.5" />
      <rect className="pcol-box-line" x="64" y="150" width="60" height="5" rx="2.5" />
      <circle className="pcol-lens" cx="268" cy="146" r="14" />
      <line className="pcol-lens-handle" x1="278" y1="156" x2="290" y2="168" />
    </svg>
  );
}
