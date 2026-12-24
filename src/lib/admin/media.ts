import "server-only";

import { prisma } from "@/app/lib/prisma";
import { IMAGE_SLOTS, IMAGE_SLOT_PREFIX, slotContentKey, type ImageSlotId } from "@/lib/media/slots";
import { HOME_HERO_FLOW_KEY, HOME_HERO_FLOW_STAGES, type HomeHeroFlowStageId } from "@/lib/content/home-hero-flow";
import { HOME_RESEARCH_DOMAIN_SLUGS, HOME_RESEARCH_VISUALS_KEY } from "@/lib/content/home-research-visuals";
import { HOME_COLLABORATION_VISUALS_KEY } from "@/lib/content/home-collaboration";
import { PUBLICATION_PAGE_SETTINGS_PREFIX } from "@/lib/content/publication-page-settings";
import { ABOUT_MESSAGE_SETTINGS_KEY } from "@/lib/content/about-message-settings";
import { ABOUT_INTRO_VISUALS_KEY } from "@/lib/content/about-intro-visuals";
import { ABOUT_OBJECTIVES_VISUALS_KEY } from "@/lib/content/about-objectives-visuals";
import { ABOUT_VALUES_VISUALS_KEY } from "@/lib/content/about-values-visuals";
import { ABOUT_STORY_VISUALS_KEY } from "@/lib/content/about-story-visuals";
import { HOME_VISION_MISSION_VISUALS_KEY } from "@/lib/content/home-vision-mission";
import { RESEARCH_VISUAL_SETTINGS_KEY } from "@/lib/content/research-visual-settings";

/*
 * Admin-side reads for the Media library (never cached: the admin always
 * sees the current state).
 */

/** What an editable copy of a built-in image is called, so the original and its copy are easy to tell apart. */
export const COPY_PREFIX = "Copy of ";

/** Longest image description (alt text) the admin may enter. */
export const MAX_ALT_TEXT = 250;

export type MediaItem = {
  id: number;
  source: string;
  path: string;
  /** "image/webp" or "application/pdf". */
  mimeType: string;
  originalName: string;
  size: number;
  width: number | null;
  height: number | null;
  altText: string;
  createdAt: Date;
  uploadedBy: string | null;
  usedIn: string[];
};

/**
 * Where each upload is used: Map of Media id to labels. Covers image places,
 * publications, projects, events, people profiles, research areas, homepage
 * illustrations, and pages' share pictures (Admin → Search and sharing).
 */
