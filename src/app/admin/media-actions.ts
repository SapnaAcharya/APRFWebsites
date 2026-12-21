"use server";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { COPY_PREFIX, MAX_ALT_TEXT, getMediaUsage } from "@/lib/admin/media";
import {
  IMAGE_ANIMATIONS,
  IMAGE_SLOTS,
  animationContentKey,
  animationsFor,
  defaultAnimation,
  isImageAnimationId,
  isImageSlotId,
  slotContentKey,
  type ImageSlotId,
} from "@/lib/media/slots";
import {
  MAX_PDF_BYTES,
  MAX_UPLOAD_BYTES,
  MEDIA_URL_PREFIX,
  PDF_MIME,
  deleteMediaFile,
  checkSvg,
  isPdf,
  MAX_SVG_BYTES,
  processImage,
  writeMediaFile,
} from "@/lib/media/storage";
import type { SaveState } from "./content-actions";

/** Image description: one line, 3 to MAX_ALT_TEXT characters. */
function readAltText(formData: FormData, what = "image"): { value: string } | { error: string } {
  const value = String(formData.get("altText") ?? "").replace(/\s+/g, " ").trim();
  if (value.length < 3) return { error: `Describe the ${what} in a few words (at least 3 characters).` };
  if (value.length > MAX_ALT_TEXT) return { error: `The description is too long (most ${MAX_ALT_TEXT} characters).` };
  return { value };
}

/** The uploaded file's own name, kept only as a label for the admin. */
function cleanFileName(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "";
  return base.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 200) || "image";
}

// ---------------------------------------------------------------------------
// Media library
// ---------------------------------------------------------------------------

export type UploadedImage = { id: number; path: string; originalName: string; altText: string | null; mimeType: string };

/** A checked, ready-to-store file. */
type StoredFile = { data: Buffer; extension: "webp" | "pdf" | "svg"; mimeType: string; width: number | null; height: number | null };

/**
 * The checks every stored file goes through (upload and "Replace file"): what
 * the file is comes from its bytes, not from its name or browser type.
 * Images become WebP, PDFs and SVG drawings are checked and kept as they are.
 */
async function prepareUpload(size: number, bytes: Buffer): Promise<{ error: string } | { pdf: boolean; stored: StoredFile }> {
  if (size === 0) return { error: "Choose an image or PDF." };
  if (size > MAX_PDF_BYTES) return { error: "This file is larger than 20 MB. Choose a smaller file." };
  const pdf = bytes.subarray(0, 5).toString("latin1") === "%PDF-";
  // Real JPG, PNG and WebP files are recognised by their first bytes. Only then is the text
  // "<svg" ignored: design tools often put it in a photo's metadata.
  const head = bytes.subarray(0, 12);
  const raster =
    (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) || // JPEG
    (head[0] === 0x89 && head.subarray(1, 4).toString("latin1") === "PNG") || // PNG
    (head.subarray(0, 4).toString("latin1") === "RIFF" && head.subarray(8, 12).toString("latin1") === "WEBP"); // WebP
  const svg = !pdf && !raster && /<svg[\s>]/i.test(bytes.subarray(0, 2048).toString("utf8"));

  if (pdf) {
    if (!isPdf(bytes)) return { error: "This PDF could not be read. It may be damaged or incomplete." };
    return { pdf, stored: { data: bytes, extension: "pdf", mimeType: PDF_MIME, width: null, height: null } };
  }
  if (svg) {
    if (size > MAX_SVG_BYTES) return { error: "This SVG is larger than 5 MB. Choose a smaller or simpler drawing." };
    try {
      const dims = await checkSvg(bytes);
      return { pdf, stored: { data: bytes, extension: "svg", mimeType: "image/svg+xml", width: dims.width, height: dims.height } };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "This SVG could not be read." };
    }
  }
  if (size > MAX_UPLOAD_BYTES) return { error: "This image is larger than 5 MB. Choose a smaller image." };
  try {
    const processed = await processImage(bytes);
    return { pdf, stored: { data: processed.data, extension: "webp", mimeType: "image/webp", width: processed.width, height: processed.height } };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message.replace("is not a JPG, PNG or WebP image", "is not a JPG, PNG or WebP image, or a PDF") : "This file could not be read.",
    };
  }
}

