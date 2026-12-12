
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Newspaper } from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import TypeCover from "@/components/publications/graphics/TypeCover";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";

export default function APRFBulletinHero() {
  return (
    <section className="aprf-bulletin-hero">
      <PublicationsBreadcrumb current="APRF Bulletin" />
      <HeroPhoto name="updates" />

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

        <motion.div
          className="aprf-bulletin-hero-side"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          aria-hidden="true"
        >
          <div className="ra-hero-stack fam-updates">
            <TypeCover shape="bulletin" className="ra-hero-page is-back" />
            <TypeCover shape="bulletin" className="ra-hero-page is-mid" />
            <TypeCover shape="bulletin" className="ra-hero-page is-front" />
          </div>
          <div className="ra-hero-bands">
            <i className="tone-economic" />
            <i className="tone-social" />
            <i className="tone-environmental" />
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
