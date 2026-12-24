
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Lightbulb,
} from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";
import { withSpan } from "@/lib/content/accent";
import type { PublicationHeroText } from "@/content/pages/publications";

export default function PolicyRecommendationsHero({ text }: { text: PublicationHeroText }) {
  return (
    <section className="policy-rec-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="policy-recommendations" fallback="policy" />

      <div className="policy-rec-hero-overlay" />

      <div className="container policy-rec-hero-container">
        <motion.div
          className="policy-rec-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="policy-rec-eyebrow">
            <Lightbulb size={16} />
            <span>{text.label}</span>
          </div>

          <h1>{withSpan(text.heading)}</h1>

          <p className="policy-rec-hero-description">{text.description}</p>

          <div className="policy-rec-hero-actions">
            <a
              href="#policy-recommendation-library"
              className="primary-button"
            >
{text.primaryAction}
              <ArrowUpRight size={17} />
            </a>

            <Link
              href="/contact"
              className="policy-rec-secondary-link"
            >
{text.secondaryAction}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="policy-rec-hero-bottom">
        {text.bottom.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>
    </section>
  );
}