export async function uploadMedia(_prev: SaveState, formData: FormData): Promise<SaveState & { media?: UploadedImage }> {
  const admin = await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose an image or PDF to upload." };
  if (file.size > MAX_PDF_BYTES) return { error: "This file is larger than 20 MB. Choose a smaller file." };

  const bytes = Buffer.from(await file.arrayBuffer());
  const prepared = await prepareUpload(file.size, bytes);
  if ("error" in prepared) return prepared;
  const { pdf, stored } = prepared;

  const alt = readAltText(formData, pdf ? "document" : "image");
  if ("error" in alt) return alt;

  const fileName = await writeMediaFile(stored.data, stored.extension);
  let media;
  try {
    media = await prisma.media.create({
      data: {
        fileName,
        originalName: cleanFileName(file.name),
        path: `${MEDIA_URL_PREFIX}${fileName}`,
        mimeType: stored.mimeType,
        size: stored.data.length,
        width: stored.width,
        height: stored.height,
        altText: alt.value,
        uploadedById: admin.id,
      },
    });
  } catch (error) {
    await deleteMediaFile(fileName);
    throw error;
  }

  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "CREATE",
    entity: "Media",
    entityId: String(media.id),
    details: `Uploaded ${media.originalName}`,
    ipAddress,
  });

  refresh();
  return {
    ok: true,
    message: pdf ? "Uploaded. You can now choose it as a publication file." : "Uploaded. You can now choose it in the editors.",
    media: { id: media.id, path: media.path, originalName: media.originalName, altText: media.altText, mimeType: media.mimeType },
  };
}

/**
 * Upload from inside an image picker (events, projects, people…): the same
 * checks as the Media Manager, images only. The new image is added to the
 * gallery and returned so the picker can select it straight away.
 */
export async function uploadImageInline(formData: FormData): Promise<{ error?: string; media?: UploadedImage }> {
  const file = formData.get("file");
  if (file instanceof File && file.size > 0) {
    const head = Buffer.from(await file.slice(0, 5).arrayBuffer()).toString("latin1");
    if (head === "%PDF-") return { error: "Choose an image here. Upload PDFs in the Media Manager." };
  }
  const result = await uploadMedia(undefined, formData);
  if (result?.error) return { error: result.error };
  if (!result?.media) return { error: "The image could not be uploaded." };
  return { media: result.media };
}

/**
 * Upload from inside a publication form's PDF field: the same checks as the
 * Media Manager (it is the same upload), PDFs only. The new PDF is added to
 * the library and returned so the field can select it straight away.
 */
export async function uploadPdfInline(formData: FormData): Promise<{ error?: string; media?: UploadedImage }> {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a PDF file first." };
  const head = Buffer.from(await file.slice(0, 5).arrayBuffer()).toString("latin1");
  if (head !== "%PDF-") return { error: "Choose a PDF here. Images are uploaded in the Media Manager." };
  const result = await uploadMedia(undefined, formData);
  if (result?.error) return { error: result.error };
  if (!result?.media) return { error: "The PDF could not be uploaded." };
  return { media: result.media };
}

export async function updateMediaAlt(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return { error: "Unknown image." };

  const alt = readAltText(formData);
  if ("error" in alt) return alt;

  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) return { error: "This image no longer exists. Reload the page." };
  if (media.altText === alt.value) return { ok: true, message: "No changes to save." };

  await prisma.media.update({ where: { id }, data: { altText: alt.value } });

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "Media", entityId: String(id), details: "Changed: altText", ipAddress });

  updateTag(CACHE_TAGS.media);
  updateTag(CACHE_TAGS.researchDomains);
  refresh();
  return { ok: true, message: "Saved. The website is updated." };
}

/** Deletes an image or PDF that nothing uses. Files in use are refused. */
export async function deleteMedia(formData: FormData): Promise<void> {
  const admin = await requireAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;

  const usage = await getMediaUsage();
  if (usage.has(id)) return; // the library hides Delete for images in use

  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) return;
  if (media.source !== "UPLOAD") return;

  const deleted = await prisma.media.deleteMany({ where: { id } });
  if (deleted.count === 0) return;
  await deleteMediaFile(media.fileName);

  const { ipAddress } = await getClientInfo();
  await logAudit({
    adminId: admin.id,
    action: "DELETE",
    entity: "Media",
    entityId: String(id),
    details: `Deleted ${media.originalName}`,
    ipAddress,
  });

  updateTag(CACHE_TAGS.media);
  refresh();
}

// ---------------------------------------------------------------------------
// Built-in images → real, editable images
// ---------------------------------------------------------------------------

/** A built-in image's file, read from the site's own public/images folder (nothing else can be read). */
async function readBuiltInFile(urlPath: string): Promise<Buffer | null> {
  if (!/^\/images\/[A-Za-z0-9_./-]+$/.test(urlPath) || urlPath.includes("..")) return null;
  try {
    return await readFile(path.join(/* turbopackIgnore: true */ process.cwd(), "public", urlPath));
  } catch {
    return null;
  }
}

