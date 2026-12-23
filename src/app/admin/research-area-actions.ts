"use server";

import { redirect } from "next/navigation";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { PUBLICATIONS_TAG } from "@/lib/db/publications";
import { slugify } from "@/lib/admin/publications";
import {
  MAX_FOCUS_POINTS,
  MAX_VISIBLE_AREAS,
  isAreaIconKey,
  isPolicyDomainSlug,
  type PolicyDomainSlug,
} from "@/components/policy-research/areaRegistry";
import type { SaveState } from "./content-actions";

/*
 * Admin → Research areas. Each domain shows 1 to MAX_VISIBLE_AREAS areas;
 * the domain pages, the Policy Research overview, the homepage research
 * cards and the publication area trees all follow this list
 * (CACHE_TAGS.researchDomains). The 11 original areas can be hidden but not
 * deleted, as their hand-drawn illustrations belong to them.
 */

const MAX_TITLE = 120;
const MAX_DESCRIPTION = 1500;
const MAX_SUMMARY = 300;
const MAX_FOCUS = 120;

/* Publication.domain / Project.domain spell the domain "Economic" etc. */
const recordDomain = (slug: PolicyDomainSlug) => slug.charAt(0).toUpperCase() + slug.slice(1);

const oneLine = (v: FormDataEntryValue | null) => String(v ?? "").replace(/\s+/g, " ").trim();
const paragraph = (v: FormDataEntryValue | null) => String(v ?? "").replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n").trim();

function readId(formData: FormData): number | null {
  const id = Number(formData.get("id"));
  return Number.isInteger(id) && id > 0 ? id : null;
}

async function audit(adminId: number, action: "CREATE" | "UPDATE" | "DELETE", id: number | string, details: string) {
  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId, action, entity: "ResearchArea", entityId: String(id), details, ipAddress });
}

function afterChange({ records = false } = {}) {
  updateTag(CACHE_TAGS.researchDomains);
  if (records) {
    updateTag(PUBLICATIONS_TAG);
    updateTag(CACHE_TAGS.projects);
  }
  refresh();
}

async function findArea(id: number) {
  const area = await prisma.researchArea.findUnique({
    where: { id },
    select: { id: true, title: true, artKey: true, isActive: true, domainId: true, domain: { select: { slug: true } } },
  });
  return area && isPolicyDomainSlug(area.domain.slug) ? { ...area, domainSlug: area.domain.slug } : null;
}

/** Another area of the domain with the same title (case ignored), if any. */
async function titleTaken(domainId: number, title: string, exceptId?: number) {
  const areas = await prisma.researchArea.findMany({ where: { domainId }, select: { id: true, title: true } });
  return areas.some((a) => a.id !== exceptId && a.title.toLowerCase() === title.toLowerCase());
}

function checkTitle(title: string): string | null {
  if (!title) return "Enter the research area's title.";
  if (title.length > MAX_TITLE) return `The title is too long (most ${MAX_TITLE} characters).`;
  return null;
}

/** Adds an area at the end of a domain, shown, and opens it for editing. */
export async function addResearchArea(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const domainSlug = formData.get("domain");
  if (!isPolicyDomainSlug(domainSlug)) return { error: "Unknown research domain." };
  const title = oneLine(formData.get("title"));
  const titleError = checkTitle(title);
  if (titleError) return { error: titleError };

  const domain = await prisma.researchDomain.findUnique({ where: { slug: domainSlug }, select: { id: true } });
  if (!domain) return { error: "This research domain is missing. Run the database seed, then reload." };
  if (await titleTaken(domain.id, title)) return { error: "This domain already has a research area with that title." };

  const [visible, last] = await Promise.all([
    prisma.researchArea.count({ where: { domainId: domain.id, isActive: true } }),
    prisma.researchArea.aggregate({ where: { domainId: domain.id }, _max: { sortOrder: true } }),
  ]);
  if (visible >= MAX_VISIBLE_AREAS) {
    return { error: `A domain shows at most ${MAX_VISIBLE_AREAS} research areas. Hide or delete one first.` };
  }

  const base = `${domainSlug}-${slugify(title) || "area"}`.slice(0, 90);
  let slug = base;
  for (let n = 2; await prisma.researchArea.findUnique({ where: { slug }, select: { id: true } }); n++) slug = `${base}-${n}`;

  const created = await prisma.researchArea.create({
    data: { domainId: domain.id, title, slug, sortOrder: (last._max.sortOrder ?? 0) + 1, isActive: true },
  });
  await audit(admin.id, "CREATE", created.id, `Added research area "${title}" (${domainSlug})`);
  afterChange();
  redirect(`/admin/research-areas/${created.id}?created=1`);
}

