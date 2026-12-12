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

export default function ResearchJournalsHero() {
  return (
    <section className="research-journals-hero">
      <PublicationsBreadcrumb current="Research Journals" />
      <HeroPhoto name="research" />

      <div className="research-journals-hero-overlay" />

      <div className="container research-journals-hero-content">
        <motion.div
          className="research-journals-hero-text"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="research-journals-eyebrow">
            <BookOpen size={16} />
            APRF RESEARCH & KNOWLEDGE
          </span>

          <h1>
            Research Journals.
            <span> Knowledge Beyond Boundaries.</span>
          </h1>

          <p>
            Discover scholarly research and academic perspectives that
            contribute to understanding policy, society, the economy,
            and sustainable development.
          </p>

          <div className="research-journals-hero-actions">
            <a
              href="#research-journal-library"
              className="primary-button"
            >
              Explore Journal Collection
              <ArrowDown size={17} />
            </a>

            <Link
              href="/contact"
              className="research-journals-secondary-link"
            >
              Contact APRF
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="research-journals-hero-side"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span>ACADEMIC</span>
          <div />
          <span>RESEARCH</span>
          <div />
          <span>KNOWLEDGE</span>
        </motion.div>
      </div>

      <div className="research-journals-hero-bottom">
        <span>APEX POLICY RESEARCH FOUNDATION</span>
        <span>RESEARCH · SCHOLARSHIP · KNOWLEDGE</span>
      </div>
    </section>
  );
}