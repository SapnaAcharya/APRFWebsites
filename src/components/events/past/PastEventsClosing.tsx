import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
} from "lucide-react";

export default function PastEventsClosing() {
  return (
    <section className="event-detail-closing">
      <div className="container event-detail-closing-inner">
        <div className="event-closing-icon">
          <CalendarClock size={29} />
        </div>

        <span className="section-label">LOOKING AHEAD</span>

        <h2>
          Every Conversation Creates
          <span> Opportunities for What&apos;s Next.</span>
        </h2>

        <p>
          Discover future activities and opportunities to participate
          in upcoming APRF events.
        </p>

        <Link href="/events/upcoming" className="primary-button">
          View Upcoming Events
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}