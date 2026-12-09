
"use client";

import { useMemo, useState } from "react";
import { Search, BookOpen, SlidersHorizontal } from "lucide-react";

type OpinionDomain = "Economic" | "Social" | "Environmental";

interface OpinionArticle {
  id: number;
  title: string;
  summary: string;
  domain: OpinionDomain;
  author: string;
  date: string;
  href: string;
}

const opinionArticles: OpinionArticle[] = [];

const filters = [
  "All Topics",
  "Economic",
  "Social",
  "Environmental",
] as const;

type OpinionFilter = (typeof filters)[number];

export default function OpinionLibrary() {
  const [activeFilter, setActiveFilter] =
    useState<OpinionFilter>("All Topics");

  const [search, setSearch] = useState("");

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return opinionArticles.filter((article) => {
      const matchesFilter =
        activeFilter === "All Topics" ||
        article.domain === activeFilter;

      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  return (
    <section className="section opinions-library" id="opinion-library">
      <div className="container">
        <div className="opinions-library-heading">
          <div>
            <span className="section-label">
              OPINION & COMMENTARY COLLECTION
            </span>

            <h2 className="section-heading">
              Explore the{" "}
              <span className="green-text">Opinion Library</span>
            </h2>
          </div>

          <p className="section-description">
            Discover perspectives and commentary across APRF&apos;s
            areas of policy research.
          </p>
        </div>

        <div className="opinions-library-toolbar">
          <div className="opinions-search">
            <Search size={19} />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search opinions, topics, or authors..."
              aria-label="Search opinion articles"
            />
          </div>

          <div className="opinions-filter-label">
            <SlidersHorizontal size={17} />
            <span>Filter by topic</span>
          </div>

          <div className="opinions-filter-list">
            {filters.map((filter) => (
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
        </div>

        {filteredArticles.length > 0 ? (
          <div className="opinions-article-grid">
            {filteredArticles.map((article) => (
              <article className="opinions-article-card" key={article.id}>
                <span>{article.domain} Policy</span>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>

                <div className="opinions-article-meta">
                  <span>{article.author}</span>
                  <span>{article.date}</span>
                </div>

                <a href={article.href}>Read Opinion</a>
              </article>
            ))}
          </div>
        ) : (
          <div className="opinions-library-empty">
            <div className="opinions-empty-icon">
              <BookOpen size={30} />
            </div>

            <span>EDITORIAL LIBRARY</span>

            <h3>Opinions and Views Coming Soon</h3>

            <p>
              Opinion articles, expert commentary, and policy
              perspectives will be published here as verified
              contributions become available.
            </p>

            {(search || activeFilter !== "All Topics") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveFilter("All Topics");
                }}
              >
                Clear Search and Filters
              </button>
            )}
          </div>
        )}

        <div className="opinions-library-bottom">
          <span>{filteredArticles.length} contributions displayed</span>
          <span>Economic · Social · Environmental</span>
        </div>
      </div>
    </section>
  );
}
