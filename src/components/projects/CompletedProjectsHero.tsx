
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

export default function CompletedProjectsHero() {
  return (
    <section className="completed-hero">
      <div className="completed-hero-overlay" />

      <div className="container completed-hero-container">
        <motion.div
          className="completed-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="completed-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/projects">Projects</Link>
            <span>/</span>
            <span>Completed Projects</span>
          </div>

          <div className="completed-hero-label">
            <CheckCircle2 size={16} />
            COMPLETED RESEARCH INITIATIVES
          </div>

          <h1>
            Research Completed.
            <span>Knowledge That Matters.</span>
          </h1>

          <p>
            Explore the completed research projects and initiatives of
            Apex Policy Research Foundation, including their documented
            work and contributions to policy understanding.
          </p>

          <div className="completed-hero-actions">
            <a href="#completed-project-list" className="primary-button">
              Explore Completed Work
              <ArrowDown size={17} />
            </a>

            <Link href="/contact" className="completed-hero-secondary">
              Connect With Us
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="completed-hero-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <span>RESEARCH</span>
          <span className="completed-caption-line" />
          <span>KNOWLEDGE</span>
          <span className="completed-caption-line" />
          <span>CONTRIBUTION</span>
        </motion.div>
      </div>
    </section>
  );
}
