import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getHomeTextSections, type TextSection } from "@/lib/admin/content";
import { getMediaLibrary, getSlotChoices } from "@/lib/admin/media";
import { getPageTextSections } from "@/lib/admin/page-text";
import {
  HOME_HIDDEN_KEY,
  HOME_ORDER_KEY,
  HOME_SECTIONS,
  parseBlockOrder,
  parseHiddenSections,
  type HomeBlockId,
  type HomeSectionId,
} from "@/lib/content/home-sections";
import type { ImageSlotId } from "@/lib/media/slots";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import ImageSlotPicker from "../ImageSlotPicker";
import IllustrationPreview, { type IllustrationPreviewItem } from "../IllustrationPreview";
import WorkspaceNav from "../WorkspaceNav";
import CollectionEditor from "../CollectionEditor";
import TextSectionsEditor from "../TextSectionsEditor";
import ResearchDomainsEditor from "./ResearchDomainsEditor";
import HomeSectionsForm from "./HomeSectionsForm";
import HeroFlowEditor from "./HeroFlowEditor";
import HowWeWorkVisualsEditor from "./HowWeWorkVisualsEditor";
import VisionMissionVisualsEditor from "./VisionMissionVisualsEditor";
import CollaborationEditor from "./CollaborationEditor";
import AboutGlanceEditor from "./AboutGlanceEditor";
import { getHomeHeroFlow } from "@/lib/db/home-hero-flow";
import { getHomeVisionMissionVisuals } from "@/lib/db/home-vision-mission";
import { getHomeCollaborationSettings } from "@/lib/db/home-collaboration";
import { getHomeAboutGlance } from "@/lib/db/home-about-glance";
import { getPageText } from "@/lib/db/page-text";
import { HOME_TEXT_PREFIX, homeText } from "@/content/pages/home";
import { restorePageTextSection, savePageText } from "../page-text-actions";

export const metadata = { title: "Homepage" };

/*
 * The Homepage screen follows the homepage itself: one card per section, top
 * to bottom, each with everything of that section (images, text, list items,
 * the words in its graphic and where its buttons go).
 *   text   – main wording (SiteContent "home.*", a section of getHomeTextSections)
 *   labels – words in the graphic and button links (page text "page.home.*")
 */
type Part = {
  id: string;
  /** the movable block it belongs to (the hero and the section menu stay put) */
  block?: HomeBlockId;
  title: string;
  lead: string;
  anchor: string;
  switchId?: HomeSectionId;
  text?: string;
  labels?: string;
  labelsTitle?: string;
  images?: ImageSlotId[];
  extra?: ReactNode;
  illustrations?: IllustrationPreviewItem[];
};

const PARTS: Part[] = [
  {
    id: "part-hero",
    title: "Top of the page",
    lead: "The first thing visitors see: background photo, heading, description, two buttons and the evidence-to-impact graphic.",
    anchor: "overview",
    images: ["home.hero"],
    text: "hero",
    labels: "hero",
    labelsTitle: "Graphic, location and button links",
    illustrations: [{ title: "Evidence-to-impact flow", path: "/#hero-flow", editHref: "/admin/homepage?part=part-hero", editLabel: "Edit top of the page" }],
  },
  {
    id: "part-about",
    block: "about",
    title: "About APRF",
    lead: "Who APRF is: heading, photo, About text and the challenges graphic.",
    anchor: "about",
    switchId: "about",
    images: ["home.about"],
    text: "about",
    labels: "about",
    extra: <AboutGlanceEditorSlot />,
    illustrations: [{ title: "About APRF graphic", path: "/#about-glance", editHref: "/admin/homepage?part=part-about", editLabel: "Edit About APRF" }],
    labelsTitle: "Challenges graphic and “Read more” link",
  },
  {
    id: "part-how",
    block: "about",
    title: "How APRF works",
    lead: "The steps under the About text.",
    anchor: "about",
    switchId: "howWeWork",
    images: ["home.howWeWork"],
    text: "how-we-work",
    extra: <><CollectionEditor collection="steps" embedded /><HowWeWorkVisualsEditor /></>,
    illustrations: [{ title: "How APRF works steps", path: "/#how-we-work", editHref: "/admin/homepage?part=part-how", editLabel: "Edit the steps" }],
  },
  {
    id: "part-foundation",
    block: "foundation",
    title: "Core pillars tree",
    lead: "The growing tree with APRF's core pillars.",
    anchor: "about",
    switchId: "foundation",
    images: ["home.foundation"],
    text: "foundation",
    illustrations: [{ title: "Core pillars tree", path: "/#foundation", editHref: "/admin/homepage?part=part-foundation", editLabel: "Edit the tree labels" }],
    extra: (
      <p className="admin-help admin-part-note">
        The pillars in the tree are edited under{" "}
        <Link href="/admin/about?part=pillars" className="admin-link">About Us → Core pillars</Link> (each pillar&apos;s
        “Homepage tree label”).
      </p>
    ),
  },
  {
    id: "part-research",
    block: "research",
    title: "Research domains",
    lead: "The three research domain cards and the shared-purpose graphic.",
    anchor: "research-domains",
    switchId: "research",
    images: ["home.research.economic", "home.research.social", "home.research.environmental"],
    text: "research",
    labels: "research",
    labelsTitle: "Card labels and shared-purpose graphic",
    extra: <ResearchDomainsEditor embedded />,
    illustrations: [{ title: "Research domains graphic", path: "/#domain-converge", editHref: "/admin/homepage?part=part-research", editLabel: "Edit research domains" }],
  },
  {
    id: "part-vision",
    block: "visionMission",
    title: "Vision & mission",
    lead: "APRF's official vision and mission in two clear, illustrated cards.",
    anchor: "vision-mission",
    switchId: "visionMission",
    text: "vision-mission",
    labels: "visionMission",
    labelsTitle: "Mission and vision item labels and links",
    extra: <VisionMissionVisualsEditorSlot />,
    illustrations: [{ title: "Vision and mission cards", path: "/#vision-mission-cards", editHref: "/admin/homepage?part=part-vision", editLabel: "Edit vision and mission" }],
  },
  {
    id: "part-collaborate",
    block: "collaborate",
    title: "Collaborate",
    lead: "The end of the page: ways to work with APRF and where each option's button goes.",
    anchor: "collaborate",
    switchId: "collaborate",
    images: ["home.collaborate"],
    text: "collaborate",
    labels: "collaborate",
    labelsTitle: "Ways to work with APRF and button links",
    extra: <CollaborationEditorSlot />,
    illustrations: [{ title: "Collaboration illustration", path: "/#collaboration-art", editHref: "/admin/homepage?part=part-collaborate", editLabel: "Edit collaboration" }],
  },
  {
    id: "part-menu",
    title: "Section menu",
    lead: "The small chapter menu on the right edge of the homepage (wide screens).",
    anchor: "overview",
    labels: "chapters",
    labelsTitle: "Chapter names",
  },
];

