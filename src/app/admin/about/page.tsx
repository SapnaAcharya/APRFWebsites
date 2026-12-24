import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth/session";
import { getCollectionItems, getTextSections, type TextSection } from "@/lib/admin/content";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import PageTextCard from "../PageTextCard";
import CollectionEditor from "../CollectionEditor";
import TextSectionsEditor from "../TextSectionsEditor";
import ImageSlotPicker from "../ImageSlotPicker";
import IllustrationPreview, { type IllustrationPreviewItem } from "../IllustrationPreview";
import { getMediaLibrary, getSlotChoices } from "@/lib/admin/media";
import type { ImageSlotId } from "@/lib/media/slots";
import WorkspaceNav, { type WorkspaceGroup } from "../WorkspaceNav";
import AboutIntroVisualsEditor from "./AboutIntroVisualsEditor";
import { getAboutIntroVisuals } from "@/lib/db/about-intro-visuals";
import { getPageText } from "@/lib/db/page-text";
import { ABOUT_TEXT_PREFIX, aboutText } from "@/content/pages/about";
import ChallengesVisualsEditor from "./ChallengesVisualsEditor";
import { getAboutChallenges } from "@/lib/db/about-challenges";
import PillarsVisualsEditor from "./PillarsVisualsEditor";
import { getAboutPillarsVisuals } from "@/lib/db/about-pillars-visuals";
import ObjectivesVisualsEditor from "./ObjectivesVisualsEditor";
import { getAboutObjectivesVisuals } from "@/lib/db/about-objectives-visuals";
import ValuesVisualsEditor from "./ValuesVisualsEditor";
import { getAboutValuesVisuals } from "@/lib/db/about-values-visuals";
import StoryVisualsEditor from "./StoryVisualsEditor";
import { getAboutStoryVisuals } from "@/lib/db/about-story-visuals";
import AboutMessageEditor from "./AboutMessageEditor";
import { getAboutMessageSettings } from "@/lib/db/about-message-settings";

