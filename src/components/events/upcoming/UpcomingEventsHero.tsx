"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarClock,
} from "lucide-react";

export default function UpcomingEventsHero() {
  return (
    <section className="event-detail-hero upcoming-hero">
      <div className="event-detail-hero-overlay" />

      <div className="container event-detail-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Link href="/events" className="event-breadcrumb">
            Events <span>/</span> Upcoming Events
          </Link>

          <span className="event-detail-label">
            <CalendarClock size={17} />
            WHAT&apos;S AHEAD
          </span>

          <h1>
            Be Part of the
            <br />
            <span>Conversation Ahead.</span>
          </h1>

          <p>
            Discover upcoming events, opportunities for participation,
            and activities bringing people together around policy and
            development.
          </p>

          <div className="event-detail-actions">
            <Link
              href="#upcoming-events-library"
              className="primary-button"
            >
              View Upcoming Events
              <ArrowUpRight size={18} />
            </Link>

            <Link href="#upcoming-introduction" className="event-text-link">
              Learn More
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}