const titled = (section: TextSection, title: string): TextSection => ({ ...section, title });

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/* the left list also has the layout card and, when there is any, leftover text */
const LAYOUT_ID = "sections";
const OTHER_ID = "other-text";

export default function AdminHomepagePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <HomepageEditor searchParams={searchParams} />
    </Suspense>
  );
}

async function VisionMissionVisualsEditorSlot() {
  const [settings, library] = await Promise.all([getHomeVisionMissionVisuals(), getMediaLibrary()]);
  return <VisionMissionVisualsEditor settings={settings} library={library} />;
}

async function CollaborationEditorSlot() {
  const [settings, library, pageText] = await Promise.all([getHomeCollaborationSettings(), getMediaLibrary(), getPageText(HOME_TEXT_PREFIX, homeText)]);
  return <CollaborationEditor settings={settings} library={library} legacy={pageText.collaborate} />;
}

async function AboutGlanceEditorSlot() {
  const [settings, pageText] = await Promise.all([getHomeAboutGlance(), getPageText(HOME_TEXT_PREFIX, homeText)]);
  return <AboutGlanceEditor settings={settings} legacy={pageText.about} />;
}

async function HomepageEditor({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const [textSections, labelSections, library, choices, layoutRows, heroFlow] = await Promise.all([
    getHomeTextSections(),
    getPageTextSections("home"),
    getMediaLibrary(),
    getSlotChoices(),
    prisma.siteContent.findMany({
      where: { key: { in: [HOME_HIDDEN_KEY, HOME_ORDER_KEY] } },
      select: { key: true, content: true },
    }),
    getHomeHeroFlow(),
  ]);
  const layout = new Map(layoutRows.map((r) => [r.key, r.content]));
  const hidden = parseHiddenSections(layout.get(HOME_HIDDEN_KEY));
  const order = parseBlockOrder(layout.get(HOME_ORDER_KEY));
  // the section cards in the homepage's order: top of the page, the blocks as
  // saved (About followed by How APRF works), then the section menu
  const parts = [
    ...PARTS.filter((p) => !p.block && p.id === "part-hero"),
    ...order.flatMap((block) => PARTS.filter((p) => p.block === block)),
    ...PARTS.filter((p) => !p.block && p.id !== "part-hero"),
  ];
  const textById = new Map(textSections.map((s) => [s.id, s]));
  const labelsById = new Map(labelSections.map((s) => [s.id, s]));
  // homepage text that belongs to no part above (normally none)
  const placed = new Set(PARTS.map((p) => p.text).filter(Boolean));
  const otherText = textSections.filter((s) => !placed.has(s.id));

  // the section being edited (?part=...): the first part when none or an unknown one is asked for
  const asked = typeof params.part === "string" ? params.part : "";
  const known = asked === LAYOUT_ID || (asked === OTHER_ID && otherText.length > 0) || parts.some((p) => p.id === asked);
  const selected = known ? asked : parts[0].id;
  const currentIndex = parts.findIndex((p) => p.id === selected);
  const current = currentIndex >= 0 ? { part: parts[currentIndex], index: currentIndex } : null;

  return (
    <AdminShell admin={admin} current="/admin/homepage" preview={{ path: current ? `/#${current.part.anchor}` : "/", title: "Homepage preview" }} previewPlacement="bottom">
      <PageHeader
        title="Homepage Management"
        lead="Edit a section and save to update the homepage."
        view={{ href: "/", label: "View homepage" }}
      />

      <div className="admin-workspace">
        <WorkspaceNav
          label="Homepage sections"
          selected={selected}
          groups={[
            {
              title: "Sections",
              items: [
                { id: LAYOUT_ID, label: "Order & show", detail: "Which sections, in what order", marker: "⇅" },
                ...parts.map((part, i) => {
                  const off = part.switchId ? hidden.has(part.switchId) : false;
                  return {
                    id: part.id,
                    label: part.title,
                    detail: part.switchId ? (off ? "Hidden on the website" : "Shown") : undefined,
                    marker: String(i + 1).padStart(2, "0"),
                    muted: off,
                  };
                }),
                ...(otherText.length > 0 ? [{ id: OTHER_ID, label: "Other text", marker: "…" }] : []),
              ],
            },
          ]}
        />

        <div className="admin-workspace-main">
          {selected === LAYOUT_ID && (
            <section className="admin-panel-card" id="sections" aria-labelledby="sections-title">
              <div className="admin-card-head">
                <div>
                  <h2 id="sections-title">Show, hide and order sections</h2>
                  <p className="admin-card-sub admin-collection-sub">
                    Tick the sections the homepage shows and use the arrows to change their order, then save. A hidden
                    section keeps its content and can be shown again at any time.
                  </p>
                </div>
              </div>
              <HomeSectionsForm
                order={order}
                hidden={[...hidden]}
                sections={HOME_SECTIONS.map((x) => ({ id: x.id, name: x.name, detail: x.detail }))}
              />
            </section>
          )}

          {current && (() => {
            const part = current.part;
            const text = part.text ? textById.get(part.text) : undefined;
            const labels = part.labels ? labelsById.get(`home-${part.labels}`) : undefined;
            const editableLabels = labels && part.id === "part-hero"
              ? { ...labels, fields: labels.fields.filter((field) => !field.key.includes(".hero.flow")) }
              : labels && part.id === "part-about"
                ? { ...labels, fields: labels.fields.filter((field) => !/\.about\.(?:challenges|empower)\.\d+$/.test(field.key)) }
              : labels && part.id === "part-collaborate"
                ? { ...labels, fields: labels.fields.filter((field) => !field.key.includes(".collaborate.ways.")) }
              : labels;
            const isHidden = part.switchId ? hidden.has(part.switchId) : false;
            return (
              <section
                className={`admin-panel-card admin-home-part${isHidden ? " is-hidden" : ""}`}
                id={part.id}
                aria-labelledby={`${part.id}-title`}
              >
                <div className="admin-card-head">
                  <div>
                    <h2 id={`${part.id}-title`}>
                      <span className="admin-part-number" aria-hidden="true">{String(current.index + 1).padStart(2, "0")}</span>
                      {part.title}
                      {part.switchId && (
                        <span className={`admin-status-pill ${isHidden ? "is-hidden" : "is-live"}`}>{isHidden ? "Hidden" : "Shown"}</span>
                      )}
                    </h2>
                    <p className="admin-card-sub admin-collection-sub">{part.lead}</p>
                  </div>
                  <a href={`/#${part.anchor}`} className="admin-button is-secondary admin-button-link" target="_blank" rel="noreferrer">
                    View <ExternalLink size={14} aria-hidden="true" />
                    <span className="sr-only"> {part.title} on the website (opens in a new tab)</span>
                  </a>
                </div>

                <div className="admin-fold-stack">
                  {part.images && (
                    <div className="admin-slot-list">
                      {part.images.map((slot) => (
                        <ImageSlotPicker key={slot} slot={slot} chosenId={choices[slot]} library={library} />
                      ))}
                    </div>
                  )}
                  {text && <TextSectionsEditor sections={[titled(text, "Text")]} collapsed />}
                  {editableLabels && (
                    <TextSectionsEditor
                      sections={[titled(editableLabels, part.labelsTitle ?? "Labels")]}
                      collapsed
                      action={savePageText}
                      group="home"
                      restore={restorePageTextSection}
                    />
                  )}
                </div>

                {part.extra}
                {part.id === "part-hero" && <HeroFlowEditor settings={heroFlow} library={library} />}
                {part.illustrations && <IllustrationPreview items={part.illustrations} />}
              </section>
            );
          })()}

          {selected === OTHER_ID && otherText.length > 0 && (
            <section className="admin-panel-card" id="other-text" aria-labelledby="other-text-title">
              <div className="admin-card-head">
                <div>
                  <h2 id="other-text-title">Other homepage text</h2>
                </div>
              </div>
              <div className="admin-fold-stack">
                <TextSectionsEditor sections={otherText} collapsed />
              </div>
            </section>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
