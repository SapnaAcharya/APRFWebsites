import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
} from "lucide-react";

export default function UpcomingEventsClosing() {
  return (
    <section className="event-detail-closing">
      <div className="container event-detail-closing-inner">
        <div className="event-closing-icon">
          <CalendarCheck size={29} />
        </div>

        <span className="section-label">STAY CONNECTED</span>

        <h2>
          Be Part of Future
          <span> Conversations and Collaborations.</span>
        </h2>

        <p>
          Explore APRF&apos;s past events to learn about previously documented
          activities and engagements.
        </p>

        <Link href="/events/past" className="primary-button">
          Explore Past Events
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}