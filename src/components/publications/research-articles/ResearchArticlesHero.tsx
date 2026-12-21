"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpenText,
} from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import TypeCover from "@/components/publications/graphics/TypeCover";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";
import { withSpan } from "@/lib/content/accent";
import type { PublicationHeroText } from "@/content/pages/publications";

export default function ResearchArticlesHero({ text }: { text: PublicationHeroText }) {
  return (
    <section className="research-articles-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="research-articles" fallback="research" />

      <div className="research-articles-hero-overlay" />

      <div className="container research-articles-hero-content">
        <motion.div
          className="research-articles-hero-text"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="research-articles-eyebrow">
            <BookOpenText size={16} />
            {text.label}
          </span>

          <h1>{withSpan(text.heading)}</h1>

          <p>{text.description}</p>

          <div className="research-articles-hero-actions">
            <a
              href="#research-article-library"
              className="primary-button"
            >
{text.primaryAction}
              <ArrowDown size={17} />
            </a>

            <Link
              href="/contact"
              className="research-articles-secondary-link"
            >
{text.secondaryAction}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="research-articles-hero-side"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="ra-hero-stack fam-research" aria-hidden="true">
            <TypeCover shape="article" className="ra-hero-page is-back" />
            <TypeCover shape="article" className="ra-hero-page is-mid" />
            <TypeCover shape="article" className="ra-hero-page is-front" />
          </div>
          <div className="ra-hero-bands" aria-hidden="true">
            <i className="tone-economic" />
            <i className="tone-social" />
            <i className="tone-environmental" />
          </div>
        </motion.div>
      </div>

      <div className="research-articles-hero-bottom">
        {text.bottom.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>
    </section>
  );
}