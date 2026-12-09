"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  BookOpenText,
} from "lucide-react";

export default function ResearchArticlesHero() {
  return (
    <section className="research-articles-hero">
      <div className="research-articles-hero-overlay" />

      <div className="container research-articles-hero-content">
        <motion.div
          className="research-articles-hero-text"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Link
            href="/publications"
            className="research-articles-back"
          >
            <ArrowLeft size={15} />
            Publications
          </Link>

          <span className="research-articles-eyebrow">
            <BookOpenText size={16} />
            APRF RESEARCH & KNOWLEDGE
          </span>

          <h1>
            Research Articles.
            <span> Ideas Into Understanding.</span>
          </h1>

          <p>
            Explore research-based discussions, analytical perspectives,
            and scholarly contributions addressing important policy and
            development issues.
          </p>

          <div className="research-articles-hero-actions">
            <a
              href="#research-article-library"
              className="primary-button"
            >
              Explore Articles
              <ArrowDown size={17} />
            </a>

            <Link
              href="/contact"
              className="research-articles-secondary-link"
            >
              Contact APRF
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="research-articles-hero-side"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span>RESEARCH</span>
          <div />
          <span>ANALYSIS</span>
          <div />
          <span>KNOWLEDGE</span>
        </motion.div>
      </div>

      <div className="research-articles-hero-bottom">
        <span>APEX POLICY RESEARCH FOUNDATION</span>
        <span>RESEARCH · ANALYSIS · PERSPECTIVES</span>
      </div>
    </section>
  );
}