
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Leaf,
} from "lucide-react";

export default function EnvironmentalPolicyHero() {
  const scrollToOverview = () => {
    document
      .getElementById("environmental-overview")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="environmental-hero">
      <div className="environmental-hero-background" />
      <div className="environmental-hero-overlay" />

      <div className="container environmental-hero-container">
        <motion.div
          className="environmental-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="environmental-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/research">Research</Link>
            <span>/</span>
            <span>Environmental Policy</span>
          </div>

          <div className="environmental-hero-label">
            <Leaf size={17} />
            <span>ENVIRONMENTAL POLICY RESEARCH</span>
          </div>

          <h1>
            Protecting Our Environment.
            <br />
            <span>Shaping a Sustainable</span>
            <br />
            Future.
          </h1>

          <p className="environmental-hero-description">
            Exploring environmental policies and approaches
            that address climate action, support a green
            economy, and strengthen pollution control and
            waste management.
          </p>

          <div className="environmental-hero-actions">
            <button
              type="button"
              className="environmental-hero-primary"
              onClick={scrollToOverview}
            >
              Explore Environmental Research
              <ArrowDown size={18} />
            </button>

            <Link
              href="/contact"
              className="environmental-hero-secondary"
            >
              Connect With APRF
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="environmental-hero-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div>
            <span className="environmental-hero-bottom-label">
              RESEARCH PERSPECTIVE
            </span>

            <span className="environmental-hero-bottom-text">
              ENVIRONMENT. POLICY. SUSTAINABILITY.
            </span>
          </div>

          <span className="environmental-hero-scroll">
            SCROLL TO EXPLORE
            <ArrowDown size={15} />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
