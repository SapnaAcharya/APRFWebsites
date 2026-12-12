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
      <div
        className="pub-hero-photo is-events"
        style={{ backgroundImage: "url(/images/events/upcoming-events-hero.jpg)" }}
        aria-hidden="true"
      />

      <nav className="container pub-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/events">Events</Link>
          </li>
          <li>
            <span aria-current="page">Upcoming Events</span>
          </li>
        </ol>
      </nav>

      <div className="container event-detail-hero-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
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