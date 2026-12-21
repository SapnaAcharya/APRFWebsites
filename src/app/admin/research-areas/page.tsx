import { Suspense } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, BarChart3, Eye, EyeOff, Leaf, Pencil, Trash2, Users, type LucideIcon } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { getAdminResearchAreas, getResearchAreaUsage, DOMAIN_NAMES } from "@/lib/admin/research-areas";
import { POLICY_DOMAIN_SLUGS, MAX_VISIBLE_AREAS } from "@/components/policy-research/areaRegistry";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import PageTextCard from "../PageTextCard";
import ImageSlotPicker from "../ImageSlotPicker";
import { getMediaLibrary, getSlotChoices } from "@/lib/admin/media";
import { StatusPill } from "../ListParts";
import Field from "../Field";
import SaveForm from "../SaveForm";
import ConfirmSubmit from "../ConfirmSubmit";
import { addResearchArea, deleteResearchArea, moveResearchArea, setResearchAreaVisible } from "../research-area-actions";
import ResearchStageScene from "@/components/policy-research/economic/ResearchStageScenes";
import { getImageSlots } from "@/lib/db/queries";
import { HERO_DOMAINS, HERO_DOMAIN_NAMES, isHeroDomain } from "@/lib/hero-settings";
import HeroSettingsForm from "./HeroSettingsForm";
import InfluenceGraphicForm from "./InfluenceGraphicForm";
import ForcesGraphicForm from "./ForcesGraphicForm";
import ResearchVisualSettingsEditor from "./ResearchVisualSettingsEditor";
import { getResearchVisualSettings } from "@/lib/db/research-visual-settings";

export const metadata = { title: "Research areas" };
const DOMAIN_ICONS: Record<string, LucideIcon> = { economic: BarChart3, social: Users, environmental: Leaf };
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function ResearchAreasPage({ searchParams }: { searchParams: SearchParams }) {
  return <Suspense fallback={<p className="admin-loading">Loading…</p>}><ResearchAreas searchParams={searchParams} /></Suspense>;
}

