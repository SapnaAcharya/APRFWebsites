"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DURATION, EASE, STAGGER } from "@/components/motion/tokens";

type Art = "projects" | "events" | "team" | "advisory";

/*
 * Doors into the rest of the site, each with a small animated picture.
 * Titles and links match the site navigation (Navbar.tsx).
 */
const TILES: { title: string; art: Art; links: { label: string; href: string }[] }[] = [
  {
    title: "Projects",
    art: "projects",
    links: [
      { label: "Ongoing Projects", href: "/projects/ongoing" },
      { label: "Completed Projects", href: "/projects/completed" },
    ],
  },
  {
    title: "Events",
    art: "events",
    links: [
      { label: "Upcoming Events", href: "/events/upcoming" },
      { label: "Past Events", href: "/events/past" },
    ],
  },
  {
    title: "Team of Experts",
    art: "team",
    links: [{ label: "Meet the team", href: "/about/team" }],
  },
  {
    title: "Advisory Board",
    art: "advisory",
    links: [{ label: "Meet the board", href: "/about/advisory-board" }],
  },
];

/* 120 x 80 pictures. Parts with an "ex-a-*" class animate (home.css). */
function Picture({ art }: { art: Art }) {
  switch (art) {
    case "projects": // a timeline: project bars growing along weeks
      return (
        <>
          <path d="M14 66 H106 M14 14 V66" className="ex-axis" />
          <rect x="20" y="20" width="44" height="9" rx="4.5" className="ex-a-bar" />
          <rect x="38" y="35" width="52" height="9" rx="4.5" className="ex-a-bar is-2" />
          <rect x="28" y="50" width="34" height="9" rx="4.5" className="ex-a-bar is-3" />
        </>
      );
    case "events": // a calendar with one date marked
      return (
        <>
          <rect x="32" y="12" width="56" height="56" rx="6" className="ex-line" />
          <path d="M32 26 H88 M46 8 V16 M74 8 V16" className="ex-line" />
          {[0, 1, 2, 3].map((c) =>
            [0, 1, 2].map((r) => (
              <circle key={`${c}${r}`} cx={42 + c * 12} cy={37 + r * 11} r="1.8" className="ex-day" />
            )),
          )}
          <circle cx="66" cy="48" r="7" className="ex-a-mark" />
        </>
      );
    case "team": // three experts
      return (
        <>
          {[30, 60, 90].map((x, i) => (
            <g key={x} className={`ex-a-person is-${i + 1}`}>
              <circle cx={x} cy="30" r="9" className="ex-line" />
              <path d={`M${x - 15} 66 C ${x - 15} 52 ${x - 8} 45 ${x} 45 C ${x + 8} 45 ${x + 15} 52 ${x + 15} 66`} className="ex-line" />
            </g>
          ))}
        </>
      );
    case "advisory": // a round table with advisors around it
      return (
        <>
          <ellipse cx="60" cy="50" rx="30" ry="10" className="ex-line" />
          {[
            [24, 32], [44, 22], [76, 22], [96, 32],
          ].map(([x, y], i) => (
            <circle key={x} cx={x} cy={y} r="7" className={`ex-line ex-a-seat is-${i + 1}`} />
          ))}
          <path d="M60 8 L62.6 13.4 L68.5 14.2 L64.2 18.3 L65.3 24.2 L60 21.4 L54.7 24.2 L55.8 18.3 L51.5 14.2 L57.4 13.4 Z" className="ex-a-star" />
        </>
      );
  }
}

/**
 * "Explore APRF": projects, events, team and advisory board as four picture
 * tiles. Each picture plays once when the grid comes into view and again on
 * hover.
 */
export default function ExploreAPRF() {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);

  return (
    <motion.ul
      className={`ex-grid${inView ? " is-in" : ""}`}
      onViewportEnter={() => setInView(true)}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {TILES.map((t, i) => (
        <motion.li
          key={t.title}
          className={`ex-tile ex-${t.art}`}
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: DURATION.base, delay: i * STAGGER, ease: EASE },
            },
          }}
        >
          <svg viewBox="0 0 120 80" className="ex-art" aria-hidden="true">
            <Picture art={t.art} />
          </svg>
          <h3>{t.title}</h3>
          <ul className="ex-links">
            {t.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  {l.label} <ArrowUpRight size={15} />
                </Link>
              </li>
            ))}
          </ul>
        </motion.li>
      ))}
    </motion.ul>
  );
}
