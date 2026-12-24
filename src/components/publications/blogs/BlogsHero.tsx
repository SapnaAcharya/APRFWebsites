"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MessageSquareText } from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";
import { withSpan } from "@/lib/content/accent";
import type { PublicationHeroText } from "@/content/pages/publications";

/*
 * Blogs banner, built like the Policy Briefs banner (same classes and
 * layout). The photo is Admin → Publications → Page banners, falling back to
 * the shared "updates" banner.
 */
export default function BlogsHero({ text, primaryHref = "#blog-library", secondaryHref = "/contact" }: { text: PublicationHeroText; primaryHref?: string; secondaryHref?: string }) {
  return (
    <section className="policy-briefs-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="blogs" fallback="updates" />

      <div className="policy-briefs-hero-overlay" />

      <div className="container policy-briefs-hero-content">
        <motion.div
          className="policy-briefs-hero-text"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="policy-briefs-eyebrow">
            <MessageSquareText size={15} />
            {text.label}
          </span>

          <h1>{withSpan(text.heading)}</h1>

          <p>{text.description}</p>

          <div className="policy-briefs-hero-actions">
            <Link href={primaryHref} className="primary-button">
              {text.primaryAction}
              <ArrowDown size={17} />
            </Link>

            <Link href={secondaryHref} className="policy-briefs-secondary-link">
              {text.secondaryAction}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="policy-briefs-hero-note"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {(text.side ?? []).map((word, i) => (
            <Fragment key={i}>
              {i > 0 && <span className="policy-briefs-note-line" />}
              <span>{word}</span>
            </Fragment>
          ))}
        </motion.div>
      </div>

      <div className="policy-briefs-hero-bottom">
        {text.bottom.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>
    </section>
  );
}
