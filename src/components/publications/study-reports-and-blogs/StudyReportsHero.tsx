"use client";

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

export default function StudyReportsHero({ text }: { text: PublicationHeroText }) {
  return (
    <section className="study-reports-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="study-reports" fallback="updates" />

      <div className="study-reports-hero-overlay" />

      <div className="container study-reports-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="study-reports-hero-label">
            <FileText size={16} />
            {text.label}
          </span>

          <h1>{withSpan(text.heading)}</h1>

          <p>{text.description}</p>

          <div className="study-reports-hero-actions">
            <Link
              href="#study-reports-library"
              className="primary-button"
            >
{text.primaryAction}
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="#study-reports-introduction"
              className="study-reports-text-link"
            >
{text.secondaryAction}
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="study-reports-hero-bottom">
        {text.bottom.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>
    </section>
  );
}