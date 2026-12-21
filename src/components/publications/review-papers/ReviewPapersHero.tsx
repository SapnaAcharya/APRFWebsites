"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpenCheck } from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";
import { withSpan } from "@/lib/content/accent";
import type { PublicationHeroText } from "@/content/pages/publications";

export default function ReviewPapersHero({ text }: { text: PublicationHeroText }) {
  return (
    <section className="review-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="review-papers" fallback="research" />

      <div className="review-hero-overlay" />

      <div className="container review-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="review-hero-label">
            <BookOpenCheck size={16} />
            {text.label}
          </span>

          <h1>{withSpan(text.heading)}</h1>

          <p>{text.description}</p>

          <div className="review-hero-actions">
            <Link href="#review-library" className="primary-button">
{text.primaryAction}
              <ArrowUpRight size={18} />
            </Link>

            <Link href="#review-introduction" className="review-text-link">
{text.secondaryAction}
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="review-hero-bottom">
        {text.bottom.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>
    </section>
  );
}