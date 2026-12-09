"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE } from "@/components/motion/tokens";

type CoverIcon =
  | "brief" | "article" | "journal" | "report" | "bulletin"
  | "recommendation" | "opinion" | "perspective" | "review" | "study";

/*
 * APRF's ten publication types (same names and pages as /publications).
 * Each becomes a small "cover" that links to its library page.
 */
const TYPES: { title: string; href: string; icon: CoverIcon }[] = [
  { title: "Policy Briefs", href: "/publications/policy-briefs", icon: "brief" },
  { title: "Research Articles", href: "/publications/research-articles", icon: "article" },
  { title: "Research Journals", href: "/publications/research-journals", icon: "journal" },
  { title: "Research Reports", href: "/publications/research-reports", icon: "report" },
  { title: "APRF Bulletin", href: "/publications/aprf-bulletin", icon: "bulletin" },
  { title: "Policy Recommendations", href: "/publications/policy-recommendations", icon: "recommendation" },
  { title: "Opinions and Views", href: "/publications/opinions-and-views", icon: "opinion" },
  { title: "Perspective Papers", href: "/publications/perspectives", icon: "perspective" },
  { title: "Review Papers", href: "/publications/review-papers", icon: "review" },
  { title: "Study Reports and Blogs", href: "/publications/study-reports-and-blogs", icon: "study" },
];

/* One icon family: 64 x 64 grid, line drawings (stroke set in home.css). */
function Icon({ name }: { name: CoverIcon }) {
  switch (name) {
    case "brief": // short document
      return <path d="M18 10 H40 L48 18 V54 H18 Z M40 10 V18 H48 M25 28 H41 M25 35 H41 M25 42 H34" />;
    case "article": // page with two columns and a headline
      return <path d="M12 10 H52 V54 H12 Z M18 18 H46 M18 26 H30 M18 32 H30 M18 38 H30 M18 44 H30 M35 26 H46 V44 H35 Z" />;
    case "journal": // bound volume with a bookmark
      return <path d="M16 10 H46 V54 H20 C 17.8 54 16 52.2 16 50 Z M16 48 C 16 45.8 17.8 44 20 44 H46 M24 10 V30 L29 26 L34 30 V10" />;
    case "report": // document with a bar chart
      return <path d="M14 8 H50 V56 H14 Z M21 46 H43 M24 46 V36 M31 46 V28 M38 46 V32 M21 18 H43" />;
    case "bulletin": // newspaper
      return <path d="M10 14 H46 V50 C 46 52.2 47.8 54 50 54 H14 C 11.8 54 10 52.2 10 50 Z M46 24 H54 V50 C 54 52.2 52.2 54 50 54 M16 22 H40 M16 30 H27 V44 H16 Z M32 30 H40 M32 37 H40 M32 44 H40" />;
    case "recommendation": // document with a tick
      return <path d="M16 8 H48 V56 H16 Z M23 18 H41 M23 25 H41 M23 41 L29 47 L42 33" />;
    case "opinion": // speech bubble with quote marks
      return <path d="M10 12 H54 V42 H28 L18 52 V42 H10 Z M22 22 V30 M22 22 H27 M34 22 V30 M34 22 H39" />;
    case "perspective": // eye
      return <path d="M6 32 C 14 19 23 14 32 14 C 41 14 50 19 58 32 C 50 45 41 50 32 50 C 23 50 14 45 6 32 Z M32 24 a8 8 0 1 1 0 16 a8 8 0 1 1 0 -16" />;
    case "review": // magnifier over a document
      return <path d="M12 8 H40 V56 H12 Z M18 18 H34 M18 25 H34 M18 32 H26 M44 30 a9 9 0 1 1 0 18 a9 9 0 1 1 0 -18 M50.5 45.5 L57 52" />;
    case "study": // notebook and pen
      return <path d="M12 10 H40 V54 H12 Z M18 10 V54 M24 20 H34 M24 27 H34 M50 10 L56 16 L40 32 L34 34 L36 28 Z" />;
  }
}

/**
 * The publication library as a shelf of covers: one per publication type.
 * Covers rise in one after another; on hover a cover lifts and tilts.
 */
export default function PublicationShelf() {
  const reduce = useReducedMotion();

  return (
    <motion.ul
      className="psh"
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
    >
      {TYPES.map((t, i) => (
        <motion.li
          key={t.href}
          variants={{
            hidden: { opacity: 0, y: 24 },
            show: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE } },
          }}
        >
          <Link href={t.href} className="psh-cover">
            <span className="psh-band">
              <span>APRF</span>
              <span>{String(i + 1).padStart(2, "0")}</span>
            </span>
            <svg viewBox="0 0 64 64" className="psh-icon" aria-hidden="true">
              <Icon name={t.icon} />
            </svg>
            <strong>{t.title}</strong>
          </Link>
        </motion.li>
      ))}
    </motion.ul>
  );
}
