"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, Building2, Handshake, MessagesSquare, Users } from "lucide-react";
import Image from "next/image";

/*
 * Drawings for the Contact page:
 *   ContactPath       three cards, and under them three messages that travel
 *                  along curved lines into one drawn inquiry form, then a
 *                  button to the form. Looping motion; nothing is numbered.
 * It shows only the page's existing titles and descriptions. No numbers,
 * sequence or claims about partners: it is a decorative story of how a
 * visitor might get in touch. Everything is visible at once; with reduced
 * motion only the static drawing is shown.
 * Icons are passed by name (this is a client component used from pages).
 * Styles: .cpath-* in src/styles/pages/contact/contact-diagrams.css.
 */

const icons = {
  "book-open": BookOpen,
  building: Building2,
  handshake: Handshake,
  messages: MessagesSquare,
  users: Users,
};

export type ContactIconName = keyof typeof icons;

export interface ContactItem {
  icon: ContactIconName;
  title: string;
  description: string;
  /** optional link under the description */
  link?: { href: string; text: string };
}

function useRise() {
  const reduce = useReducedMotion();
  return (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.55, delay: i * 0.14, ease: "easeOut" as const },
        };
}

/* Story: three kinds of message all end up in the same inquiry form. The
   wide drawing lines up with the three cards above it (an equal three-column
   grid, line starts at 1/6, 3/6 and 5/6 of the width); a narrow drawing is
   used on phones where the cards are stacked. Motion is SMIL (travelling
   envelopes) plus CSS (flowing dashes, a soft pulse on the form); with
   reduced motion only the static drawing is shown. */
const COLOURS = ["var(--domain-economic, #173b52)", "var(--domain-social, #8e2852)", "var(--domain-environmental, #0b7a3e)"];

function FormSheet({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const pad = w * 0.14;
  return (
    <g className="cpath-sheet">
      <rect className="cpath-pulse" x={x} y={y} width={w} height={h} rx="10" />
      <rect className="cpath-paper" x={x} y={y} width={w} height={h} rx="10" />
      <rect className="cpath-head" x={x} y={y} width={w} height={h * 0.2} rx="10" />
      <rect className="cpath-head" x={x} y={y + h * 0.1} width={w} height={h * 0.1} />
      <rect className="cpath-line" x={x + pad} y={y + h * 0.36} width={w - pad * 2} height="5" rx="2.5" />
      <rect className="cpath-line" x={x + pad} y={y + h * 0.5} width={(w - pad * 2) * 0.7} height="5" rx="2.5" />
      <rect className="cpath-line" x={x + pad} y={y + h * 0.64} width={w - pad * 2} height="5" rx="2.5" />
      <rect className="cpath-btn" x={x + pad} y={y + h * 0.8} width={w * 0.38} height={h * 0.1} rx="4" />
    </g>
  );
}

function Envelope({ colour, paths, id, delay, still }: { colour: string; paths: string; id: string; delay: number; still: boolean }) {
  if (still) return null;
  return (
    <g style={{ color: colour }} opacity="0">
      <rect className="cpath-env" x="-10" y="-7" width="20" height="14" rx="2.5" />
      <polyline className="cpath-flap" points="-10,-7 0,1 10,-7" />
      <animateMotion dur="5s" begin={`${delay}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
        <mpath href={`#${paths}-${id}`} />
      </animateMotion>
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.88;1" dur="5s" begin={`${delay}s`} repeatCount="indefinite" />
    </g>
  );
}

function PathArt({ variant, still }: { variant: "wide" | "narrow"; still: boolean }) {
  const wide = variant === "wide";
  const d = wide
    ? ["M150 4 C150 96 450 44 450 132", "M450 4 V132", "M750 4 C750 96 450 44 450 132"]
    : ["M50 4 C50 50 150 30 150 66", "M150 4 V66", "M250 4 C250 50 150 30 150 66"];
  const dots = wide ? [150, 450, 750] : [50, 150, 250];
  const delays = [0, -1.67, -3.33];

  return (
    <svg
      className={`cpath-art is-${variant}`}
      viewBox={wide ? "0 0 900 270" : "0 0 300 160"}
      aria-hidden="true"
      focusable="false"
    >
      {d.map((p, i) => (
        <g key={p}>
          <path id={`cp-${variant}-${i}`} className="cpath-line-base" d={p} />
          <path className="cpath-flow" d={p} style={{ color: COLOURS[i] }} />
          <circle cx={dots[i]} cy="4" r="5" fill={COLOURS[i]} />
        </g>
      ))}
      {wide ? <FormSheet x={380} y={132} w={140} h={130} /> : <FormSheet x={110} y={66} w={80} h={90} />}
      {d.map((p, i) => (
        <Envelope key={p} colour={COLOURS[i]} paths={`cp-${variant}`} id={String(i)} delay={delays[i]} still={still} />
      ))}
    </svg>
  );
}

export function ContactPath({
  items,
  linkText,
  href,
  illustration,
}: {
  items: [ContactItem, ContactItem, ContactItem];
  linkText: string;
  href: string;
  illustration?: string;
}) {
  const rise = useRise();
  const reduce = useReducedMotion();

  return (
    <div className="cpath">
      <div className="cpath-cards">
        {items.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <motion.article
              key={item.title}
              className={`cpath-card is-${i}`}
              style={{ ["--door" as string]: COLOURS[i] }}
              {...rise(i)}
            >
              <span className="cpath-icon" aria-hidden="true">
                <Icon size={22} strokeWidth={1.7} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.article>
          );
        })}
      </div>

      {illustration ? <Image className="cpath-uploaded-art" src={illustration} alt="" width={1200} height={360} /> : <><PathArt variant="wide" still={!!reduce} /><PathArt variant="narrow" still={!!reduce} /></>}

      <div className="cpath-cta">
        <Link href={href} className="cpath-button">
          {linkText}
          <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}