/** Saves an area's title, wording, focus points and icon. */
export async function saveResearchArea(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return { error: "Unknown research area." };
  const area = await findArea(id);
  if (!area) return { error: "This research area no longer exists. Reload the page." };
  const title = oneLine(formData.get("title"));
  const titleError = checkTitle(title);
  if (titleError) return { error: titleError };
  if (await titleTaken(area.domainId, title, id)) return { error: "This domain already has a research area with that title." };

  const description = paragraph(formData.get("description"));
  if (description.length > MAX_DESCRIPTION) return { error: `The description is too long (most ${MAX_DESCRIPTION} characters).` };
  if (!description) return { error: "Enter a description of the research area." };

  const summary = area.domainSlug === "environmental" ? oneLine(formData.get("summary")) : "";
  if (summary.length > MAX_SUMMARY) return { error: `The short description is too long (most ${MAX_SUMMARY} characters).` };

  const focus = String(formData.get("focus") ?? "")
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (focus.length > MAX_FOCUS_POINTS) return { error: `List at most ${MAX_FOCUS_POINTS} focus points.` };
  if (focus.some((f) => f.length > MAX_FOCUS)) return { error: `Each focus point must be ${MAX_FOCUS} characters or fewer.` };

  const icon = String(formData.get("icon") ?? "");
  if (icon && !isAreaIconKey(icon)) return { error: "Choose an icon from the list." };

  const imageIdText = oneLine(formData.get("imageId"));
  let imageId: number | null = null;
  if (imageIdText) {
    imageId = Number(imageIdText);
    if (!Number.isInteger(imageId) || imageId < 1) return { error: "Choose a valid image." };
    const media = await prisma.media.findUnique({ where: { id: imageId }, select: { mimeType: true } });
    if (!media || !media.mimeType.startsWith("image/")) return { error: "The selected image is unavailable. Reload and choose another." };
  }

  const data = {
    title,
    description,
    // Empty string is an explicit choice to hide the optional short summary;
    // NULL means the seed may still fill the approved starting copy.
    summary,
    focus: JSON.stringify(focus),
    icon: icon || null,
    imageId,
  };

  const renamed = title !== area.title;
  const domainName = recordDomain(area.domainSlug);
  await prisma.$transaction(async (tx) => {
    await tx.researchArea.update({ where: { id }, data });
    if (renamed) {
      // publications and projects are filed under the area's title
      await tx.publication.updateMany({ where: { domain: domainName, topic: area.title }, data: { topic: title } });
      await tx.project.updateMany({ where: { domain: domainName, topic: area.title }, data: { topic: title } });
    }
  });
  await audit(admin.id, "UPDATE", id, renamed ? `Renamed "${area.title}" to "${title}" and saved its wording and image` : `Saved "${title}" and its image`);
  afterChange({ records: renamed });
  return {
    ok: true,
    message: renamed
      ? "Saved. Publications and projects filed under the old title now use the new one."
      : "Saved. The research area is updated on the website.",
  };
}

/** Shows or hides an area (each domain keeps 1 to MAX_VISIBLE_AREAS shown). */
export async function setResearchAreaVisible(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return;
  const area = await findArea(id);
  if (!area) return;
  const show = formData.get("show") === "1";
  if (area.isActive === show) return;

  const visible = await prisma.researchArea.count({ where: { domainId: area.domainId, isActive: true } });
  if (show && visible >= MAX_VISIBLE_AREAS) return;
  if (!show && visible <= 1) return;

  await prisma.researchArea.update({ where: { id }, data: { isActive: show } });
  await audit(admin.id, "UPDATE", id, `${show ? "Showed" : "Hid"} "${area.title}"`);
  afterChange();
}

/** Moves an area one place up or down within its domain. */
export async function moveResearchArea(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return;
  const area = await findArea(id);
  if (!area) return;
  const step = formData.get("direction") === "up" ? -1 : 1;

  const ids = (
    await prisma.researchArea.findMany({
      where: { domainId: area.domainId },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: { id: true },
    })
  ).map((a) => a.id);
  const from = ids.indexOf(id);
  const to = from + step;
  if (from < 0 || to < 0 || to >= ids.length) return;
  [ids[from], ids[to]] = [ids[to], ids[from]];

  await prisma.$transaction(ids.map((areaId, i) => prisma.researchArea.update({ where: { id: areaId }, data: { sortOrder: i + 1 } })));
  await audit(admin.id, "UPDATE", id, `Moved "${area.title}" ${step < 0 ? "up" : "down"}`);
  afterChange();
}

/**
 * Deletes an area added in the admin. Publications and projects filed under
 * it keep their record but lose the research area. Original areas can only
 * be hidden.
 */
export async function deleteResearchArea(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = readId(formData);
  if (id === null) return;
  const area = await findArea(id);
  if (!area || area.artKey) return;
  if (area.isActive && (await prisma.researchArea.count({ where: { domainId: area.domainId, isActive: true } })) <= 1) return;

  const domainName = recordDomain(area.domainSlug);
  const [pubs, projects] = await prisma.$transaction([
    prisma.publication.updateMany({ where: { domain: domainName, topic: area.title }, data: { topic: null } }),
    prisma.project.updateMany({ where: { domain: domainName, topic: area.title }, data: { topic: null } }),
    prisma.researchArea.delete({ where: { id } }),
  ]);
  await audit(admin.id, "DELETE", id, `Deleted research area "${area.title}" (${pubs.count} publications, ${projects.count} projects un-filed)`);
  afterChange({ records: pubs.count + projects.count > 0 });
  redirect("/admin/research-areas?deleted=1");
}
