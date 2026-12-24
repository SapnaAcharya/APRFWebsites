import { Suspense } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import {
  getAdminPublications,
  getPublicationCounts,
  getPublicationTypeCounts,
  parsePublicationFilter,
  type PublicationStatusFilter,
} from "@/lib/admin/publications";
import { PUBLICATION_CATEGORIES, categoryLabels, formatPublicationDate, type PublicationCategory } from "@/data/publications";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import PageTextCard from "../PageTextCard";
import ImageSlotPicker from "../ImageSlotPicker";
import { getMediaLibrary, getSlotChoices } from "@/lib/admin/media";
import { RowActions, StatusPill, Thumb } from "../ListParts";
import { deletePublication } from "../publication-actions";
import PublicationLayoutEditor from "./PublicationLayoutEditor";
import { getPublicationLayout } from "@/lib/db/publication-layout";
import { getPublicationPageSettings } from "@/lib/db/publication-page-settings";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import PublicationPageSettingsEditor from "./PublicationPageSettingsEditor";

export const metadata = { title: "Publications" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const STATUS_FILTERS: { value: PublicationStatusFilter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "PUBLISHED", label: "Published" },
  { value: "DRAFT", label: "Drafts" },
];

/** The publication types shown as tabs at the top of the list, in this order. */
const TYPE_TABS: { value: PublicationCategory; label: string }[] = [
  { value: "policy-briefs", label: "Policy Briefs" },
  { value: "research-articles", label: "Research Articles" },
  { value: "research-journals", label: "Research Journals" },
  { value: "research-reports", label: "Research Reports" },
  { value: "aprf-bulletin", label: "APRF Bulletin" },
  { value: "policy-recommendations", label: "Policy Recommendations" },
  { value: "opinions-and-views", label: "Opinions and Views" },
];

const updatedFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  day: "numeric",
  month: "short",
  year: "numeric",
});

/** The Publications banners (Page banners card), one per family of pages. */
const PUBLICATION_BANNERS = [
  "publications.hero.library",
  "publications.hero.research",
  "publications.hero.policy",
  "publications.hero.perspectives",
  "publications.hero.updates",
] as const;

/** One banner per page that overrides its family photo (Page banners card). Empty = the family photo. */
const PAGE_BANNERS = [
  "publications.hero.policy-briefs",
  "publications.hero.research-articles",
  "publications.hero.research-journals",
  "publications.hero.research-reports",
  "publications.hero.review-papers",
  "publications.hero.policy-recommendations",
  "publications.hero.opinions-and-views",
  "publications.hero.perspective-papers",
  "publications.hero.aprf-bulletin",
  "publications.hero.study-reports",
  "publications.hero.blogs",
] as const;

/** Images inside the Policy Briefs page (Page banners card). Empty = the built-in drawing. */
const POLICY_BRIEFS_IMAGES = [
  "publications.researchArticles.collection",
  "publications.researchJournals.collection",
  "publications.researchJournals.card1",
  "publications.researchJournals.card2",
  "publications.researchJournals.card3",
  "publications.researchReports.collection",
  "publications.aprfBulletin.collection",
  "publications.blogs.collection",
  "publications.blogs.card1",
  "publications.blogs.card2",
  "publications.blogs.card3",
  "publications.opinionsAndViews.collection",
  "publications.opinionsAndViews.card1",
  "publications.opinionsAndViews.card2",
  "publications.opinionsAndViews.card3",
  "publications.perspectivePapers.collection",
  "publications.perspectivePapers.card1",
  "publications.perspectivePapers.card2",
  "publications.perspectivePapers.card3",
  "publications.reviewPapers.collection",
  "publications.reviewPapers.card1",
  "publications.reviewPapers.card2",
  "publications.reviewPapers.card3",
  "publications.studyReports.collection",
  "publications.studyReports.card1",
  "publications.studyReports.card2",
  "publications.studyReports.card3",
  "publications.policyRecommendations.collection",
  "publications.policyRecommendations.card1",
  "publications.policyRecommendations.card2",
  "publications.policyRecommendations.card3",
  "publications.aprfBulletin.card1",
  "publications.aprfBulletin.card2",
  "publications.aprfBulletin.card3",
  "publications.policyBriefs.collection",
  "publications.policyBriefs.card1",
  "publications.policyBriefs.card2",
  "publications.policyBriefs.card3",
] as const;

