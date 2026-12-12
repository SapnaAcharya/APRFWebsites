import { History } from "lucide-react";

export default function PastEventsArchive() {
  return (
    <section
      id="past-events-archive"
      className="event-listing-section past-events-listing section"
    >
      <div className="container">
        <div className="event-listing-heading">
          <span className="section-label">EVENT ARCHIVE</span>

          <h2 className="section-heading">
            Explore Past Events.
          </h2>

          <p className="section-description">
            Revisit completed activities and explore their documentation
            and resources as they become available.
          </p>
        </div>

        <div className="event-empty-state">
          <div className="event-empty-icon">
            <History size={35} />
          </div>

          <span className="event-empty-label">
            APRF EVENT ARCHIVE
          </span>

          <h3>Past Events Coming Soon</h3>

          <p>
            Event records and documentation will be featured here as
            verified information becomes available. Please check back
            for future updates.
          </p>

        </div>
      </div>
    </section>
  );
}