/**
 * Makes one uploaded, editable copy of a built-in image (or reuses the copy
 * made earlier), and points the places that currently show this built-in
 * image as their default at the copy. Places the admin has already set are
 * left alone. Returns a short message for the admin.
 */
async function makeCopy(builtInId: number, adminId: number): Promise<{ ok: true; created: boolean; places: number } | { error: string }> {
  const original = await prisma.media.findUnique({ where: { id: builtInId } });
  if (!original || original.source !== "BUILT_IN") return { error: "This is not a built-in image." };
  if (!original.mimeType.startsWith("image/")) return { error: "Only images can be copied." };

  const copyName = `${COPY_PREFIX}${original.originalName}`;
  let copy = await prisma.media.findFirst({ where: { source: "UPLOAD", originalName: copyName } });
  let created = false;

  if (!copy) {
    const bytes = await readBuiltInFile(original.path);
    if (!bytes) return { error: `The file for ${original.originalName} could not be found on the site.` };
    const prepared = await prepareUpload(bytes.length, bytes);
    if ("error" in prepared) return { error: `${original.originalName}: ${prepared.error}` };
    const { stored } = prepared;

    const fileName = await writeMediaFile(stored.data, stored.extension);
    try {
      copy = await prisma.media.create({
        data: {
          fileName,
          originalName: copyName,
          path: `${MEDIA_URL_PREFIX}${fileName}`,
          mimeType: stored.mimeType,
          size: stored.data.length,
          width: stored.width,
          height: stored.height,
          altText: original.altText ?? original.originalName,
          uploadedById: adminId,
        },
      });
    } catch (error) {
      await deleteMediaFile(fileName);
      throw error;
    }
    created = true;
  }

  // Places that show this image as their default now use the copy.
  let places = 0;
  for (const slot of Object.keys(IMAGE_SLOTS) as ImageSlotId[]) {
    if (IMAGE_SLOTS[slot].defaultSrc !== original.path) continue;
    const key = slotContentKey(slot);
    if (await prisma.siteContent.findUnique({ where: { key } })) continue;
    await prisma.siteContent.create({ data: { key, title: IMAGE_SLOTS[slot].label, content: String(copy.id) } });
    places++;
  }
  return { ok: true, created, places };
}

export async function makeEditableCopy(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return { error: "Unknown image." };

  const result = await makeCopy(id, admin.id);
  if ("error" in result) return result;

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "CREATE", entity: "Media", entityId: String(id), details: `Editable copy of built-in image ${id}; ${result.places} place(s) now use it`, ipAddress });

  updateTag(CACHE_TAGS.media);
  updateTag(CACHE_TAGS.siteContent);
  refresh();
  return {
    ok: true,
    message: result.places
      ? `Done. The copy is now used in ${result.places} place${result.places === 1 ? "" : "s"} and can be replaced or edited.`
      : "Done. The copy is in the library, ready to choose in the editors.",
  };
}

export async function makeAllEditableCopies(): Promise<SaveState> {
  const admin = await requireAdmin();
  const builtIn = await prisma.media.findMany({ where: { source: "BUILT_IN", mimeType: { startsWith: "image/" } }, orderBy: { id: "asc" } });

  let created = 0;
  let places = 0;
  const problems: string[] = [];
  for (const item of builtIn) {
    const result = await makeCopy(item.id, admin.id);
    if ("error" in result) problems.push(result.error);
    else {
      if (result.created) created++;
      places += result.places;
    }
  }

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "CREATE", entity: "Media", entityId: "built-in", details: `Editable copies of built-in images: ${created} made, ${places} place(s) switched, ${problems.length} skipped`, ipAddress });

  updateTag(CACHE_TAGS.media);
  updateTag(CACHE_TAGS.siteContent);
  refresh();
  const skipped = problems.length ? ` ${problems.length} could not be copied: ${problems.slice(0, 3).join(" ")}${problems.length > 3 ? " …" : ""}` : "";
  return { ok: true, message: `${created} editable cop${created === 1 ? "y" : "ies"} made; ${places} place${places === 1 ? "" : "s"} on the site now use them.${skipped}` };
}

/**
 * Replaces the file of an uploaded image or PDF and keeps everything else:
 * its place in the library, its description, and every page, profile or
 * publication that uses it. The new file gets a new name (files are cached
 * for a year under their name), and the few records that store the old
 * address as text are updated.
 */
