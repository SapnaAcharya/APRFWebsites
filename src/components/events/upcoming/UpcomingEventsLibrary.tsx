"use client";

import { useState } from "react";
import {
  CalendarDays,
  CalendarSearch,
  Search,
} from "lucide-react";

export default function UpcomingEventsLibrary() {
  const [search, setSearch] = useState("");

  return (
    <section
      id="upcoming-events-library"
      className="event-listing-section section"
    >
      <div className="container">
        <div className="event-listing-heading">
          <span className="section-label">EVENT CALENDAR</span>

          <h2 className="section-heading">
            Upcoming Events.
          </h2>

          <p className="section-description">
            Explore scheduled activities and find opportunities to
            participate in upcoming APRF events.
          </p>
        </div>

        <div className="event-listing-toolbar">
          <div className="event-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search upcoming events..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search upcoming events"
            />
          </div>

          <span className="event-listing-type">
            <CalendarDays size={17} />
            Upcoming Activities
          </span>
        </div>

        <div className="event-empty-state">
          <div className="event-empty-icon">
            <CalendarSearch size={35} />
          </div>

          <span className="event-empty-label">
            APRF EVENT CALENDAR
          </span>

          <h3>No Upcoming Events Announced</h3>

          <p>
            There are currently no upcoming events to display. Please
            revisit this page for future event announcements and
            participation opportunities.
          </p>

          {search && (
            <button
              type="button"
              className="event-clear-button"
              onClick={() => setSearch("")}
            >
              Clear search
            </button>
          )}
        </div>

        <p className="event-editorial-note">
          Event schedules and registration details will be displayed
          here once verified information is available.
        </p>
      </div>
    </section>
  );
}