"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  CalendarDays,
  Download,
  FileText,
  LayoutGrid,
  Search,
  UserRound,
  X,
} from "lucide-react";
import { EconomicIcon, SocialIcon, EnvironmentalIcon } from "@/components/home/domainIcons";
import TypeCover from "@/components/publications/graphics/TypeCover";
import type { CoverShape } from "@/components/publications/graphics/publicationTypes";
import {
  categoryLabels,
  formatPublicationDate,
  getPublications,
  type Publication,
  type PublicationCategory,
  type PublicationDomain,
} from "@/data/publications";

/*
 * The publication collection used on every type page, drawn so it can be
 * read at a glance:
 *   - a research-area bar that is also the filter: one segment per area,
 *     its width matching how many records the area has
 *   - every card has a cover: the real one when APRF supplies it, otherwise
 *     a drawing of the publication type in its research area's colour
 *   - date, authors and file type as icon chips
 *   - the newest record shown wide at the top of a long, unfiltered list
 * Everything is worked out from the records in src/data/publications.ts.
 * Styles: src/styles/pages/publications/listing.css.
 */

/* Search is only offered once a collection is long enough to need it. */
const SEARCH_MIN_RECORDS = 4;
/* Lead (wide) card only when the list is long enough to have a "rest" */
const LEAD_MIN_RECORDS = 4;

const coverShapes: Record<PublicationCategory, CoverShape> = {
  "policy-briefs": "brief",
  "policy-recommendations": "recommendation",
  "research-articles": "article",
  "research-journals": "journal",
  "research-reports": "report",
  "review-papers": "review",
  "perspective-papers": "perspective",
  "opinions-and-views": "opinion",
  "aprf-bulletin": "bulletin",
  "study-reports": "study",
  blogs: "article",
};

const domainIcons: Record<PublicationDomain, typeof EconomicIcon> = {
  Economic: EconomicIcon,
  Social: SocialIcon,
  Environmental: EnvironmentalIcon,
};

const domainOrder: PublicationDomain[] = ["Economic", "Social", "Environmental"];

/*
 * Other sections (the research-area tree, DomainStrip) can ask the collection
 * on the same page to show one research area: they dispatch this event with
 * the area title, which matches a record's `topic`.
 */
export const SHOW_AREA_EVENT = "pub:show-area";

/*
 * The collection header's domain tabs filter this list the same way:
 * they dispatch SHOW_DOMAIN_EVENT with "All" or a domain name, and the list
 * reports its current domain back with DOMAIN_CHANGED_EVENT so the tabs stay
 * in step with the filter bar.
 */
export const SHOW_DOMAIN_EVENT = "pub:show-domain";
export const DOMAIN_CHANGED_EVENT = "pub:domain-changed";

const toneClass = (domain?: PublicationDomain) =>
  domain ? `tone-${domain.toLowerCase()}` : "tone-none";

interface PublicationListingProps {
  categories: PublicationCategory | PublicationCategory[];
  /** Shown instead of the listing while there are no verified records. */
  children: ReactNode;
  /** Skip the first N records (e.g. the latest bulletin shown above). */
  offset?: number;
  /** Show at most N records. */
  limit?: number;
  /** Shown when `offset` leaves nothing; defaults to rendering nothing. */
  emptyAfterOffset?: ReactNode;
  searchLabel?: string;
  layout?: "grid" | "feature";
  /** One plain shelf: no search, no area bar, no type filters. */
  simple?: boolean;
}

function isExternal(link: string) {
  return /^https?:\/\//.test(link);
}

/* The cover: APRF's real cover image, or a drawing of the type */
function CardCover({ item, latest = false }: { item: Publication; latest?: boolean }) {
  const DomainIcon = item.domain ? domainIcons[item.domain] : null;
  /* sample records always use the drawing, never the placeholder image */
  const realCover = item.cover && !item.sample ? item.cover : null;

  return (
    <div className={`pub-cover ${toneClass(item.domain)}${realCover ? " has-image" : ""}`}>
      {realCover ? (
        <Image
          src={realCover}
          alt={`Cover of ${item.title}`}
          fill
          sizes="(max-width: 760px) 100vw, 380px"
          unoptimized={realCover.endsWith(".svg")}
        />
      ) : (
        <TypeCover shape={coverShapes[item.category]} className="pub-cover-art" />
      )}

      {item.domain && DomainIcon && (
        <span className="pub-cover-area">
          <DomainIcon size={16} />
          {item.domain}
        </span>
      )}

      {latest && <span className="pub-cover-latest">Latest</span>}
      {item.sample && <span className="pub-cover-ribbon">Sample</span>}
    </div>
  );
}