async function ResearchAreas({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  // the domain open in Hero management (?hero=social), Economic by default
  const heroDomain = isHeroDomain(params.hero) ? params.hero : "economic";
  const [groups, usage, library, choices, slots, researchVisuals] = await Promise.all([
    getAdminResearchAreas(),
    getResearchAreaUsage(),
    getMediaLibrary(),
    getSlotChoices(),
    getImageSlots(),
    getResearchVisualSettings(),
  ]);
  return (
    <AdminShell admin={admin} current="/admin/research-areas" preview={{ path: "/policy-research", title: "Policy Research preview" }}>
      <PageHeader
        title="Policy Research Domains"
        lead="Manage research domains and areas shown on the website."
      />
      {params.deleted === "1" && <p className="admin-saved" role="status">Research area deleted. Any linked projects and publications were kept.</p>}
      <div className="admin-domain-grid">
        {POLICY_DOMAIN_SLUGS.map((domain) => {
          const areas = groups[domain];
          const visible = areas.filter((area) => area.isActive).length;
          const Icon = DOMAIN_ICONS[domain];
          return (
            <section className={`admin-domain-card is-${domain}`} key={domain} aria-labelledby={`research-${domain}-title`}>
              <header className="admin-domain-head">
                <span className="admin-domain-icon" aria-hidden="true"><Icon size={26} /></span>
                <h2 id={`research-${domain}-title`}>{DOMAIN_NAMES[domain]}</h2>
                <p>{visible} of {MAX_VISIBLE_AREAS} areas shown on the website</p>
                <a href={`/policy-research/${domain}`} target="_blank" rel="noopener noreferrer" className="admin-link">
                  View page<span className="sr-only">: {DOMAIN_NAMES[domain]} (opens in a new tab)</span>
                </a>
              </header>

              {areas.length === 0 ? (
                <p className="admin-empty">No areas yet. Add the first one below.</p>
              ) : (
                <ol className="admin-area-list">
                  {areas.map((area, index) => {
                    const used = usage.get(`${domain}|${area.title}`) ?? 0;
                    return (
                      <li key={area.id} className={area.isActive ? undefined : "is-hidden"}>
                        <span className="admin-area-number" aria-hidden="true">{area.number}</span>
                        <span className="admin-area-text">
                          <Link href={`/admin/research-areas/${area.id}`}>{area.title}</Link>
                          <small>
                            {!area.isActive && <StatusPill tone="hidden">Hidden</StatusPill>}
                            {used ? `Used by ${used} ${used === 1 ? "record" : "records"}` : "Not used yet"}
                          </small>
                        </span>
                        <span className="admin-area-actions">
                          <form action={moveResearchArea}>
                            <input type="hidden" name="id" value={area.id} />
                            <input type="hidden" name="direction" value="up" />
                            <button type="submit" className="admin-icon-action" disabled={index === 0}>
                              <ArrowUp size={15} aria-hidden="true" /><span className="sr-only">Move {area.title} up</span>
                            </button>
                          </form>
                          <form action={moveResearchArea}>
                            <input type="hidden" name="id" value={area.id} />
                            <input type="hidden" name="direction" value="down" />
                            <button type="submit" className="admin-icon-action" disabled={index === areas.length - 1}>
                              <ArrowDown size={15} aria-hidden="true" /><span className="sr-only">Move {area.title} down</span>
                            </button>
                          </form>
                          <form action={setResearchAreaVisible}>
                            <input type="hidden" name="id" value={area.id} />
                            <input type="hidden" name="show" value={area.isActive ? "0" : "1"} />
                            <button type="submit" className="admin-icon-action" title={area.isActive ? "Hide" : "Show"}>
                              {area.isActive ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
                              <span className="sr-only">{area.isActive ? "Hide" : "Show"} {area.title}</span>
                            </button>
                          </form>
                          <Link href={`/admin/research-areas/${area.id}`} className="admin-icon-action" title="Edit">
                            <Pencil size={15} aria-hidden="true" /><span className="sr-only">Edit {area.title}</span>
                          </Link>
                          {!area.isOriginal && (
                            <form action={deleteResearchArea}>
                              <input type="hidden" name="id" value={area.id} />
                              <ConfirmSubmit question={`Delete “${area.title}”? Existing projects and publications will be kept without this area.`} className="admin-icon-action is-danger">
                                <Trash2 size={15} aria-hidden="true" /><span className="sr-only">Delete {area.title}</span>
                              </ConfirmSubmit>
                            </form>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}

              <div className="admin-domain-add">
                <SaveForm action={addResearchArea} submitLabel="Add area">
                  <input type="hidden" name="domain" value={domain} />
                  <Field id={`new-${domain}-title`} name="title" label="New research area" kind="text" value="" required />
                </SaveForm>
              </div>
            </section>
          );
        })}
      </div>
      <p className="admin-help">Original areas keep their illustrations and cannot be deleted, only hidden. New areas use a general illustration.</p>

      <ResearchVisualSettingsEditor settings={researchVisuals} library={library.filter((item) => item.mimeType.startsWith("image/"))} />

      <section className="admin-panel-card" id="hero-management" aria-labelledby="hero-management-title">
        <div className="admin-card-head">
          <div>
            <h2 id="hero-management-title">Hero management</h2>
            <p className="admin-card-sub admin-collection-sub">
              The banner at the top of each research page: its text, buttons, photo and look. Empty fields and defaults keep the
              hero exactly as it is now. Photos come from the{" "}
              <Link href="/admin/media" className="admin-link">Media Manager</Link>.
            </p>
          </div>
        </div>
        <nav className="admin-filters admin-hero-tabs" aria-label="Research page">
          {HERO_DOMAINS.map((domain) => (
            <Link
              key={domain}
              href={`/admin/research-areas?hero=${domain}#hero-management`}
              className="admin-filter"
              aria-current={domain === heroDomain ? "page" : undefined}
              scroll={false}
            >
              {HERO_DOMAIN_NAMES[domain].replace(" Policy", "")}
            </Link>
          ))}
        </nav>
        <HeroSettingsForm
          key={heroDomain}
          domain={heroDomain}
          photo={slots[`research.${heroDomain}.hero`].src}
          chosenImageId={choices[`research.${heroDomain}.hero`]}
          animation={slots[`research.${heroDomain}.hero`].animation}
          library={library}
        />
      </section>

      <section className="admin-panel-card" id="economic-graphics" aria-labelledby="economic-graphics-title">
        <div className="admin-card-head">
          <div>
            <h2 id="economic-graphics-title">Economic Policy: graphical content management</h2>
            <p className="admin-card-sub admin-collection-sub">
              The “Economic policies influence” graphic on <Link href="/policy-research/economic#pv-influence" className="admin-link">/policy-research/economic</Link>:
              its headings, the four items and the outcome. Empty fields and defaults keep the graphic exactly as it is now.
            </p>
          </div>
        </div>
        <InfluenceGraphicForm domain="economic" library={library} />

        <div className="admin-card-head admin-graphic-subhead" id="economic-forces">
          <div>
            <h3>Interconnected policy decisions</h3>
            <p className="admin-card-sub admin-collection-sub">
              The ring of economic forces on <Link href="/policy-research/economic#pv-forces" className="admin-link">/policy-research/economic</Link>:
              its section heading, centre, nodes and the text beside it. Empty fields and defaults keep the graphic exactly as it is now.
            </p>
          </div>
        </div>
        <ForcesGraphicForm domain="economic" />
      </section>

      <section className="admin-panel-card" id="social-graphics" aria-labelledby="social-graphics-title">
        <div className="admin-card-head">
          <div>
            <h2 id="social-graphics-title">Social Policy: graphical content management</h2>
            <p className="admin-card-sub admin-collection-sub">
              The “Understanding Social Development” graphics on <Link href="/policy-research/social#social-overview" className="admin-link">/policy-research/social</Link>:
              the “Social policies influence” items and outcome, and the wording around the research areas street. Empty fields and
              defaults keep the graphics exactly as they are now.
            </p>
          </div>
        </div>
        <InfluenceGraphicForm domain="social" library={library} />
      </section>

      <section className="admin-panel-card" id="environmental-graphics" aria-labelledby="environmental-graphics-title">
        <div className="admin-card-head">
          <div>
            <h2 id="environmental-graphics-title">Environmental Policy: graphical content management</h2>
            <p className="admin-card-sub admin-collection-sub">
              The “Understanding Environmental Sustainability” graphics on{" "}
              <Link href="/policy-research/environmental#environmental-overview" className="admin-link">/policy-research/environmental</Link>: the
              “Environmental policies play a role in” items and outcome, and the wording around the research areas valley. Empty
              fields and defaults keep the graphics exactly as they are now.
            </p>
          </div>
        </div>
        <InfluenceGraphicForm domain="environmental" library={library} />
      </section>

      <section className="admin-panel-card" id="illustrations" aria-labelledby="illustrations-title">
        <div className="admin-card-head">
          <div>
            <h2 id="illustrations-title">Research illustrations</h2>
            <p className="admin-card-sub admin-collection-sub">
              Choose an image for the first step of the Economic Policy Research journey. The current illustration remains the default.
            </p>
          </div>
        </div>
        <div className="admin-slot-list">
          <ImageSlotPicker slot="research.economic.stage.identify" chosenId={choices["research.economic.stage.identify"]} library={library} defaultPreview={<ResearchStageScene index={0} />} />
        </div>
      </section>

      <PageTextCard group="research" title="Policy Research page text" />
    </AdminShell>
  );
}
