"use client";

import { useState } from "react";
import {
  History,
  Search,
} from "lucide-react";

const archiveFilters = [
  "All Events",
  "Conferences",
  "Seminars",
  "Workshops",
  "Policy Dialogues",
];

export default function PastEventsArchive() {
  const [activeFilter, setActiveFilter] = useState("All Events");
  const [search, setSearch] = useState("");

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

        <div className="event-listing-toolbar">
          <div className="event-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search past events..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search past events"
            />
          </div>

          <span className="event-listing-type">
            <History size={17} />
            Archived Activities
          </span>
        </div>

        <div className="past-event-filters">
          {archiveFilters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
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

          {(search || activeFilter !== "All Events") && (
            <button
              type="button"
              className="event-clear-button"
              onClick={() => {
                setSearch("");
                setActiveFilter("All Events");
              }}
            >
              Clear search and filters
            </button>
          )}
        </div>

        <p className="event-editorial-note">
          Event categories are proposed archive filters. Actual event
          categories will depend on APRF&apos;s documented activities.
        </p>
      </div>
    </section>
  );
}