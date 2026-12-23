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
import type { PublicationHeroText } from "@/content/pages/publications";

export default function ResearchJournalsHero({ text }: { text: PublicationHeroText }) {
  return (
    <section className="research-journals-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="research-journals" fallback="research" />

      <div className="research-journals-hero-overlay" />

      <div className="container research-journals-hero-content">
        <motion.div
          className="research-journals-hero-text"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="research-journals-eyebrow">
            <BookOpen size={16} />
            {text.label}
          </span>

          <h1>{withSpan(text.heading)}</h1>

          <p>{text.description}</p>

          <div className="research-journals-hero-actions">
            <a
              href="#research-journal-library"
              className="primary-button"
            >
{text.primaryAction}
              <ArrowDown size={17} />
            </a>

            <Link
              href="/contact"
              className="research-journals-secondary-link"
            >
{text.secondaryAction}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="research-journals-hero-side"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {(text.side ?? []).map((word, i) => (
            <Fragment key={i}>
              {i > 0 && <div />}
              <span>{word}</span>
            </Fragment>
          ))}
        </motion.div>
      </div>

      <div className="research-journals-hero-bottom">
        {text.bottom.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>
    </section>
  );
}