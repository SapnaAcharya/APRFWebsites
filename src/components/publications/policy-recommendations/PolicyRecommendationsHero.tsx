
"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Lightbulb,
} from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";

export default function PolicyRecommendationsHero() {
  return (
    <section className="policy-rec-hero">
      <PublicationsBreadcrumb current="Policy Recommendations" />
      <HeroPhoto name="policy" />

      <div className="policy-rec-hero-overlay" />

      <div className="container policy-rec-hero-container">
        <motion.div
          className="policy-rec-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="policy-rec-eyebrow">
            <Lightbulb size={16} />
            <span>APRF POLICY RECOMMENDATIONS</span>
          </div>

          <h1>
            From Research to{" "}
            <span>Recommendations.</span>
            {" "}
            <br />
            From Ideas to Action.
          </h1>

          <p className="policy-rec-hero-description">
            Exploring evidence-based policy perspectives and
            practical recommendations for addressing economic,
            social, and environmental development challenges.
          </p>

          <div className="policy-rec-hero-actions">
            <a
              href="#recommendation-domains"
              className="primary-button"
            >
              Explore Policy Domains
              <ArrowUpRight size={17} />
            </a>

            <a
              href="#recommendation-domains"
              className="policy-rec-secondary-link"
            >
              View Policy Domains
              <ArrowDown size={16} />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="policy-rec-hero-bottom">
        <span>RESEARCH EVIDENCE</span>
        <span>POLICY PERSPECTIVES</span>
        <span>INFORMED ACTION</span>
      </div>
    </section>
  );
}
