
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Newspaper } from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import TypeCover from "@/components/publications/graphics/TypeCover";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";
import { withSpan } from "@/lib/content/accent";
import type { PublicationHeroText } from "@/content/pages/publications";

export default function APRFBulletinHero({ text }: { text: PublicationHeroText }) {
  return (
    <section className="aprf-bulletin-hero">
      <PublicationsBreadcrumb current={text.breadcrumb} />
      <HeroPhoto name="aprf-bulletin" fallback="updates" />

      <div className="aprf-bulletin-hero-overlay" />

      <div className="container aprf-bulletin-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="aprf-bulletin-hero-text"
        >
          <span className="aprf-bulletin-eyebrow">
            <Newspaper size={15} />
            {text.label}
          </span>

          <h1>{withSpan(text.heading)}</h1>

          <p className="aprf-bulletin-hero-description">{text.description}</p>

          <div className="aprf-bulletin-hero-actions">
            <a href="#latest-bulletin" className="primary-button">
              {text.primaryAction} <ArrowUpRight size={17} />
            </a>

            <a href="#bulletin-archive" className="text-button">
              {text.secondaryAction} <ArrowDown size={16} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="aprf-bulletin-hero-side"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          aria-hidden="true"
        >
          <div className="ra-hero-stack fam-updates">
            <TypeCover shape="bulletin" className="ra-hero-page is-back" />
            <TypeCover shape="bulletin" className="ra-hero-page is-mid" />
            <TypeCover shape="bulletin" className="ra-hero-page is-front" />
          </div>
          <div className="ra-hero-bands">
            <i className="tone-economic" />
            <i className="tone-social" />
            <i className="tone-environmental" />
          </div>
        </motion.div>
      </div>

      <div className="aprf-bulletin-hero-bottom">
        {text.bottom.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>
    </section>
  );
}
