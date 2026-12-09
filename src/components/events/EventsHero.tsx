"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

export default function EventsHero() {
  return (
    <section className="events-hero">
      <div className="events-hero-overlay" />

      <div className="container events-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="events-hero-label">
            <CalendarDays size={17} />
            APRF EVENTS
          </span>

          <h1>
            Bringing Ideas Together.
            <br />
            <span>Creating Space for Dialogue.</span>
          </h1>

          <p>
            Discover events and activities that create opportunities for
            knowledge sharing, policy discussions, and engagement around
            development challenges.
          </p>

          <div className="events-hero-actions">
            <Link href="#events-collections" className="primary-button">
              Explore Events
              <ArrowUpRight size={18} />
            </Link>

            <Link href="#events-introduction" className="events-text-link">
              Discover More
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="events-hero-bottom">
        <span>Events and Activities</span>
        <span>Dialogue · Knowledge · Engagement</span>
      </div>
    </section>
  );
}