export async function getMediaUsage(): Promise<Map<number, string[]>> {
  const [rows, flowRow, researchVisualRow, vmVisualRow, collaborationRow, aboutIntroRow, aboutObjectivesRow, aboutValuesRow, aboutStoryRow, policyResearchVisualRow, publications, events, eventPhotos, eventResources, projects, projectPhotos, projectResources, people, researchAreas, pageSeo, mediaPaths] = await Promise.all([
    prisma.siteContent.findMany({
      where: { key: { startsWith: IMAGE_SLOT_PREFIX } },
      select: { key: true, content: true },
    }),
    prisma.siteContent.findUnique({ where: { key: HOME_HERO_FLOW_KEY }, select: { content: true } }),
    prisma.siteContent.findUnique({ where: { key: HOME_RESEARCH_VISUALS_KEY }, select: { content: true } }),
    prisma.siteContent.findUnique({ where: { key: HOME_VISION_MISSION_VISUALS_KEY }, select: { content: true } }),
    prisma.siteContent.findUnique({ where: { key: HOME_COLLABORATION_VISUALS_KEY }, select: { content: true } }),
    prisma.siteContent.findUnique({ where: { key: ABOUT_INTRO_VISUALS_KEY }, select: { content: true } }),
    prisma.siteContent.findUnique({ where: { key: ABOUT_OBJECTIVES_VISUALS_KEY }, select: { content: true } }),
    prisma.siteContent.findUnique({ where: { key: ABOUT_VALUES_VISUALS_KEY }, select: { content: true } }),
    prisma.siteContent.findUnique({ where: { key: ABOUT_STORY_VISUALS_KEY }, select: { content: true } }),
    prisma.siteContent.findUnique({ where: { key: RESEARCH_VISUAL_SETTINGS_KEY }, select: { content: true } }),
    prisma.publication.findMany({
      where: { OR: [{ coverId: { not: null } }, { fileId: { not: null } }] },
      select: { title: true, coverId: true, fileId: true },
    }),
    prisma.event.findMany({ where: { coverId: { not: null } }, select: { title: true, coverId: true } }),
    prisma.eventPhoto.findMany({ select: { mediaId: true, event: { select: { title: true } } } }),
    prisma.eventResource.findMany({
      where: { fileId: { not: null } },
      select: { fileId: true, event: { select: { title: true } } },
    }),
    prisma.project.findMany({ where: { coverId: { not: null } }, select: { title: true, coverId: true } }),
    prisma.projectPhoto.findMany({ select: { mediaId: true, project: { select: { title: true } } } }),
    prisma.projectResource.findMany({
      where: { fileId: { not: null } },
      select: { fileId: true, project: { select: { title: true } } },
    }),
    prisma.teamMember.findMany({ where: { image: { not: null } }, select: { name: true, image: true } }),
    prisma.researchArea.findMany({ where: { imageId: { not: null } }, select: { title: true, domain: { select: { slug: true } }, imageId: true } }),
    prisma.pageSeo.findMany({ where: { imageId: { not: null } }, select: { path: true, imageId: true } }),
    prisma.media.findMany({ select: { id: true, path: true } }),
  ]);

  const usage = new Map<number, string[]>();
  const add = (id: number, label: string) => usage.set(id, [...(usage.get(id) ?? []), label]);

  for (const slot of Object.keys(IMAGE_SLOTS) as ImageSlotId[]) {
    const row = rows.find((r) => r.key === slotContentKey(slot));
    const id = Number(row?.content);
    if (!row || !Number.isInteger(id)) continue;
    add(id, IMAGE_SLOTS[slot].label);
  }
  if (flowRow) {
    try {
      const flow: unknown = JSON.parse(flowRow.content);
      if (typeof flow === "object" && flow !== null && "stages" in flow && Array.isArray(flow.stages)) {
        for (const stage of flow.stages) {
          if (typeof stage !== "object" || stage === null || !("mediaId" in stage) || !("id" in stage)) continue;
          const id = Number(stage.mediaId);
          const stageId = String(stage.id) as HomeHeroFlowStageId;
          if (Number.isInteger(id) && HOME_HERO_FLOW_STAGES.includes(stageId)) add(id, `Homepage hero illustration: ${stageId}`);
        }
      }
    } catch {
      // Ignore invalid legacy settings; the public component falls back to its defaults too.
    }
  }
  if (researchVisualRow) {
    try {
      const visuals: unknown = JSON.parse(researchVisualRow.content);
      if (typeof visuals === "object" && visuals !== null && "artwork" in visuals && typeof visuals.artwork === "object" && visuals.artwork !== null) {
        const artworkBySlug = visuals.artwork as Record<string, unknown>;
        for (const slug of HOME_RESEARCH_DOMAIN_SLUGS) {
          const artwork = artworkBySlug[slug];
          if (typeof artwork !== "object" || artwork === null || !("mediaId" in artwork)) continue;
          const id = Number(artwork.mediaId);
          if (Number.isInteger(id)) add(id, `Homepage research diagram: ${slug}`);
        }
      }
    } catch {
      // Ignore invalid saved appearance settings.
    }
  }
  if (vmVisualRow) {
    try {
      const visuals: unknown = JSON.parse(vmVisualRow.content);
      if (typeof visuals === "object" && visuals !== null) {
        const data = visuals as Record<string, unknown>;
        for (const kind of ["missionArtwork", "visionArtwork"]) {
          if (!Array.isArray(data[kind])) continue;
          data[kind].forEach((entry, index) => {
            if (typeof entry !== "object" || entry === null || !("mediaId" in entry)) return;
            const id = Number(entry.mediaId);
            if (Number.isInteger(id) && id > 0) add(id, `Homepage Vision & Mission ${kind === "missionArtwork" ? "milestone" : "vision tag"} ${index + 1}`);
          });
        }
      }
    } catch { /* Ignore invalid saved appearance settings. */ }
  }
  if (collaborationRow) {
    try {
      const settings: unknown = JSON.parse(collaborationRow.content);
      if (typeof settings === "object" && settings !== null && "ways" in settings && Array.isArray(settings.ways)) {
        settings.ways.forEach((way, index) => {
          if (typeof way !== "object" || way === null || !("mediaId" in way)) return;
          const id = Number(way.mediaId);
          if (Number.isInteger(id) && id > 0) add(id, `Homepage collaboration option ${index + 1}`);
        });
      }
    } catch { /* Ignore invalid saved settings. */ }
  }
  const pageSettingsRows = await prisma.siteContent.findMany({ where: { key: { startsWith: PUBLICATION_PAGE_SETTINGS_PREFIX } }, select: { key: true, content: true } });
  for (const row of pageSettingsRows) {
    try {
      const settings: unknown = JSON.parse(row.content);
      if (typeof settings === "object" && settings !== null && "cards" in settings && Array.isArray(settings.cards)) {
        settings.cards.forEach((card, index) => {
          if (typeof card !== "object" || card === null || !("mediaId" in card)) return;
          const id = Number(card.mediaId);
          if (Number.isInteger(id) && id > 0) add(id, `${row.key.slice(PUBLICATION_PAGE_SETTINGS_PREFIX.length)} page About card ${index + 1}`);
        });
      }
    } catch { /* Ignore invalid saved settings. */ }
  }
  const aboutMessageRow = await prisma.siteContent.findUnique({ where: { key: ABOUT_MESSAGE_SETTINGS_KEY }, select: { content: true } });
  if (aboutMessageRow) {
    try {
      const settings: unknown = JSON.parse(aboutMessageRow.content);
      if (typeof settings === "object" && settings !== null && "portraitMediaId" in settings) {
        const id = Number(settings.portraitMediaId);
        if (Number.isInteger(id) && id > 0) add(id, "About page: Executive Director's portrait");
      }
    } catch { /* Ignore invalid saved settings. */ }
  }
  if (aboutIntroRow) {
    try {
      const settings: unknown = JSON.parse(aboutIntroRow.content);
      if (typeof settings === "object" && settings !== null && "zones" in settings && Array.isArray(settings.zones)) {
        (settings.zones as unknown[]).forEach((zone, zi) => {
          if (typeof zone !== "object" || zone === null || !("items" in zone) || !Array.isArray(zone.items)) return;
          (zone.items as unknown[]).forEach((item, ii) => {
            if (typeof item !== "object" || item === null || !("mediaId" in item)) return;
            const id = Number(item.mediaId);
            if (Number.isInteger(id) && id > 0) add(id, `About introduction zone ${zi + 1}, item ${ii + 1}`);
          });
        });
      }
    } catch { /* Ignore invalid saved settings. */ }
  }
  if (aboutObjectivesRow) {
    try {
      const settings: unknown = JSON.parse(aboutObjectivesRow.content);
      if (typeof settings === "object" && settings !== null && "artwork" in settings && typeof settings.artwork === "object" && settings.artwork !== null) {
        for (const [key, item] of Object.entries(settings.artwork)) {
          if (typeof item !== "object" || item === null || !("mediaId" in item)) continue;
          const id = Number(item.mediaId);
          if (Number.isInteger(id) && id > 0) add(id, `About objective illustration: ${key}`);
        }
      }
    } catch { /* Ignore invalid saved settings. */ }
  }
  if (aboutValuesRow) {
    try {
      const settings: unknown = JSON.parse(aboutValuesRow.content);
      if (typeof settings === "object" && settings !== null && "artwork" in settings && typeof settings.artwork === "object" && settings.artwork !== null) {
        for (const [key, item] of Object.entries(settings.artwork)) {
          if (typeof item !== "object" || item === null || !("mediaId" in item)) continue;
          const id = Number(item.mediaId);
          if (Number.isInteger(id) && id > 0) add(id, `About value compass image: ${key}`);
        }
      }
    } catch { /* Ignore invalid saved settings. */ }
  }
  if (aboutStoryRow) {
    try {
      const settings: unknown = JSON.parse(aboutStoryRow.content);
      if (typeof settings === "object" && settings !== null && "people" in settings && typeof settings.people === "object" && settings.people !== null && "artwork" in settings.people && typeof settings.people.artwork === "object" && settings.people.artwork !== null) {
        for (const [key, item] of Object.entries(settings.people.artwork)) {
          if (typeof item !== "object" || item === null || !("mediaId" in item)) continue;
          const id = Number(item.mediaId);
          if (Number.isInteger(id) && id > 0) add(id, `About people illustration: ${key}`);
        }
      }
    } catch { /* Ignore invalid saved settings. */ }
  }
  if (policyResearchVisualRow) {
    try {
      const settings: unknown = JSON.parse(policyResearchVisualRow.content);
      if (typeof settings === "object" && settings !== null && "hub" in settings && typeof settings.hub === "object" && settings.hub !== null && "images" in settings.hub && typeof settings.hub.images === "object" && settings.hub.images !== null) {
        for (const [domain, item] of Object.entries(settings.hub.images)) {
          if (typeof item === "object" && item !== null && "mediaId" in item) { const id = Number(item.mediaId); if (Number.isInteger(id)) add(id, `Policy Research domain image: ${domain}`); }
        }
      }
      if (typeof settings === "object" && settings !== null && "journeys" in settings && typeof settings.journeys === "object" && settings.journeys !== null) {
        for (const [domain, journey] of Object.entries(settings.journeys)) {
          if (typeof journey !== "object" || journey === null || !("images" in journey) || typeof journey.images !== "object" || journey.images === null) continue;
          for (const [stage, item] of Object.entries(journey.images)) {
            if (typeof item === "object" && item !== null && "mediaId" in item) { const id = Number(item.mediaId); if (Number.isInteger(id)) add(id, `Policy Research ${domain} journey stage ${Number(stage) + 1}`); }
          }
        }
      }
    } catch { /* Ignore invalid visual settings; the public page uses designed defaults. */ }
  }
  for (const p of publications) {
    if (p.coverId !== null) add(p.coverId, `Publication cover: ${p.title}`);
    if (p.fileId !== null) add(p.fileId, `Publication file: ${p.title}`);
  }
  for (const e of events) if (e.coverId !== null) add(e.coverId, `Event cover: ${e.title}`);
  for (const p of eventPhotos) add(p.mediaId, `Event photo: ${p.event.title}`);
  for (const r of eventResources) if (r.fileId !== null) add(r.fileId, `Event resource: ${r.event.title}`);
  for (const project of projects) if (project.coverId !== null) add(project.coverId, `Project cover: ${project.title}`);
  for (const photo of projectPhotos) add(photo.mediaId, `Project photo: ${photo.project.title}`);
  for (const resource of projectResources) if (resource.fileId !== null) add(resource.fileId, `Project resource: ${resource.project.title}`);
  const idsByPath = new Map(mediaPaths.map((media) => [media.path, media.id]));
  for (const person of people) {
    const id = person.image ? idsByPath.get(person.image) : undefined;
    if (id) add(id, `Profile portrait: ${person.name}`);
  }
  for (const area of researchAreas) if (area.imageId !== null) add(area.imageId, `Research area image: ${area.title} (${area.domain.slug})`);
  for (const page of pageSeo) if (page.imageId !== null) add(page.imageId, `Share picture: ${page.path}`);
  return usage;
}

