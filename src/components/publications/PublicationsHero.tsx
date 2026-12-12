
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";

export default function PublicationsHero() {
  return (
    <section className="publications-hero">
      <PublicationsBreadcrumb />
      <HeroPhoto name="library" />

      <div className="publications-hero-overlay" />

      <div className="container publications-hero-container">
        <motion.div
          className="publications-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="publications-hero-label">
            <BookOpen size={16} />
            RESEARCH AND KNOWLEDGE
          </div>

          <h1>
            Ideas, Evidence.
            <span>Knowledge for Progress.</span>
          </h1>

          <p>
            Explore the research publications and knowledge resources
            of Apex Policy Research Foundation, covering policy issues,
            development priorities, and emerging perspectives.
          </p>

          <div className="publications-hero-actions">
            <a
              href="#publication-categories"
              className="primary-button"
            >
              Explore Publications
              <ArrowDown size={17} />
            </a>

            <Link
              href="/contact"
              className="publications-hero-secondary"
            >
              Contact APRF
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="publications-hero-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <span>RESEARCH</span>
          <span className="publications-caption-line" />
          <span>INSIGHTS</span>
          <span className="publications-caption-line" />
          <span>KNOWLEDGE</span>
        </motion.div>
      </div>
    </section>
  );
}
