"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  BookOpenText,
  FileSearch,
  Globe2,
  Layers3,
  Lightbulb,
  MessageCircle,
  MessagesSquare,
  Network,
  Scale,
  Search,
} from "lucide-react";

/*
 * A drawn document with a plain callout for each of a page's three existing
 * parts, level with the region it describes. Each region and its callout
 * share an accent colour; no numbers, arrows or sequence. The drawing has no
 * text, values or data, so it claims nothing about any real publication.
 * Parts rise in once on scroll; with reduced motion they are simply shown.
 * Titles and descriptions are passed in by each page (the site's existing
 * wording) and are always visible.
 *   cover "paper":    a page with two pages behind it
 *   cover "bulletin": a page with a domain-colour masthead stripe and
 *                     page edges, like a newsletter
 * Styles: .ra-* and .rr-* / .rj-* in
 * src/styles/pages/publications/research-articles.css.
 */

/*
 * Icons are passed by name, not as components: this is a client component
 * and its pages are server components, which can only pass plain data.
 */
const icons = {
  "book-open": BookOpen,
  "book-open-text": BookOpenText,
  "file-search": FileSearch,
  globe: Globe2,
  layers: Layers3,
  lightbulb: Lightbulb,
  "message-circle": MessageCircle,
  "messages-square": MessagesSquare,
  network: Network,
  scale: Scale,
  search: Search,
};

export type DocIconName = keyof typeof icons;

export interface DocPart {
  title: string;
  description: string;
  /** a key of `icons` above; an unknown name shows a book */
  icon: DocIconName | (string & {});
}

const iconFor = (name: string) => icons[name as DocIconName] ?? BookOpen;

const accents = ["a", "b", "c"] as const;
const sides = ["left", "right", "left"] as const;

export default function DocAnatomy({
  parts,
  cover = "paper",
}: {
  parts: DocPart[];
  cover?: "paper" | "bulletin";
}) {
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
  const bulletin = cover === "bulletin";

  return (
    <div className="ra-anno is-three">
      {bulletin ? (
        <span className="rj-edge rr-edge" aria-hidden="true" />
      ) : (
        <>
          <span className="ra-sheet-back is-1" aria-hidden="true" />
          <span className="ra-sheet-back is-2" aria-hidden="true" />
        </>
      )}

      <div className={`ra-sheet${bulletin ? " rr-cover" : ""}`} aria-hidden="true">
        {bulletin && (
          <span className="rr-stripe">
            <i className="tone-economic" />
            <i className="tone-social" />
            <i className="tone-environmental" />
          </span>
        )}

        {parts.map(({ icon }, i) => {
          const Icon = iconFor(icon);
          return (
          <motion.div key={i} className={`ra-pg rj-perspective ra-c-${accents[i]}`} {...rise(i)}>
            {i === 0 && <i className="ra-pg-title" />}
            <Icon size={34} strokeWidth={1.6} />
            <i className="ra-pg-line" style={{ width: i === 1 ? "70%" : "54%" }} />
          </motion.div>
          );
        })}
      </div>

      {parts.map(({ title, description, icon }, i) => {
        const Icon = iconFor(icon);
        return (
        <motion.div
          key={i}
          className={`ra-callout is-${sides[i]} ra-c-${accents[i]}`}
          style={{ gridRow: i + 1 }}
          {...rise(i)}
        >
          <span className="ra-callout-art">
            <Icon size={30} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </motion.div>
        );
      })}
    </div>
  );
}