/** Every uploaded image, newest first, with where it is used. */
export async function getMediaLibrary(): Promise<MediaItem[]> {
  const [rows, usage] = await Promise.all([
    prisma.media.findMany({
      orderBy: { createdAt: "desc" },
      include: { uploadedBy: { select: { name: true } } },
    }),
    getMediaUsage(),
  ]);

  return rows.map((row) => ({
    id: row.id,
    source: row.source,
    path: row.path,
    mimeType: row.mimeType,
    originalName: row.originalName,
    size: row.size,
    width: row.width,
    height: row.height,
    altText: row.altText ?? "",
    createdAt: row.createdAt,
    uploadedBy: row.uploadedBy?.name ?? null,
    usedIn: usage.get(row.id) ?? [],
  }));
}

/** The Media id chosen for each image place, or null for the default photo. */
export async function getSlotChoices(): Promise<Record<ImageSlotId, number | null>> {
  const usage = await prisma.siteContent.findMany({
    where: { key: { startsWith: IMAGE_SLOT_PREFIX } },
    select: { key: true, content: true },
  });

  const result = {} as Record<ImageSlotId, number | null>;
  for (const slot of Object.keys(IMAGE_SLOTS) as ImageSlotId[]) {
    const id = Number(usage.find((r) => r.key === slotContentKey(slot))?.content);
    result[slot] = Number.isInteger(id) ? id : null;
  }
  return result;
}

/** "1.2 MB", "340 KB". */
export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
