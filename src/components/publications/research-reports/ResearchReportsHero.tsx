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

export default function ResearchReportsHero() {
  return (
    <section className="research-reports-hero">
      <PublicationsBreadcrumb current="Research Reports" />
      <HeroPhoto name="research" />

      <div className="research-reports-hero-overlay" />

      <div className="container research-reports-hero-content">
        <motion.div
          className="research-reports-hero-text"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="research-reports-eyebrow">
            <FileText size={16} />
            APRF RESEARCH & KNOWLEDGE
          </span>

          <h1>
            Research Reports.
            <span> Evidence for Better Understanding.</span>
          </h1>

          <p>
            Explore comprehensive research documents, analytical
            perspectives, and knowledge resources addressing important
            policy and development issues.
          </p>

          <div className="research-reports-hero-actions">
            <a
              href="#research-report-library"
              className="primary-button"
            >
              Explore Reports
              <ArrowDown size={17} />
            </a>

            <Link
              href="/contact"
              className="research-reports-secondary-link"
            >
              Contact APRF
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="research-reports-hero-side"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span>RESEARCH</span>
          <div />
          <span>DOCUMENTATION</span>
          <div />
          <span>INSIGHTS</span>
        </motion.div>
      </div>

      <div className="research-reports-hero-bottom">
        <span>APEX POLICY RESEARCH FOUNDATION</span>
        <span>RESEARCH · EVIDENCE · KNOWLEDGE</span>
      </div>
    </section>
  );
}