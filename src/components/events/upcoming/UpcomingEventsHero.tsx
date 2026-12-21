"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarClock,
} from "lucide-react";
import { renderRich } from "@/lib/content/accent";
import type { EventsText } from "@/content/pages/events";
import { animAttr } from "@/lib/media/slots";

/* image: the banner chosen in Admin → Events → Page banners (image slot "events.upcoming.hero"), or undefined for the default photo. */
export default function UpcomingEventsHero({ text, image, animation }: { text: EventsText["upcomingHero"]; image?: string; animation?: string }) {
  return (
    <section className="event-detail-hero upcoming-hero">
      <div
        className="pub-hero-photo is-events"
        data-img-anim={animAttr(animation)}
        style={{ backgroundImage: image ? `url(${JSON.stringify(image)})` : "url(/images/events/upcoming-events-hero.opt.webp)" }}
        aria-hidden="true"
      />

      <nav className="container pub-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">{text.breadcrumbHome}</Link>
          </li>
          <li>
            <Link href="/events">{text.breadcrumbParent}</Link>
          </li>
          <li>
            <span aria-current="page">{text.breadcrumb}</span>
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
            {text.label}
          </span>

          <h1>{renderRich(text.heading, (s, k) => <span key={k}>{s}</span>)}</h1>

          <p>{text.description}</p>

          <div className="event-detail-actions">
            <Link
              href="#upcoming-events-library"
              className="primary-button"
            >
              {text.primaryAction}
              <ArrowUpRight size={18} />
            </Link>

            <Link href="#upcoming-introduction" className="event-text-link">
              {text.secondaryAction}
              <ArrowDown size={17} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}