"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";
import { withSpan } from "@/lib/content/accent";
import type { PublicationHeroText } from "@/content/pages/publications";

export default function ResearchReportsHero({ text }: { text: PublicationHeroText }) {
  return (
    <section className="research-reports-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="research-reports" fallback="research" />

      <div className="research-reports-hero-overlay" />

      <div className="container research-reports-hero-content">
        <motion.div
          className="research-reports-hero-text"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="research-reports-eyebrow">
            <FileText size={16} />
            {text.label}
          </span>

          <h1>{withSpan(text.heading)}</h1>

          <p>{text.description}</p>

          <div className="research-reports-hero-actions">
            <a
              href="#research-report-library"
              className="primary-button"
            >
{text.primaryAction}
              <ArrowDown size={17} />
            </a>

            <Link
              href="/contact"
              className="research-reports-secondary-link"
            >
{text.secondaryAction}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="research-reports-hero-side"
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

      <div className="research-reports-hero-bottom">
        {text.bottom.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>
    </section>
  );
}