function PublicationCard({
  item,
  showCategory,
  wide,
  compact = false,
  latest = false,
}: {
  item: Publication;
  showCategory: boolean;
  wide: boolean;
  /** chapter-shelf card: no tags; summary and authors appear on hover/focus */
  compact?: boolean;
  latest?: boolean;
}) {
  const external = isExternal(item.link);
  const download = Boolean(item.fileType);
  const tags = compact
    ? []
    : ([showCategory ? categoryLabels[item.category] : null, item.topic ?? null].filter(
        Boolean,
      ) as string[]);

  return (
    <article
      className={`pub-card${wide ? " is-wide" : ""}${compact ? " is-compact" : ""}${item.sample ? " is-sample" : ""}`}
    >
      <CardCover item={item} latest={latest} />

      <div className="pub-card-body">
        {tags.length > 0 && (
          <div className="pub-card-tags">
            {tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}

        <h3>{item.title}</h3>

        {item.summary && <p className="pub-summary">{item.summary}</p>}

        {(item.edition || item.date || item.authors?.length) && (
          <ul className="pub-chips">
            {item.edition && (
              <li>
                <FileText size={14} aria-hidden="true" />
                {item.edition}
              </li>
            )}
            {item.date && (
              <li>
                <CalendarDays size={14} aria-hidden="true" />
                <time dateTime={item.date}>{formatPublicationDate(item.date)}</time>
              </li>
            )}
            {item.authors?.length ? (
              <li className="pub-authors">
                <UserRound size={14} aria-hidden="true" />
                {item.authors.join(", ")}
              </li>
            ) : null}
          </ul>
        )}

        {item.sample ? (
          <span className="pub-action is-disabled" title="Sample record: no file attached">
            {download ? <Download size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
            {download ? item.fileType : "Read"}
          </span>
        ) : (
          <a
            className="pub-action"
            href={item.link}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            {...(download && !external ? { download: true } : {})}
          >
            {download ? (
              <>
                <Download size={15} aria-hidden="true" />
                Download {item.fileType}
              </>
            ) : (
              <>
                Read
                <ArrowUpRight size={15} aria-hidden="true" />
              </>
            )}
          </a>
        )}
      </div>
    </article>
  );
}

export default function PublicationListing({
  categories,
  children,
  offset = 0,
  limit,
  emptyAfterOffset = null,
  searchLabel = "Search publications",
  layout = "grid",
  simple = false,
}: PublicationListingProps) {
  const records = useMemo(() => {
    const all = getPublications(categories);
    return all.slice(offset, limit ? offset + limit : undefined);
  }, [categories, offset, limit]);

  const total = getPublications(categories).length;

  /* records per research area, in a fixed order */
  const areaCounts = useMemo(
    () =>
      domainOrder
        .map((name) => ({ name, count: records.filter((item) => item.domain === name).length }))
        .filter((area) => area.count > 0),
    [records],
  );
  const types = useMemo(() => [...new Set(records.map((item) => item.category))], [records]);

  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState<"All" | PublicationDomain>("All");
  const [type, setType] = useState<"All" | PublicationCategory>("All");
  const [area, setArea] = useState<string | null>(null);

  /* an area picked in the research-area tree above */
  useEffect(() => {
    const onShowArea = (event: Event) => {
      const topic = (event as CustomEvent<string>).detail;
      setArea(topic);
      setDomain("All");
      setType("All");
      setSearch("");
    };
    const onShowDomain = (event: Event) => {
      const value = (event as CustomEvent<"All" | PublicationDomain>).detail;
      setDomain(value);
      setArea(null);
    };
    window.addEventListener(SHOW_AREA_EVENT, onShowArea);
    window.addEventListener(SHOW_DOMAIN_EVENT, onShowDomain);
    return () => {
      window.removeEventListener(SHOW_AREA_EVENT, onShowArea);
      window.removeEventListener(SHOW_DOMAIN_EVENT, onShowDomain);
    };
  }, []);

  /* tell the header tabs which domain is showing */
  useEffect(() => {
    window.dispatchEvent(new CustomEvent(DOMAIN_CHANGED_EVENT, { detail: domain }));
  }, [domain]);

  const showSearch = records.length >= SEARCH_MIN_RECORDS;
  /* Only filter by area when every record has one; otherwise records
     without an area would vanish as soon as an area is picked. */
  const showAreas = areaCounts.length > 1 && records.every((item) => Boolean(item.domain));
  const showTypes = types.length > 1;

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();

    return records.filter((item) => {
      if (domain !== "All" && item.domain !== domain) return false;
      if (type !== "All" && item.category !== type) return false;
      if (area && item.topic !== area) return false;
      if (!query) return true;

      return [item.title, item.summary, item.topic, item.edition, ...(item.authors ?? [])]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(query));
    });
  }, [records, search, domain, type, area]);

  if (total === 0) return <>{children}</>;
  if (records.length === 0) return <>{emptyAfterOffset}</>;

  const filtered = search !== "" || domain !== "All" || type !== "All" || area !== null;
  const hasSamples = records.some((item) => item.sample);
  const feature = layout === "feature";
  /* newest record shown wide while the whole, unfiltered list is on view */
  const lead = !feature && !filtered && visible.length >= LEAD_MIN_RECORDS;
  /* one plain shelf, no filters */
  const shelf = simple;

  const clear = () => {
    setSearch("");
    setDomain("All");
    setType("All");
    setArea(null);
  };

  return (
    <div className="pub-listing">
      {hasSamples && (
        <p className="pub-sample-note" role="note">
          Preview only: entries marked <strong>Sample</strong> are placeholder
          data, not APRF publications.
        </p>
      )}

      {showAreas && !simple && (
        <div className="pub-areas" role="group" aria-label="Filter by research area">
          <button
            type="button"
            className={`pub-area is-all${domain === "All" ? " active" : ""}`}
            aria-pressed={domain === "All"}
            onClick={() => {
              setDomain("All");
              setArea(null);
            }}
          >
            <LayoutGrid size={17} aria-hidden="true" />
            All
            <b>{records.length}</b>
          </button>

          {areaCounts.map(({ name, count }) => {
            const Icon = domainIcons[name];
            return (
              <button
                type="button"
                key={name}
                className={`pub-area ${toneClass(name)}${domain === name ? " active" : ""}`}
                style={{ flexGrow: count }}
                aria-pressed={domain === name}
                onClick={() => {
                  setDomain(domain === name ? "All" : name);
                  setArea(null);
                }}
              >
                <Icon size={18} />
                {name}
                <b>{count}</b>
              </button>
            );
          })}
        </div>
      )}

      {!simple && (showSearch || showTypes) && (
        <div className="pub-toolbar">
          {showTypes && (
            <div className="pub-filters" role="group" aria-label="Filter by type">
              {(["All", ...types] as const).map((value) => (
                <button
                  type="button"
                  key={value}
                  className={type === value ? "active" : ""}
                  aria-pressed={type === value}
                  onClick={() => setType(value)}
                >
                  {value !== "All" && (
                    <TypeCover shape={coverShapes[value]} className="pub-filter-art" />
                  )}
                  {value === "All" ? "All types" : `${categoryLabels[value]}s`}
                </button>
              ))}
            </div>
          )}

          {showSearch && (
            <label className="pub-search">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={`${searchLabel}...`}
                aria-label={searchLabel}
              />
            </label>
          )}
        </div>
      )}

      {area && (
        <p className="pub-area-chip">
          Showing research area <strong>{area}</strong>
          <button type="button" onClick={() => setArea(null)} aria-label={`Show all areas instead of ${area}`}>
            <X size={14} aria-hidden="true" />
          </button>
        </p>
      )}

      {visible.length > 0 ? (
        <div className={feature ? "pub-feature" : `pub-grid${shelf ? " pub-shelf" : ""}`}>
          {visible.map((item, index) => (
            <PublicationCard
              key={item.id}
              item={item}
              showCategory={showTypes && !shelf}
              wide={feature || (lead && index === 0)}
              latest={shelf && lead && index === 0}
              compact={shelf && !(feature || (lead && index === 0))}
            />
          ))}
        </div>
      ) : (
        <div className="pub-no-match">
          <Search size={28} aria-hidden="true" />
          <p>No publications match this search.</p>
          <button type="button" onClick={clear}>
            Clear search and filters
          </button>
        </div>
      )}

      {filtered && visible.length > 0 && (
        <p className="pub-count" aria-live="polite">
          Showing {visible.length} of {records.length}
          <button type="button" onClick={clear}>
            <X size={14} aria-hidden="true" />
            Clear
          </button>
        </p>
      )}
    </div>
  );
}
