
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  BookOpen,
  SlidersHorizontal,
} from "lucide-react";

type PaperDomain = "Economic" | "Social" | "Environmental";

interface PerspectivePaper {
  id: number;
  title: string;
  summary: string;
  domain: PaperDomain;
  author: string;
  publishedDate: string;
  href: string;
}

const perspectivePapers: PerspectivePaper[] = [];

const filters = [
  "All Domains",
  "Economic",
  "Social",
  "Environmental",
] as const;

type PaperFilter = (typeof filters)[number];

export default function PerspectivePaperLibrary() {
  const [activeFilter, setActiveFilter] =
    useState<PaperFilter>("All Domains");

  const [search, setSearch] = useState("");

  const filteredPapers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return perspectivePapers.filter((paper) => {
      const matchesDomain =
        activeFilter === "All Domains" ||
        paper.domain === activeFilter;

      const matchesSearch =
        !query ||
        paper.title.toLowerCase().includes(query) ||
        paper.summary.toLowerCase().includes(query) ||
        paper.author.toLowerCase().includes(query);

      return matchesDomain && matchesSearch;
    });
  }, [activeFilter, search]);

  return (
    <section
      className="section perspective-library"
      id="perspective-library"
    >
      <div className="container">
        <div className="perspective-library-heading">
          <div>
            <span className="section-label">
              PERSPECTIVE PAPER COLLECTION
            </span>

            <h2 className="section-heading">
              Explore the{" "}
              <span className="green-text">Paper Library</span>
            </h2>
          </div>

          <p className="section-description">
            Discover analytical perspectives and publications
            addressing important policy and development questions.
          </p>
        </div>

        <div className="perspective-library-toolbar">
          <div className="perspective-search">
            <Search size={19} />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search papers, topics, or authors..."
              aria-label="Search perspective papers"
            />
          </div>

          <div className="perspective-filter-label">
            <SlidersHorizontal size={17} />
            <span>Filter by domain</span>
          </div>

          <div className="perspective-filter-list">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={
                  activeFilter === filter ? "active" : ""
                }
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {filteredPapers.length > 0 ? (
          <div className="perspective-paper-grid">
            {filteredPapers.map((paper) => (
              <article
                className="perspective-paper-card"
                key={paper.id}
              >
                <span>{paper.domain} Policy</span>

                <h3>{paper.title}</h3>

                <p>{paper.summary}</p>

                <div className="perspective-paper-meta">
                  <span>{paper.author}</span>
                  <span>{paper.publishedDate}</span>
                </div>

                <a href={paper.href}>Read Paper</a>
              </article>
            ))}
          </div>
        ) : (
          <div className="perspective-library-empty">
            <div className="perspective-empty-icon">
              <BookOpen size={30} />
            </div>

            <span>PUBLICATION COLLECTION</span>

            <h3>Perspective Papers Coming Soon</h3>

            <p>
              APRF perspective papers will be featured here as
              verified publications become available. Visitors
              will be able to explore papers by topic, author,
              and policy domain.
            </p>

            {(search || activeFilter !== "All Domains") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveFilter("All Domains");
                }}
              >
                Clear Search and Filters
              </button>
            )}
          </div>
        )}

        <div className="perspective-library-bottom">
          <span>
            {filteredPapers.length} papers displayed
          </span>

          <span>
            Economic · Social · Environmental
          </span>
        </div>
      </div>
    </section>
  );
}
