
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FolderKanban } from "lucide-react";

export default function OngoingProjectsHero() {
  return (
    <section className="ongoing-hero">
      <div className="ongoing-hero-overlay" />

      <div className="container ongoing-hero-container">
        <motion.div
          className="ongoing-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="ongoing-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/projects">Projects</Link>
            <span>/</span>
            <span>Ongoing Projects</span>
          </div>

          <div className="ongoing-hero-label">
            <FolderKanban size={16} />
            CURRENT RESEARCH INITIATIVES
          </div>

          <h1>
            Research in Progress.
            <span>Ideas Into Action.</span>
          </h1>

          <p>
            Explore the ongoing research projects and initiatives of Apex
            Policy Research Foundation, as they contribute to policy
            understanding and sustainable development.
          </p>

          <div className="ongoing-hero-actions">
            <a href="#ongoing-project-list" className="primary-button">
              Explore Projects
              <ArrowDown size={17} />
            </a>

            <Link href="/contact" className="ongoing-hero-secondary">
              Connect With Us
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="ongoing-hero-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <span>RESEARCH</span>
          <span className="ongoing-caption-line" />
          <span>POLICY</span>
          <span className="ongoing-caption-line" />
          <span>PROGRESS</span>
        </motion.div>
      </div>
    </section>
  );
}