export default function AdminPublicationsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <PublicationList searchParams={searchParams} />
    </Suspense>
  );
}

async function PublicationList({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const filter = parsePublicationFilter(params);
  const [counts, typeCounts, rows, bannerLibrary, bannerChoices, layout, blogsSettings, blogsText] = await Promise.all([
    getPublicationCounts(),
    getPublicationTypeCounts(),
    getAdminPublications(filter),
    getMediaLibrary(),
    getSlotChoices(),
    getPublicationLayout(),
    getPublicationPageSettings("blogs"),
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.blogs`, publicationsText.blogs),
  ]);
  const typeHref = (category: PublicationCategory | null) =>
    `/admin/publications?status=${filter.status.toLowerCase()}${category ? `&category=${category}` : ""}`;
  const typeTab = TYPE_TABS.find((t) => t.value === filter.category);

  const href = (status: PublicationStatusFilter) =>
    `/admin/publications?status=${status.toLowerCase()}${filter.category ? `&category=${filter.category}` : ""}${filter.q ? `&q=${encodeURIComponent(filter.q)}` : ""}`;

  return (
    <AdminShell admin={admin} current="/admin/publications" preview={{ path: "/publications", title: "Publications preview" }}>
      <PageHeader
        title="Publications"
        lead="Manage publications shown on the website. Drafts stay private until published."
        action={{ href: "/admin/publications/new", label: "Add Publication" }}
      />

      <nav className="admin-filters admin-type-tabs" aria-label="Publication types">
        <Link href={typeHref(null)} className="admin-filter" aria-current={filter.category === null ? "page" : undefined}>
          All types <span className="admin-count">{counts.ALL}</span>
        </Link>
        {TYPE_TABS.map((tab) => (
          <Link
            key={tab.value}
            href={typeHref(tab.value)}
            className="admin-filter"
            aria-current={filter.category === tab.value ? "page" : undefined}
          >
            {tab.label} <span className="admin-count">{typeCounts[tab.value] ?? 0}</span>
          </Link>
        ))}
        {filter.category && !typeTab && (
          <Link href={typeHref(filter.category)} className="admin-filter" aria-current="page">
            {categoryLabels[filter.category]} <span className="admin-count">{typeCounts[filter.category] ?? 0}</span>
          </Link>
        )}
      </nav>

      {params.deleted === "1" && (
        <p className="admin-saved" role="status">
          The publication was deleted. Its PDF and cover image are still in Media.
        </p>
      )}

      <div className="admin-panel-card admin-list-card">
        <div className="admin-list-toolbar">
          <nav className="admin-filters" aria-label="Filter by status">
            {STATUS_FILTERS.map((f) => (
              <Link
                key={f.value}
                href={href(f.value)}
                className="admin-filter"
                aria-current={f.value === filter.status ? "page" : undefined}
              >
                {f.label} <span className="admin-count">{counts[f.value]}</span>
              </Link>
            ))}
          </nav>

          <form action="/admin/publications" className="admin-list-search" role="search">
            <input type="hidden" name="status" value={filter.status.toLowerCase()} />
            <label htmlFor="pub-search" className="sr-only">Search publications by title</label>
            <span className="admin-search-box">
              <Search size={16} aria-hidden="true" />
              <input id="pub-search" type="search" name="q" defaultValue={filter.q} placeholder="Search publications…" />
            </span>
            <label htmlFor="pub-filter-category" className="sr-only">Type</label>
            <select id="pub-filter-category" name="category" defaultValue={filter.category ?? ""}>
              <option value="">All types</option>
              {PUBLICATION_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {categoryLabels[category]}
                </option>
              ))}
            </select>
            <button type="submit" className="admin-button is-secondary">Apply</button>
          </form>
        </div>

        {rows.length === 0 ? (
          <p className="admin-empty admin-list-empty">
            {counts.ALL === 0 ? "No publications yet. Add the first one." : "No publications match this search or filter."}
          </p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table admin-list-table">
              <caption className="sr-only">Publications, newest change first</caption>
              <thead>
                <tr>
                  <th scope="col">Title</th>
                  <th scope="col">Domain</th>
                  <th scope="col">File</th>
                  <th scope="col">Status</th>
                  <th scope="col">Changed</th>
                  <th scope="col"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <div className="admin-list-title">
                        <Thumb src={row.cover} />
                        <span>
                          <Link href={`/admin/publications/${row.id}`}>{row.title}</Link>
                          <small>
                            {row.category ? categoryLabels[row.category] : "Unknown type"}
                            {row.date ? ` · ${formatPublicationDate(row.date)}` : ""}
                          </small>
                        </span>
                      </div>
                    </td>
                    <td>{row.domain ?? <span className="admin-muted-text">Not set</span>}</td>
                    <td>{row.hasFile ? "PDF" : row.hasLink ? "Link" : <span className="admin-muted-text">None yet</span>}</td>
                    <td><StatusPill tone={row.isPublished ? "live" : "draft"}>{row.isPublished ? "Published" : "Draft"}</StatusPill></td>
                    <td className="admin-nowrap">{updatedFormat.format(row.updatedAt)}</td>
                    <td>
                      <RowActions
                        name={row.title}
                        view={row.isPublished ? `/publications/${row.slug}` : null}
                        edit={`/admin/publications/${row.id}`}
                        remove={{ action: deletePublication, id: row.id, question: `Delete "${row.title}"? This cannot be undone. Its PDF and cover stay in Media.` }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <section className="admin-panel-card" id="publication-banners" aria-labelledby="publication-banners-title">
        <div className="admin-card-head">
          <div>
            <h2 id="publication-banners-title">Page banners</h2>
            <p className="admin-card-sub admin-collection-sub">
              The photo behind the heading of the <Link href="/publications" className="admin-link">Publications</Link> pages. Pages of
              the same family share one photo. Choose any image from the{" "}
              <Link href="/admin/media" className="admin-link">Media Manager</Link>, or keep the default photo.
            </p>
          </div>
        </div>
        {PUBLICATION_BANNERS.map((slot) => (
          <ImageSlotPicker key={slot} slot={slot} chosenId={bannerChoices[slot]} library={bannerLibrary} />
        ))}

        <div className="admin-card-head">
          <div>
            <h3>Banner for a single page</h3>
            <p className="admin-card-sub admin-collection-sub">
              Optional. Give one page its own banner photo. A page left on the default keeps the shared family photo above.
            </p>
          </div>
        </div>
        {PAGE_BANNERS.map((slot) => (
          <ImageSlotPicker key={slot} slot={slot} chosenId={bannerChoices[slot]} library={bannerLibrary} />
        ))}

        <div className="admin-card-head">
          <div>
            <h3>Images inside the pages</h3>
            <p className="admin-card-sub admin-collection-sub">
              Photos inside the <Link href="/publications/policy-briefs" className="admin-link">Policy Briefs</Link> and{" "}
              <Link href="/publications/research-articles" className="admin-link">Research Articles</Link> and{" "}
              <Link href="/publications/research-journals" className="admin-link">Research Journals</Link> and{" "}
              <Link href="/publications/research-reports" className="admin-link">Research Reports</Link> and{" "}
              <Link href="/publications/aprf-bulletin" className="admin-link">APRF Bulletin</Link> and{" "}
              <Link href="/publications/policy-recommendations" className="admin-link">Policy Recommendations</Link>, Opinions and Views, Perspective Papers, Review Papers, Study Reports and Blogs, and Blogs pages. Without a photo, the
              page keeps its built-in drawing. The other pages&apos; introductions are annotated diagrams, so they keep their drawings.
            </p>
          </div>
        </div>
        {POLICY_BRIEFS_IMAGES.map((slot) => (
          <ImageSlotPicker key={slot} slot={slot} chosenId={bannerChoices[slot]} library={bannerLibrary} />
        ))}
      </section>

      <div className="admin-panel-card">
        <PublicationPageSettingsEditor page="blogs" title="Blogs" settings={blogsSettings} defaultCards={blogsText.intro.parts} library={bannerLibrary} />
      </div>

      <PageTextCard group="publications" title="Publications page text" />
      <PublicationLayoutEditor initial={layout} />
    </AdminShell>
  );
}
