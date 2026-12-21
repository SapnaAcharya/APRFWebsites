
"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";
import { withSpan } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

export default function PublicationsHero({ text }: { text: PublicationsText["overview"]["hero"] }) {
  return (
    <section className="publications-hero">
      <PublicationsBreadcrumb />
      <HeroPhoto name="library" />

      <div className="publications-hero-overlay" />

      <div className="container publications-hero-container">
        <motion.div
          className="publications-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="publications-hero-label">
            <BookOpen size={16} />
            {text.label}
          </div>

          <h1>{withSpan(text.heading)}</h1>

          <p>{text.description}</p>

          <div className="publications-hero-actions">
            <a
              href="#publication-categories"
              className="primary-button"
            >
              {text.primaryAction}
              <ArrowDown size={17} />
            </a>

            <Link
              href="/contact"
              className="publications-hero-secondary"
            >
              {text.secondaryAction}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="publications-hero-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          {text.side.map((word, i) => (
            <Fragment key={i}>
              {i > 0 && <span className="publications-caption-line" />}
              <span>{word}</span>
            </Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
