
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";

export default function EconomicPolicyHero() {
  const scrollToOverview = () => {
    document.getElementById("economic-overview")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="economic-hero">
      {/* Background image */}
      <div className="economic-hero-background" />

      {/* Overlay */}
      <div className="economic-hero-overlay" />

      {/* Decorative elements */}
      <div className="economic-hero-grid" aria-hidden="true" />
      <div className="economic-hero-glow" aria-hidden="true" />

      <div className="container economic-hero-container">
        <div className="economic-hero-content">
          {/* Breadcrumb */}
          <motion.div
            className="economic-hero-breadcrumb"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/policy-research">Policy Research</Link>
            <span>/</span>
            <span className="current">Economic Policy</span>
          </motion.div>

          {/* Label */}
          <motion.div
            className="economic-hero-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <span className="economic-hero-label-line" />
            <TrendingUp size={16} />
            ECONOMIC POLICY RESEARCH
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            Understanding
            <br />
            Nepal&apos;s Economy.
            <br />
            <span>Shaping Its Future.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="economic-hero-description"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Exploring the economic policies, institutions and emerging
            opportunities that influence Nepal&apos;s development through
            evidence-based research and informed policy perspectives.
          </motion.p>

          {/* Actions */}
          <motion.div
            className="economic-hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
          >
            <button
              type="button"
              className="economic-hero-primary"
              onClick={scrollToOverview}
            >
              Explore Economic Research
              <ArrowDown size={17} />
            </button>

            <Link
              href="/contact"
              className="economic-hero-secondary"
            >
              Connect With APRF
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        </div>

        {/* Bottom information */}
        <motion.div
          className="economic-hero-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="economic-hero-bottom-left">
            <span className="economic-hero-bottom-indicator" />
            <span>ECONOMIC DEVELOPMENT PERSPECTIVE</span>
          </div>

          <span className="economic-hero-bottom-right">
            EVIDENCE. POLICY. DEVELOPMENT.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
