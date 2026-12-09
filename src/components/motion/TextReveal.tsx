"use client";

import { Fragment, type CSSProperties } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE } from "./tokens";

/**
 * Text that animates in by itself, word by word, when it scrolls into view.
 * (It plays once at its own pace; it does not follow the scroll position.)
 *
 *   <TextReveal as="h2" className="section-heading"
 *     text={"Research that connects *knowledge* with action."} />
 *
 * - *asterisks*  : words to colour as accent (class "tr-accent", or accentClass)
 * - "\n"         : line break
 * - variant      : "rise"  = words slide up from behind a mask (headings)
 *                  "fade"  = words fade/blur in softly (paragraphs)
 * - delay        : seconds before it starts
 */
type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

type Props = {
  text: string;
  as?: Tag;
  className?: string;
  variant?: "rise" | "fade";
  delay?: number;
  accentClass?: string;
};


type Token = { word: string; accent: boolean } | { br: true };

/* Visually hidden but read by screen readers. Inline, so it never depends
   on a stylesheet having loaded. user-select: none keeps it out of copy and
   paste, so copied text does not come out twice. */
const SR_ONLY: CSSProperties = {
  userSelect: "none",
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
};

function tokenize(text: string): Token[] {
  const out: Token[] = [];
  let on = false;
  text.split("\n").forEach((line, li) => {
    if (li > 0) out.push({ br: true });
    line
      .split(/\s+/)
      .filter(Boolean)
      .forEach((raw) => {
        const accent = on || raw.startsWith("*");
        const stars = (raw.match(/\*/g) ?? []).length;
        if (stars % 2 === 1) on = !on;
        out.push({ word: raw.replace(/\*/g, ""), accent });
      });
  });
  return out;
}

export default function TextReveal({
  text,
  as = "p",
  className,
  variant = "rise",
  delay = 0,
  accentClass = "tr-accent",
}: Props) {
  const reduce = useReducedMotion();
  const tokens = tokenize(text);
  const plain = text.replace(/\*/g, "").replace(/\n/g, " ");
  const MotionTag = motion[as];

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: variant === "rise" ? 0.06 : 0.018,
        delayChildren: delay,
      },
    },
  };

  const word: Variants =
    variant === "rise"
      ? {
          hidden: { y: "110%" },
          show: { y: "0%", transition: { duration: 0.8, ease: EASE } },
        }
      : {
          hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
          show: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.6, ease: EASE },
          },
        };

  return (
    <MotionTag
      className={className}
      variants={container}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      {/* Screen readers read this one sentence; the animated words below
          are hidden from them (aria-label is not allowed on <p>). */}
      <span className="tr-sr" style={SR_ONLY}>{plain}</span>
      {tokens.map((t, i) =>
        "br" in t ? (
          <br key={i} />
        ) : (
          <Fragment key={i}>
            <span
              aria-hidden="true"
              className={`tr-word${variant === "rise" ? " is-masked" : ""}${t.accent ? ` ${accentClass}` : ""}`}
              style={t.accent ? undefined : { color: "inherit" }}
            >
              <motion.span
                className="tr-inner"
                variants={word}
                style={{ color: "inherit" }}
              >
                {t.word}
              </motion.span>
            </span>{" "}
          </Fragment>
        ),
      )}
    </MotionTag>
  );
}
