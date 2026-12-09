"use client";

import { useState } from "react";
import { BookOpen, Search, SlidersHorizontal } from "lucide-react";

const filters = ["All Domains", "Economic", "Social", "Environmental"];

export default function ReviewPaperLibrary() {
  const [activeFilter, setActiveFilter] = useState("All Domains");
  const [search, setSearch] = useState("");

  return (
    <section id="review-library" className="review-library section">
      <div className="container">
        <div className="review-library-heading">
          <span className="section-label">PUBLICATION COLLECTION</span>

          <h2 className="section-heading">
            Review Paper Library.
          </h2>

          <p className="section-description">
            Explore review papers and research syntheses as verified
            publications become available.
          </p>
        </div>

        <div className="review-library-toolbar">
          <div className="review-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search review papers..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search review papers"
            />
          </div>

          <div className="review-filter-label">
            <SlidersHorizontal size={17} />
            Filter by domain
          </div>
        </div>

        <div className="review-filter-list">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={activeFilter === filter ? "active" : ""}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="review-library-empty">
          <div className="review-empty-icon">
            <BookOpen size={34} />
          </div>

          <span className="review-empty-label">
            APRF PUBLICATIONS
          </span>

          <h3>Review Papers Coming Soon</h3>

          <p>
            Review papers will be featured here as publication materials
            become available. Please check back for future updates.
          </p>

          {(search || activeFilter !== "All Domains") && (
            <button
              type="button"
              className="review-clear-filters"
              onClick={() => {
                setSearch("");
                setActiveFilter("All Domains");
              }}
            >
              Clear search and filters
            </button>
          )}
        </div>

        <p className="review-library-disclaimer">
          No publication records are currently displayed. Search and domain
          filters are ready to be connected to the publication database.
        </p>
      </div>
    </section>
  );
}