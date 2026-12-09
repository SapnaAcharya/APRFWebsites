"use client";

import { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  FileText,
  Newspaper,
} from "lucide-react";

const contentFilters = ["All Content", "Study Reports", "Blogs"];

const domainFilters = [
  "All Domains",
  "Economic",
  "Social",
  "Environmental",
];

export default function StudyReportsLibrary() {
  const [activeContent, setActiveContent] = useState("All Content");
  const [activeDomain, setActiveDomain] = useState("All Domains");
  const [search, setSearch] = useState("");

  return (
    <section
      id="study-reports-library"
      className="study-library section"
    >
      <div className="container">
        <div className="study-library-heading">
          <span className="section-label">PUBLICATION COLLECTION</span>

          <h2 className="section-heading">
            Explore Reports and Ideas.
          </h2>

          <p className="section-description">
            Discover research studies, detailed reports, and accessible
            discussions as publication materials become available.
          </p>
        </div>

        <div className="study-library-types">
          <button
            type="button"
            className={activeContent === "All Content" ? "active" : ""}
            onClick={() => setActiveContent("All Content")}
            aria-pressed={activeContent === "All Content"}
          >
            All Content
          </button>

          <button
            type="button"
            className={activeContent === "Study Reports" ? "active" : ""}
            onClick={() => setActiveContent("Study Reports")}
            aria-pressed={activeContent === "Study Reports"}
          >
            <FileText size={16} />
            Study Reports
          </button>

          <button
            type="button"
            className={activeContent === "Blogs" ? "active" : ""}
            onClick={() => setActiveContent("Blogs")}
            aria-pressed={activeContent === "Blogs"}
          >
            <Newspaper size={16} />
            Blogs
          </button>
        </div>

        <div className="study-library-toolbar">
          <div className="study-library-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search reports and blogs..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search reports and blogs"
            />
          </div>

          <div className="study-library-filter-label">
            <SlidersHorizontal size={17} />
            Filter by domain
          </div>
        </div>

        <div className="study-library-domains">
          {domainFilters.map((domain) => (
            <button
              type="button"
              key={domain}
              className={activeDomain === domain ? "active" : ""}
              onClick={() => setActiveDomain(domain)}
              aria-pressed={activeDomain === domain}
            >
              {domain}
            </button>
          ))}
        </div>

        <div className="study-library-empty">
          <div className="study-library-empty-icons">
            {activeContent === "Blogs" ? (
              <Newspaper size={30} />
            ) : activeContent === "Study Reports" ? (
              <FileText size={30} />
            ) : (
              <>
                <FileText size={25} />
                <Newspaper size={25} />
              </>
            )}
          </div>

          <span className="study-library-empty-label">
            APRF PUBLICATIONS
          </span>

          <h3>
            {activeContent === "Blogs"
              ? "Blogs Coming Soon"
              : activeContent === "Study Reports"
                ? "Study Reports Coming Soon"
                : "Publications Coming Soon"}
          </h3>

          <p>
            {activeContent === "Blogs"
              ? "Articles and policy discussions will appear here when verified blog publications are available."
              : activeContent === "Study Reports"
                ? "Research studies and detailed reports will be featured here as publication materials become available."
                : "Study reports and blog articles will be featured here as verified publication materials become available."}
          </p>

          {(search ||
            activeContent !== "All Content" ||
            activeDomain !== "All Domains") && (
            <button
              type="button"
              className="study-library-clear"
              onClick={() => {
                setSearch("");
                setActiveContent("All Content");
                setActiveDomain("All Domains");
              }}
            >
              Clear search and filters
            </button>
          )}
        </div>

        <p className="study-reports-editorial-note">
          No publication records are currently displayed. These controls
          provide the interface structure for a future database-connected
          publication library.
        </p>
      </div>
    </section>
  );
}