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

export default function StudyReportsHero() {
  return (
    <section className="study-reports-hero">
      <PublicationsBreadcrumb current="Study Reports and Blogs" />
      <HeroPhoto name="updates" />

      <div className="study-reports-hero-overlay" />

      <div className="container study-reports-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="study-reports-hero-label">
            <FileText size={16} />
            APRF PUBLICATIONS
          </span>

          <h1>
            Research That Informs.
            {" "}
            <br />
            <span>Ideas That Connect.</span>
          </h1>

          <p>
            Explore research studies, analytical reports, and accessible
            discussions on the policy issues shaping development.
          </p>

          <div className="study-reports-hero-actions">
            <Link
              href="#study-reports-library"
              className="primary-button"
            >
              Explore Publications
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="#study-reports-introduction"
              className="study-reports-text-link"
            >
              Discover More
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="study-reports-hero-bottom">
        <span>Study Reports and Blogs</span>
        <span>Research · Analysis · Perspectives</span>
      </div>
    </section>
  );
}