"use client";

import { motion, useReducedMotion } from "framer-motion";

/*
 * The annotated research-article page: a drawn article (with two pages
 * behind it) and a plain callout for each part it may contain, level with
 * that part. Each part and its callout share one accent colour; no numbers,
 * arrows or sequence. The drawing has no text, values or data, and every
 * title and description is visible. The parts draw in once when scrolled
 * into view; with reduced motion they are simply shown.
 * Wording is illustrative and pending APRF approval; APRF has not set one
 * required article format.
 * Styles: .ra-* in src/styles/pages/publications/research-articles.css.
 */

type PartId = "question" | "data" | "evidence" | "finding";

/* a small drawing of each part (64 x 64), in the part's accent colour */
function MiniArt({ id }: { id: PartId }) {
  return (
    <svg className="ra-mini" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {id === "question" && (
        <>
          <rect className="ra-mini-soft" x="8" y="10" width="48" height="44" rx="10" />
          <path className="ra-mini-stroke" d="M25 28 a7 7 0 1 1 10 6.3 c-2.5 1.3-3 2.6-3 5" />
          <circle className="ra-mini-fill" cx="32" cy="45" r="2.6" />
        </>
      )}
      {id === "data" && (
        <>
          <rect className="ra-mini-soft" x="8" y="10" width="40" height="30" rx="4" />
          <path className="ra-mini-stroke" d="M8 20 H48 M8 30 H48 M21 10 V40 M35 10 V40" />
          <path className="ra-mini-fill" d="M40 44 H58 L51.5 52 V58 L46.5 55 V52 Z" />
        </>
      )}
      {id === "evidence" && (
        <>
          <rect className="ra-mini-soft" x="8" y="10" width="44" height="40" rx="5" />
          <rect className="ra-mini-fill" x="14" y="32" width="7" height="12" rx="1.5" />
          <rect className="ra-mini-fill" x="25" y="24" width="7" height="20" rx="1.5" />
          <rect className="ra-mini-fill" x="36" y="28" width="7" height="16" rx="1.5" />
          <circle className="ra-mini-lens" cx="46" cy="44" r="9" />
          <path className="ra-mini-stroke is-thick" d="M52.5 50.5 L59 57" />
        </>
      )}
      {id === "finding" && (
        <>
          <rect className="ra-mini-soft" x="12" y="8" width="38" height="48" rx="4" />
          <rect className="ra-mini-fill" x="18" y="16" width="26" height="5" rx="2.5" />
          <rect className="ra-mini-band" x="16" y="28" width="30" height="12" rx="3" />
          <rect className="ra-mini-fill is-faint" x="18" y="46" width="22" height="3.5" rx="1.75" />
          <path className="ra-mini-stroke" d="M54 12 v8 M50 16 h8 M56 26 l4 -4" />
        </>
      )}
    </svg>
  );
}

const parts: {
  id: PartId;
  side: "left" | "right";
  title: string;
  description: string;
}[] = [
  {
    id: "question",
    side: "left",
    title: "Research question",
    description:
      "May frame a question or issue connected to economic, social, or environmental development.",
  },
  {
    id: "data",
    side: "left",
    title: "Approach and data",
    description:
      "May describe the structured inquiry: the sources, information, and methods used.",
  },
  {
    id: "evidence",
    side: "right",
    title: "Evidence and analysis",
    description:
      "May present research-based evidence and analysis to help readers understand a complex issue.",
  },
  {
    id: "finding",
    side: "right",
    title: "Findings",
    description: "May bring analysis together as findings or insights for discussion.",
  },
];

export default function ArticleAnatomy() {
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
    <div className="ra-anno">
      <span className="ra-sheet-back is-1" aria-hidden="true" />
      <span className="ra-sheet-back is-2" aria-hidden="true" />

      <div className="ra-sheet" aria-hidden="true">
        <motion.div className="ra-pg ra-c-question" {...rise(0)}>
          <i className="ra-pg-title" />
          <i className="ra-pg-line" style={{ width: "46%" }} />
        </motion.div>

        <motion.div className="ra-pg ra-c-data" {...rise(1)}>
          <span className="ra-pg-table">
            {Array.from({ length: 9 }, (_, i) => (
              <b key={i} />
            ))}
          </span>
        </motion.div>

        <motion.div className="ra-pg ra-c-evidence" {...rise(2)}>
          <span className="ra-pg-figure">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="ra-pg-cols">
            {[0, 1].map((c) => (
              <span key={c}>
                {[100, 88, 100, 70].map((w, i) => (
                  <i key={i} className="ra-pg-line" style={{ width: `${w}%` }} />
                ))}
              </span>
            ))}
          </span>
        </motion.div>

        <motion.div className="ra-pg ra-pg-finding ra-c-finding" {...rise(3)}>
          <i className="ra-pg-mark" />
          <i className="ra-pg-line is-key" style={{ width: "80%" }} />
          <i className="ra-pg-line is-key" style={{ width: "56%" }} />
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
