"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FolderOpen } from "lucide-react";

/*
 * A drawn research report with a plain callout for each of the three
 * existing parts, level with the region it describes. Each region and its
 * callout share an accent colour; no numbers, arrows or sequence. The
 * drawing has no text, values or data (the chart is an outline), so it
 * claims nothing about any real report. Parts rise in once on scroll; with
 * reduced motion they are simply shown. Titles and descriptions are the
 * page's existing wording, always visible.
 * Styles: .ra-* and .rr-* in src/styles/pages/publications/research-articles.css.
 */

type PartId = "depth" | "analysis" | "resource";

function MiniArt({ id }: { id: PartId }) {
  return (
    <svg className="ra-mini" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {id === "depth" && (
        <>
          <rect className="ra-mini-soft" x="10" y="10" width="34" height="42" rx="3" />
          <rect className="ra-mini-soft" x="16" y="6" width="34" height="42" rx="3" />
          <circle className="ra-mini-lens" cx="40" cy="38" r="12" />
          <path className="ra-mini-stroke is-thick" d="M49 47 L58 56" />
        </>
      )}
      {id === "analysis" && (
        <>
          <path className="ra-mini-stroke" d="M10 8 V54 H56" />
          <rect className="ra-mini-fill" x="16" y="34" width="8" height="20" rx="1.5" />
          <rect className="ra-mini-fill" x="28" y="24" width="8" height="30" rx="1.5" />
          <rect className="ra-mini-fill" x="40" y="30" width="8" height="24" rx="1.5" />
          <path className="ra-mini-stroke" d="M14 28 L30 16 L44 22 L56 10" />
        </>
      )}
      {id === "resource" && (
        <>
          <path className="ra-mini-soft" d="M6 20 H24 L30 26 H58 V54 H6 Z" />
          <path className="ra-mini-fill" d="M6 30 H58 V54 H6 Z" opacity="0.85" />
          <rect className="ra-mini-band" x="14" y="38" width="22" height="4" rx="2" />
        </>
      )}
    </svg>
  );
}

const parts: { id: PartId; side: "left" | "right"; title: string; description: string }[] = [
  {
    id: "depth",
    side: "left",
    title: "In-Depth Research",
    description:
      "Comprehensive examination of relevant questions and challenges across different areas of policy and development.",
  },
  {
    id: "analysis",
    side: "right",
    title: "Analysis and Evidence",
    description:
      "Organized research findings, analysis, and supporting evidence to help readers understand complex issues.",
  },
  {
    id: "resource",
    side: "left",
    title: "Knowledge Resources",
    description:
      "Structured research documents that make information and perspectives accessible to institutions, researchers, and interested readers.",
  },
];

export default function ReportAnatomy() {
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
      {/* the thickness of a longer document */}
      <span className="rj-edge rr-edge" aria-hidden="true" />

      <div className="ra-sheet rr-cover" aria-hidden="true">
        <span className="rr-stripe">
          <i className="tone-economic" />
          <i className="tone-social" />
          <i className="tone-environmental" />
        </span>

        <motion.div className="ra-pg ra-c-depth" {...rise(0)}>
          <i className="ra-pg-title" />
          <i className="ra-pg-line" style={{ width: "88%" }} />
          <i className="ra-pg-line" style={{ width: "64%" }} />
        </motion.div>

        <motion.div className="ra-pg ra-c-analysis" {...rise(1)}>
          <span className="ra-pg-figure">
            <i />
            <i />
            <i />
            <i />
          </span>
        </motion.div>

        <motion.div className="ra-pg ra-c-resource rj-perspective" {...rise(2)}>
          <FolderOpen size={34} strokeWidth={1.6} />
          <i className="ra-pg-line" style={{ width: "58%" }} />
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
