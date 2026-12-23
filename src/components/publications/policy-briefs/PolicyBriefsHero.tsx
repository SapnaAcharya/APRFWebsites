"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";
import { withSpan } from "@/lib/content/accent";
import type { PublicationHeroText } from "@/content/pages/publications";

export default function PolicyBriefsHero({ text }: { text: PublicationHeroText }) {
  return (
    <section className="policy-briefs-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="policy-briefs" fallback="policy" />

      <div className="policy-briefs-hero-overlay" />

      <div className="container policy-briefs-hero-content">
        <motion.div
          className="policy-briefs-hero-text"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="policy-briefs-eyebrow">
            <FileText size={15} />
            {text.label}
          </span>

          <h1>{withSpan(text.heading)}</h1>

          <p>{text.description}</p>

          <div className="policy-briefs-hero-actions">
            <a href="#policy-brief-library" className="primary-button">
{text.primaryAction}
              <ArrowDown size={17} />
            </a>

            <Link href="/contact" className="policy-briefs-secondary-link">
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