export const metadata = { title: "About Us" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
 * The About Us screen is a list of parts on the left and the open part on the
 * right (?part=<id>). Each part says which public page it changes, so the live
 * preview follows it.
 */
type Part =
  | { id: string; group: "Lists" | "Page wording"; title: string; page: string; kind: "list"; collection: "pillars" | "values" | "objectives" }
  | { id: string; group: "Lists" | "Page wording"; title: string; page: string; kind: "text"; sections: string[]; lead: string }
  | { id: string; group: "Lists" | "Page wording"; title: string; page: string; kind: "labels" }
  | { id: string; group: "Lists" | "Page wording"; title: string; page: string; kind: "images" }
  | { id: string; group: "Lists" | "Page wording"; title: string; page: string; kind: "message" };

/** The About page's section photos, in page order (Admin picker per slot). */
const ABOUT_PHOTO_SLOTS: ImageSlotId[] = [
  "about.hero", "about.intro", "about.challenges", "about.missionVision", "about.pillars",
  "about.values", "about.objectives", "about.people", "about.finale", "about.banner",
];

/** The photo pickers shown inside each part: the part's own section of the main About page. */
const PART_PHOTOS: Record<string, ImageSlotId[]> = {
  "board-team": ["about.people"],
  pillars: ["about.pillars"],
  values: ["about.values"],
  objectives: ["about.objectives"],
  "text-about": ["about.hero", "about.intro", "about.challenges", "about.missionVision", "about.finale"],
  "text-vision": ["about.missionVision", "about.banner"],
  "text-mission": ["about.missionVision", "about.banner"],
  "text-pillars-page": ["about.pillars", "about.banner"],
  "text-values-page": ["about.values"],
  "text-objectives-page": ["about.objectives"],
};

const PARTS: Part[] = [
  { id: "pillars", group: "Lists", title: "Core pillars", page: "/about/core-pillars", kind: "list", collection: "pillars" },
  { id: "values", group: "Lists", title: "Institutional values", page: "/about/values", kind: "list", collection: "values" },
  { id: "objectives", group: "Lists", title: "Key objectives", page: "/about/objectives", kind: "list", collection: "objectives" },
  {
    id: "text-about",
    group: "Page wording",
    title: "About page",
    page: "/about",
    kind: "text",
    lead: "The main About page, top to bottom: banner, who we are, mission and vision, pillars, values, objectives, people and closing.",
    sections: ["text-hero", "text-intro", "text-mission-road", "text-pillars", "text-values", "text-objectives", "text-people", "text-finale"],
  },
  { id: "message", group: "Page wording", title: "Executive Director's message", page: "/about", kind: "message" },
  { id: "text-vision", group: "Page wording", title: "Vision page", page: "/about/vision", kind: "text", lead: "The wording of /about/vision.", sections: ["text-vision-page"] },
  { id: "text-mission", group: "Page wording", title: "Mission page", page: "/about/mission", kind: "text", lead: "The wording of /about/mission.", sections: ["text-mission-page"] },
  { id: "text-pillars-page", group: "Page wording", title: "Core pillars page", page: "/about/core-pillars", kind: "text", lead: "The wording of /about/core-pillars.", sections: ["text-pillars-page"] },
  { id: "text-values-page", group: "Page wording", title: "Values page", page: "/about/values", kind: "text", lead: "The wording of /about/values.", sections: ["text-values-page"] },
  { id: "text-objectives-page", group: "Page wording", title: "Objectives page", page: "/about/objectives", kind: "text", lead: "The wording of /about/objectives.", sections: ["text-objectives-page"] },
  { id: "labels", group: "Page wording", title: "Buttons & captions", page: "/about", kind: "labels" },
  { id: "photos", group: "Page wording", title: "Section photos", page: "/about", kind: "images" },
];

const ABOUT_ILLUSTRATIONS: Record<string, IllustrationPreviewItem[]> = {
  "text-about": [
    { title: "About APRF building", path: "/about#about-hero", editHref: "/admin/about?part=text-about", editLabel: "Edit About page wording" },
    { title: "Who we are and challenges", path: "/about#introduction", editHref: "/admin/about?part=text-about", editLabel: "Edit About page wording" },
    { title: "Mission and vision road", path: "/about#mission", editHref: "/admin/about?part=text-about", editLabel: "Edit About page wording" },
    { title: "People links", path: "/about#people", editHref: "/admin/people", editLabel: "Manage profiles" },
    { title: "Closing illustration", path: "/about#finale", editHref: "/admin/about?part=text-about", editLabel: "Edit About page wording" },
    { title: "Advisory Board page", path: "/about/advisory-board#board-members", editHref: "/admin/people", editLabel: "Manage profiles" },
    { title: "Team page", path: "/about/team#experts", editHref: "/admin/people", editLabel: "Manage profiles" },
  ],
  pillars: [
    { title: "About page pillars", path: "/about#core-pillars", editHref: "/admin/about?part=pillars", editLabel: "Edit core pillars" },
  ],
  values: [
    { title: "About page values", path: "/about#values", editHref: "/admin/about?part=values", editLabel: "Edit values" },
    { title: "Values page", path: "/about/values#values", editHref: "/admin/about?part=text-values-page", editLabel: "Edit page wording" },
  ],
  objectives: [
    { title: "About page objectives", path: "/about#objectives", editHref: "/admin/about?part=objectives", editLabel: "Edit objectives" },
    { title: "Objectives page", path: "/about/objectives#objectives", editHref: "/admin/about?part=text-objectives-page", editLabel: "Edit page wording" },
  ],
  "text-mission": [
    { title: "Mission page illustration", path: "/about/mission#mission", editHref: "/admin/about?part=text-mission", editLabel: "Edit mission wording" },
  ],
  "text-vision": [
    { title: "Vision page illustration", path: "/about/vision#vision", editHref: "/admin/about?part=text-vision", editLabel: "Edit vision wording" },
  ],
};

export default function AdminAboutPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <AboutEditor searchParams={searchParams} />
    </Suspense>
  );
}

