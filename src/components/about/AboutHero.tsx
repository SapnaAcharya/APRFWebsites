"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero-background" />
      <div className="about-hero-overlay" />

      <div className="container about-hero-container">
        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <span className="about-eyebrow">
            <span className="about-eyebrow-line" />
            ABOUT APEX POLICY RESEARCH FOUNDATION
          </span>

          <span className="about-small-label">INTRODUCTION</span>

          <h1>
            Bridging Research
            <br />
            and <span>Real-World Policy.</span>
          </h1>

          <p className="about-hero-description">
            The Apex Policy Research Foundation (APRF) is an independent,
            research-driven think tank committed to resolving the most
            pressing economic, social, and environmental challenges facing
            the world. By bridging the critical gap between rigorous
            empirical analysis and real-world application, we empower
            decision-makers, community leaders, and institutions in Nepal
            and beyond with the evidence-based research and actionable
            insights to shape innovative policies.
          </p>

          <p className="about-hero-description">
            Our work is driven by a core commitment to evidence,
            innovation, and sustainability. APRF adopts an
            interdisciplinary approach that combines applied research,
            high-level expert consulting, and collaborative policy
            dialogues to formulate impactful policies.
          </p>

          <Link href="/policy-research" className="about-primary-button">
            Explore Our Research
            <ArrowRight size={17} />
          </Link>
        </motion.div>
      </div>

      <div className="about-hero-location">
        NEPAL &middot; RESEARCH &middot; POLICY &middot; IMPACT
      </div>

      <div className="about-hero-bottom">
        <span />
        <p>VISION, MISSION, VALUES &amp; OBJECTIVES</p>
        <span />
      </div>
    </section>
  );
}
