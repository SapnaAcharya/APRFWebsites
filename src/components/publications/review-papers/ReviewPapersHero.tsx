"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpenCheck } from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";

export default function ReviewPapersHero() {
  return (
    <section className="review-hero">
      <PublicationsBreadcrumb current="Review Papers" />
      <HeroPhoto name="research" />

      <div className="review-hero-overlay" />

      <div className="container review-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="review-hero-label">
            <BookOpenCheck size={16} />
            APRF PUBLICATIONS
          </span>

          <h1>
            Understanding Research.
            {" "}
            <br />
            <span>Connecting Knowledge.</span>
          </h1>

          <p>
            Exploring existing research, bringing evidence together, and
            developing a broader understanding of important policy issues.
          </p>

          <div className="review-hero-actions">
            <Link href="#review-library" className="primary-button">
              Explore Review Papers
              <ArrowUpRight size={18} />
            </Link>

            <Link href="#review-introduction" className="review-text-link">
              Discover More
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="review-hero-bottom">
        <span>Research Publications</span>
        <span>Evidence · Knowledge · Understanding</span>
      </div>
    </section>
  );
}