async function AboutEditor({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const [library, choices, sections, pillars, values, objectives, storedIntroVisuals, aboutLabels, challengeVisuals, pillarsVisuals, objectivesVisuals, valuesVisuals, storyVisuals, messageSettings] = await Promise.all([
    getMediaLibrary(),
    getSlotChoices(),
    getTextSections("about"),
    getCollectionItems("pillars"),
    getCollectionItems("values"),
    getCollectionItems("objectives"),
    getAboutIntroVisuals(),
    getPageText(ABOUT_TEXT_PREFIX, aboutText),
    getAboutChallenges(),
    getAboutPillarsVisuals(),
    getAboutObjectivesVisuals(),
    getAboutValuesVisuals(),
    getAboutStoryVisuals(),
    getAboutMessageSettings(),
  ]);
  const introVisuals = storedIntroVisuals.configured ? storedIntroVisuals : {
    ...storedIntroVisuals,
    zones: aboutLabels.intro.zones.map((zone, i) => ({
      ...storedIntroVisuals.zones[i % storedIntroVisuals.zones.length],
      label: zone.label,
      items: zone.items.map((text, j) => ({ ...storedIntroVisuals.zones[i % storedIntroVisuals.zones.length].items[j % storedIntroVisuals.zones[i % storedIntroVisuals.zones.length].items.length], text })),
    })),
  };
  const lists = { pillars, values, objectives };
  // wording sections that belong to none of the pages above (normally none)
  const placed = new Set(PARTS.flatMap((p) => (p.kind === "text" ? p.sections : [])));
  const otherSections = sections.filter((s) => !placed.has(s.id));
  const parts: Part[] = [
    ...PARTS,
    ...(otherSections.length ? [{ id: "text-other", group: "Page wording", title: "Other text", page: "/about", kind: "text", lead: "Text that belongs to no page above.", sections: otherSections.map((s) => s.id) } satisfies Part] : []),
  ];

  const detail = (part: Part) => {
    if (part.kind === "list") {
      const items = lists[part.collection];
      const hidden = items.filter((i) => !i.isActive).length;
      return `${items.length} item${items.length === 1 ? "" : "s"}${hidden ? ` · ${hidden} hidden` : ""}`;
    }
    if (part.kind === "images") return `${ABOUT_PHOTO_SLOTS.filter((s) => choices[s] !== null).length} of ${ABOUT_PHOTO_SLOTS.length} set`;
    if (part.kind === "text") return `${part.sections.length} section${part.sections.length === 1 ? "" : "s"}`;
    return undefined;
  };
  const groups: WorkspaceGroup[] = (["Lists", "Page wording"] as const).map((title) => ({
    title,
    items: parts
      .filter((p) => p.group === title)
      .map((p) => ({ id: p.id, label: p.title, detail: detail(p), marker: String(parts.indexOf(p) + 1).padStart(2, "0") })),
  }));

  const asked = typeof params.part === "string" ? params.part : "";
  const current = parts.find((p) => p.id === asked) ?? parts[0];
  const index = parts.indexOf(current);
  const byId = new Map<string, TextSection>(sections.map((s) => [s.id, s]));

  return (
    <AdminShell admin={admin} current="/admin/about" preview={{ path: current.page, title: `${current.title} preview` }} previewPlacement="bottom">
      <PageHeader
        title="About Us Management"
        lead="Edit a part and save to update the About pages."
        view={{ href: current.page, label: "View page" }}
      />

      <div className="admin-workspace">
        <WorkspaceNav label="About Us parts" groups={groups} selected={current.id} />

        <div className="admin-workspace-main">
          {current.kind !== "images" && PART_PHOTOS[current.id] && (
            <section className="admin-panel-card" id="part-photos" aria-labelledby="part-photos-title">
              <div className="admin-card-head">
                <div>
                  <h3 id="part-photos-title">Photo for this part</h3>
                  <p className="admin-card-sub admin-collection-sub">
                    Laid softly over this section of the main About page. Choose any image from the Media library, or “No photo”.
                  </p>
                </div>
              </div>
              <div className="admin-slot-list">
                {PART_PHOTOS[current.id].map((slot) => (
                  <ImageSlotPicker key={slot} slot={slot} chosenId={choices[slot]} library={library} />
                ))}
              </div>
            </section>
          )}

          {current.kind === "list" && (
            <>
              {current.collection === "pillars" && <PillarsVisualsEditor settings={pillarsVisuals} pillars={pillars} />}
              {current.collection === "objectives" && <ObjectivesVisualsEditor settings={objectivesVisuals} objectives={objectives} library={library.filter((m) => m.mimeType.startsWith("image/"))} />}
              {current.collection === "values" && <ValuesVisualsEditor settings={valuesVisuals} values={values} library={library.filter((m) => m.mimeType.startsWith("image/"))} />}
              <CollectionEditor collection={current.collection} />
              {ABOUT_ILLUSTRATIONS[current.id] && <IllustrationPreview items={ABOUT_ILLUSTRATIONS[current.id]} />}
            </>
          )}

          {current.kind === "text" && (
            <>
              {current.id === "text-about" && <><AboutIntroVisualsEditor settings={introVisuals} library={library.filter((m) => m.mimeType.startsWith("image/"))} /><ChallengesVisualsEditor settings={challengeVisuals} /><StoryVisualsEditor settings={storyVisuals} library={library.filter((m) => m.mimeType.startsWith("image/"))} /></>}
              <section className="admin-panel-card" id={current.id} aria-labelledby={`${current.id}-title`}>
                <div className="admin-card-head">
                  <div>
                    <h2 id={`${current.id}-title`}>
                      <span className="admin-part-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span> {current.title}: wording
                    </h2>
                    <p className="admin-card-sub admin-collection-sub">{current.lead} Open a section to edit it.</p>
                  </div>
                </div>
                <div className="admin-fold-stack">
                  <TextSectionsEditor sections={current.sections.flatMap((id) => byId.get(id) ?? [])} collapsed openFirst />
                </div>
              </section>
              {ABOUT_ILLUSTRATIONS[current.id] && <IllustrationPreview items={ABOUT_ILLUSTRATIONS[current.id]} />}
            </>
          )}

          {current.kind === "images" && (
            <section className="admin-panel-card" id="photos" aria-labelledby="photos-title">
              <div className="admin-card-head">
                <div>
                  <h2 id="photos-title">
                    <span className="admin-part-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span> Section photos
                  </h2>
                  <p className="admin-card-sub admin-collection-sub">
                    An optional photo laid softly over each section of the About page, in page order. Leave a section on “No photo” to keep it plain.
                  </p>
                </div>
              </div>
              <div className="admin-slot-list">
                {ABOUT_PHOTO_SLOTS.map((slot) => (
                  <ImageSlotPicker key={slot} slot={slot} chosenId={choices[slot]} library={library} />
                ))}
              </div>
            </section>
          )}

          {current.kind === "message" && (
            <>
              <AboutMessageEditor settings={messageSettings} library={library} />
              <PageTextCard
                group="about"
                id="message-text"
                title="Executive Director's message: wording"
                lead="The heading, the large quote, the paragraphs and the signature."
                only={["about-message"]}
              />
            </>
          )}

          {current.kind === "labels" && <PageTextCard group="about" id="graphic-text" title="Buttons, labels and captions" />}
        </div>
      </div>
    </AdminShell>
  );
}
