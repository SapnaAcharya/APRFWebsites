
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MessageSquareQuote } from "lucide-react";
import PublicationsBreadcrumb from "@/components/publications/PublicationsBreadcrumb";
import HeroPhoto from "@/components/publications/graphics/HeroPhoto";

export default function OpinionsViewsHero() {
  return (
    <section className="opinions-hero">
      <PublicationsBreadcrumb current="Opinions and Views" />
      <HeroPhoto name="perspectives" />

      <div className="opinions-hero-overlay" />

      <div className="container opinions-hero-container">
        <motion.div
          className="opinions-hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="opinions-hero-label">
            <MessageSquareQuote size={16} />
            OPINIONS & VIEWS
          </span>

          <h1>
            Ideas That Inspire.
            {" "}
            <br />
            <span>Perspectives That Matter.</span>
          </h1>

          <p>
            Exploring ideas, sharing perspectives, and encouraging
            meaningful conversations on the policy issues shaping
            our society and future.
          </p>

          <div className="opinions-hero-actions">
            <Link href="#opinion-library" className="opinions-primary-btn">
              Explore Perspectives
              <ArrowUpRight size={18} />
            </Link>

            <Link href="#opinions-introduction" className="opinions-text-btn">
              Discover More
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>

        <div className="opinions-hero-bottom">
          <span>IDEAS</span>
          <span>DISCUSSION</span>
          <span>POLICY PERSPECTIVES</span>
        </div>
      </div>
    </section>
  );
}
