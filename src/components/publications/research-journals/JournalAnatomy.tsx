"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Lightbulb } from "lucide-react";

/*
 * A drawn journal volume with a plain callout for each of the three
 * existing parts, level with the region it describes. Each region and its
 * callout share an accent colour; no numbers, arrows or sequence. The
 * drawing has no volume, issue, year or other text, so it implies nothing
 * about peer review or indexing. Parts rise in once on scroll; with reduced
 * motion they are simply shown. Titles and descriptions are the page's
 * existing wording, always visible.
 * Styles: .ra-* and .rj-* in src/styles/pages/publications/research-articles.css.
 */

type PartId = "contrib" | "perspective" | "innovation";

function MiniArt({ id }: { id: PartId }) {
  return (
    <svg className="ra-mini" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {id === "contrib" && (
        <>
          <rect className="ra-mini-soft" x="6" y="8" width="26" height="34" rx="3" transform="rotate(-8 19 25)" />
          <rect className="ra-mini-soft" x="14" y="6" width="26" height="34" rx="3" transform="rotate(4 27 23)" />
          <rect className="ra-mini-fill" x="6" y="42" width="52" height="14" rx="3" />
          <rect className="ra-mini-band" x="12" y="47" width="22" height="4" rx="2" />
        </>
      )}
      {id === "perspective" && (
        <>
          <path className="ra-mini-fill" d="M32 12 L58 24 L32 36 L6 24 Z" />
          <path className="ra-mini-stroke" d="M16 31 V42 C16 47 48 47 48 42 V31" />
          <path className="ra-mini-stroke" d="M58 24 V40" />
          <circle className="ra-mini-fill" cx="58" cy="43" r="2.5" />
        </>
      )}
      {id === "innovation" && (
        <>
          <path className="ra-mini-soft" d="M32 8 a15 15 0 0 1 8 27.700 V42 H24 V35.700 A15 15 0 0 1 32 8 Z" />
          <path className="ra-mini-stroke" d="M25 48 H39 M27 54 H37" />
          <path className="ra-mini-stroke" d="M32 2 V4 M10 14 L12 15.500 M54 14 L52 15.500 M4 30 H6 M58 30 H60" />
        </>
      )}
    </svg>
  );
}

const parts: { id: PartId; side: "left" | "right"; title: string; description: string }[] = [
  {
    id: "contrib",
    side: "left",
    title: "Research Contributions",
    description:
      "A space for presenting scholarly work, research discussions, and contributions to knowledge across relevant disciplines.",
  },
  {
    id: "perspective",
    side: "right",
    title: "Academic Perspectives",
    description:
      "Connecting academic thinking with important economic, social, environmental, and development-related questions.",
  },
  {
    id: "innovation",
    side: "left",
    title: "Knowledge and Innovation",
    description:
      "Encouraging the exchange of ideas and research perspectives that can inform wider policy and development discussions.",
  },
];

export default function JournalAnatomy() {
  const reduce = useReducedMotion();
  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.6, delay: i * 0.18, ease: "easeOut" as const },
        };

  return (
    <div className="ra-anno is-three">
      {/* page edges, to show the journal has thickness */}
      <span className="rj-edge" aria-hidden="true" />

      <div className="ra-sheet rj-cover" aria-hidden="true">
        <span className="rj-spine" />

        <motion.div className="ra-pg ra-c-contrib" {...rise(0)}>
          <i className="ra-pg-title" />
          <span className="rj-papers">
            <i />
            <i />
            <i />
          </span>
        </motion.div>

        <motion.div className="ra-pg ra-c-perspective rj-perspective" {...rise(1)}>
          <BookOpen size={34} strokeWidth={1.6} />
          <span className="rj-dots">
            <i className="tone-economic" />
            <i className="tone-social" />
            <i className="tone-environmental" />
          </span>
        </motion.div>

        <motion.div className="ra-pg ra-c-innovation rj-innovation" {...rise(2)}>
          <Lightbulb size={34} strokeWidth={1.6} />
          <i className="ra-pg-line" style={{ width: "62%" }} />
          <i className="ra-pg-line" style={{ width: "44%" }} />
        </motion.div>
      </div>

      {parts.map(({ id, side, title, description }, i) => (
        <motion.div
          key={id}
          className={`ra-callout is-${side} ra-c-${id}`}
          style={{ gridRow: i + 1 }}
          {...rise(i)}
        >
          <span className="ra-callout-art">
            <MiniArt id={id} />
          </span>
          <div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