export async function replaceMediaFile(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const id = Number(formData.get("id"));
  const file = formData.get("file");
  if (!Number.isInteger(id)) return { error: "Unknown file." };
  if (!(file instanceof File) || file.size === 0) return { error: "Choose the new file." };

  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) return { error: "This file no longer exists. Reload the page." };
  if (media.source !== "UPLOAD") return { error: "Built-in images cannot be replaced. Make an editable copy first." };

  const prepared = await prepareUpload(file.size, Buffer.from(await file.arrayBuffer()));
  if ("error" in prepared) return prepared;
  const { stored } = prepared;
  const wasPdf = media.mimeType === PDF_MIME;
  if (wasPdf !== (stored.mimeType === PDF_MIME)) {
    return { error: wasPdf ? "This is a PDF, so replace it with a PDF." : "This is an image, so replace it with an image." };
  }

  const oldPath = media.path;
  const oldFileName = media.fileName;
  const fileName = await writeMediaFile(stored.data, stored.extension);
  const newPath = `${MEDIA_URL_PREFIX}${fileName}`;
  try {
    await prisma.$transaction([
      prisma.media.update({
        where: { id },
        data: { fileName, path: newPath, mimeType: stored.mimeType, size: stored.data.length, width: stored.width, height: stored.height, originalName: cleanFileName(file.name) },
      }),
      // these two store the address as text
      prisma.teamMember.updateMany({ where: { image: oldPath }, data: { image: newPath } }),
      prisma.researchDomain.updateMany({ where: { image: oldPath }, data: { image: newPath } }),
    ]);
  } catch (error) {
    await deleteMediaFile(fileName);
    throw error;
  }
  await deleteMediaFile(oldFileName);

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "Media", entityId: String(id), details: `Replaced the file with ${cleanFileName(file.name)}`, ipAddress });

  updateTag(CACHE_TAGS.media);
  updateTag(CACHE_TAGS.siteContent);
  updateTag(CACHE_TAGS.researchDomains);
  updateTag(CACHE_TAGS.teamMembers);
  refresh();
  return { ok: true, message: "Replaced. Everywhere it is used now shows the new file." };
}

// ---------------------------------------------------------------------------
// Choosing the image for a place on the site
// ---------------------------------------------------------------------------

export async function saveImageSlot(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const slot = formData.get("slot");
  if (!isImageSlotId(slot)) return { error: "Unknown image place." };

  const choice = String(formData.get("media") ?? "");
  const key = slotContentKey(slot);
  const current = await prisma.siteContent.findUnique({ where: { key } });
  const changes: string[] = [];

  // 1. which image
  if (choice === "default") {
    if (current) {
      await prisma.siteContent.delete({ where: { key } });
      changes.push("Default image");
    }
  } else {
    const id = Number(choice);
    if (!Number.isInteger(id)) return { error: "Choose an image." };
    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) return { error: "This image no longer exists. Reload the page." };
    if (!media.mimeType.startsWith("image/")) return { error: "Choose an image, not a document." };
    if (current?.content !== String(id)) {
      await prisma.siteContent.upsert({
        where: { key },
        create: { key, title: IMAGE_SLOTS[slot].label, content: String(id) },
        update: { content: String(id) },
      });
      changes.push(`Media ${id}`);
    }
  }

  // 2. how it is animated (only places that offer animations have the field)
  const offered = animationsFor(slot);
  if (offered && formData.has("animation")) {
    const animation = String(formData.get("animation"));
    if (!isImageAnimationId(animation) || !(offered as readonly string[]).includes(animation)) {
      return { error: "Choose one of the listed animations." };
    }
    const animationKey = animationContentKey(slot);
    const savedAnimation = await prisma.siteContent.findUnique({ where: { key: animationKey } });
    const before = savedAnimation?.content ?? defaultAnimation(slot);
    if (animation !== before) {
      if (animation === defaultAnimation(slot)) {
        // the place's default: no row needed
        if (savedAnimation) await prisma.siteContent.delete({ where: { key: animationKey } });
      } else {
        await prisma.siteContent.upsert({
          where: { key: animationKey },
          create: { key: animationKey, title: `${IMAGE_SLOTS[slot].label}: animation`, content: animation },
          update: { content: animation },
        });
      }
      changes.push(`Animation: ${IMAGE_ANIMATIONS[animation].label}`);
    }
  }

  if (changes.length === 0) return { ok: true, message: "No changes to save." };

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: key, details: changes.join("; "), ipAddress });

  updateTag(CACHE_TAGS.siteContent);
  refresh();
  return { ok: true, message: "Saved. The website is updated." };
}
