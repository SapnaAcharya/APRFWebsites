
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpenText,
} from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";
import { withSpan } from "@/lib/content/accent";
import type { PublicationHeroText } from "@/content/pages/publications";

export default function PerspectivePapersHero({ text }: { text: PublicationHeroText }) {
  return (
    <section className="perspective-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="perspective-papers" fallback="perspectives" />

      <div className="perspective-hero-overlay" />

      <div className="container perspective-hero-container">
        <motion.div
          className="perspective-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="perspective-hero-label">
            <BookOpenText size={17} />
            {text.label}
          </span>

          <h1>{withSpan(text.heading)}</h1>

          <p>{text.description}</p>

          <div className="perspective-hero-actions">
            <Link
              href="#perspective-library"
              className="perspective-primary-btn"
            >
{text.primaryAction}
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="#perspective-introduction"
              className="perspective-secondary-btn"
            >
{text.secondaryAction}
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>

        <div className="perspective-hero-bottom">
          {text.bottom.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
