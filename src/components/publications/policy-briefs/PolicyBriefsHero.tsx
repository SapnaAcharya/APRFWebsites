"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";

export default function PolicyBriefsHero() {
  return (
    <section className="policy-briefs-hero">
      <PublicationsBreadcrumb current="Policy Briefs" />
      <HeroPhoto name="policy" />

      <div className="policy-briefs-hero-overlay" />

      <div className="container policy-briefs-hero-content">
        <motion.div
          className="policy-briefs-hero-text"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="policy-briefs-eyebrow">
            <FileText size={15} />
            APRF KNOWLEDGE RESOURCES
          </span>

          <h1>
            Policy Briefs for
            <span> Informed Decisions.</span>
          </h1>

          <p>
            Concise research insights and policy perspectives designed to
            support informed discussion and decision-making.
          </p>

          <div className="policy-briefs-hero-actions">
            <a href="#policy-brief-library" className="primary-button">
              Explore Policy Briefs
              <ArrowDown size={17} />
            </a>

            <Link href="/contact" className="policy-briefs-secondary-link">
              Contact APRF
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="policy-briefs-hero-note"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span>RESEARCH</span>
          <span className="policy-briefs-note-line" />
          <span>INSIGHT</span>
          <span className="policy-briefs-note-line" />
          <span>POLICY</span>
        </motion.div>
      </div>

      <div className="policy-briefs-hero-bottom">
        <span>APEX POLICY RESEARCH FOUNDATION</span>
        <span>KNOWLEDGE FOR BETTER POLICY</span>
      </div>
    </section>
  );
}