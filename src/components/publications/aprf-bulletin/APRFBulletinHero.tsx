
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Newspaper } from "lucide-react";

export default function APRFBulletinHero() {
  return (
    <section className="aprf-bulletin-hero">
      <div className="aprf-bulletin-hero-overlay" />

      <div className="container aprf-bulletin-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="aprf-bulletin-hero-text"
        >
          <span className="aprf-bulletin-eyebrow">
            <Newspaper size={15} />
            APRF PUBLICATIONS
          </span>

          <p className="aprf-bulletin-breadcrumb">
            Home / Publications / APRF Bulletin
          </p>

          <h1>
            Insights, Updates &{" "}
            <span>Institutional Highlights.</span>
          </h1>

          <p className="aprf-bulletin-hero-description">
            Discover institutional updates, research highlights,
            activities, and perspectives from the Apex Policy
            Research Foundation.
          </p>

          <div className="aprf-bulletin-hero-actions">
            <a href="#latest-bulletin" className="primary-button">
              Explore Bulletin <ArrowUpRight size={17} />
            </a>

            <a href="#bulletin-archive" className="text-button">
              View Archive <ArrowDown size={16} />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="aprf-bulletin-hero-bottom">
        <span>RESEARCH</span>
        <span>KNOWLEDGE</span>
        <span>INSTITUTIONAL UPDATES</span>
      </div>
    </section>
  );
}
