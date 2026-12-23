
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MessageSquareQuote } from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";
import { withSpan } from "@/lib/content/accent";
import type { PublicationHeroText } from "@/content/pages/publications";

export default function OpinionsViewsHero({ text }: { text: PublicationHeroText }) {
  return (
    <section className="opinions-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="opinions-and-views" fallback="perspectives" />

      <div className="opinions-hero-overlay" />

      <div className="container opinions-hero-container">
        <motion.div
          className="opinions-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="opinions-hero-label">
            <MessageSquareQuote size={16} />
            {text.label}
          </span>

          <h1>{withSpan(text.heading)}</h1>

          <p>{text.description}</p>

          <div className="opinions-hero-actions">
            <Link href="#opinion-library" className="opinions-primary-btn">
{text.primaryAction}
              <ArrowUpRight size={18} />
            </Link>

            <Link href="#opinions-introduction" className="opinions-text-btn">
{text.secondaryAction}
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>

        <div className="opinions-hero-bottom">
          {text.bottom.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
