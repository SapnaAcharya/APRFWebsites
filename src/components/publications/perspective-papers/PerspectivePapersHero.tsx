
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpenText,
} from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";

export default function PerspectivePapersHero() {
  return (
    <section className="perspective-hero">
      <PublicationsBreadcrumb current="Perspective Papers" />
      <HeroPhoto name="perspectives" />

      <div className="perspective-hero-overlay" />

      <div className="container perspective-hero-container">
        <motion.div
          className="perspective-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="perspective-hero-label">
            <BookOpenText size={17} />
            PERSPECTIVE PAPERS
          </span>

          <h1>
            Exploring Ideas.
            {" "}
            <br />
            <span>Understanding Perspectives.</span>
          </h1>

          <p>
            Examining important policy questions through
            analytical perspectives, critical thinking, and
            broader development considerations.
          </p>

          <div className="perspective-hero-actions">
            <Link
              href="#perspective-library"
              className="perspective-primary-btn"
            >
              Explore Papers
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="#perspective-introduction"
              className="perspective-secondary-btn"
            >
              Discover More
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>

        <div className="perspective-hero-bottom">
          <span>ANALYSIS</span>
          <span>POLICY THINKING</span>
          <span>DEVELOPMENT PERSPECTIVES</span>
        </div>
      </div>
    </section>
  );
}
