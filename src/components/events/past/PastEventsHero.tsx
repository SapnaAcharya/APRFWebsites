"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  History,
} from "lucide-react";

export default function PastEventsHero() {
  return (
    <section className="event-detail-hero past-hero">
      <div
        className="pub-hero-photo is-events"
        style={{ backgroundImage: "url(/images/events/past-events-hero.jpg)" }}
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
            <span aria-current="page">Past Events</span>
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
            <History size={17} />
            EVENT ARCHIVE
          </span>

          <h1>
            Looking Back.
            <br />
            <span>Connecting Experiences.</span>
          </h1>

          <p>
            Explore the archive of completed events and revisit
            documented activities, discussions, and shared experiences.
          </p>

          <div className="event-detail-actions">
            <Link
              href="#past-events-archive"
              className="primary-button"
            >
              Explore Event Archive
              <ArrowUpRight size={18} />
            </Link>

            <Link href="#past-introduction" className="event-text-link">
              Discover More
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}