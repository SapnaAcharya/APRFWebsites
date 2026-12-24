import "server-only";

import { randomBytes } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, get, put } from "@vercel/blob";
import sharp from "sharp";

/*
 * Uploaded images and PDF documents: checking, converting and storing them
 * on disk.
 *
 * Files are kept in the uploads/ folder (or UPLOAD_DIR), outside public/:
 * in production Next.js only serves files that were in public/ when the site
 * was built, so uploads are served by src/app/media/[file]/route.ts instead.
 * Back this folder up together with the database.
 *
 * Every upload is re-encoded with sharp. That keeps only real JPG, PNG and
 * WebP images, shrinks large photos, turns them upright and drops hidden
 * metadata such as camera details and GPS location.
 *
 * PDFs (publication files) are stored as uploaded, after checking that the
 * file really is a PDF. They are always served as a download, never shown
 * inside the website, so a PDF cannot run anything on the site.
 */

/** Largest file the admin may upload (also see bodySizeLimit in next.config.ts). */
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

/** Largest PDF the admin may upload (also see bodySizeLimit in next.config.ts). */
export const MAX_PDF_BYTES = 20 * 1024 * 1024;

/** File types the upload form accepts. */
export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "application/pdf"] as const;

/** Largest SVG the admin may upload (same as other images). SVGs are still checked for scripts and outside links. */
export const MAX_SVG_BYTES = 5 * 1024 * 1024;

/** Longest side of a stored image, in pixels. Larger photos are scaled down. */
const MAX_DIMENSION = 2400;

/** Refuse images with more pixels than this (protects against "image bombs"). */
const MAX_INPUT_PIXELS = 50_000_000;

/** Stored files: 32 random hex characters + .webp or .pdf. Nothing else is ever served. */
export const MEDIA_FILE_PATTERN = /^[a-f0-9]{32}\.(webp|pdf|svg)$/;

export const PDF_MIME = "application/pdf";

/** True when the bytes start like a PDF ("%PDF-") and end with its end marker ("%%EOF"). */
export function isPdf(bytes: Uint8Array): boolean {
  const head = Buffer.from(bytes.subarray(0, 5)).toString("latin1");
  if (head !== "%PDF-") return false;
  const tail = Buffer.from(bytes.subarray(Math.max(0, bytes.length - 1024))).toString("latin1");
  return tail.includes("%%EOF");
}

/** Public address of an uploaded file. */
export const MEDIA_URL_PREFIX = "/media/";

export function uploadDir(): string {
  return process.env.UPLOAD_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), "uploads");
}

function filePath(fileName: string): string {
  if (!MEDIA_FILE_PATTERN.test(fileName)) throw new Error("Invalid media file name.");
  return path.join(uploadDir(), fileName);
}

type ImageFormat = "jpeg" | "png" | "webp";

/** Identifies the file from its first bytes, not from its name or browser type. */
export function detectImageFormat(bytes: Uint8Array): ImageFormat | null {
  const at = (offset: number, ...values: number[]) => values.every((v, i) => bytes[offset + i] === v);

  if (at(0, 0xff, 0xd8, 0xff)) return "jpeg";
  if (at(0, 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return "png";
  // "RIFF" .... "WEBP"
  if (at(0, 0x52, 0x49, 0x46, 0x46) && at(8, 0x57, 0x45, 0x42, 0x50)) return "webp";
  return null;
}

/**
 * SVG files are text and can carry scripts, so they are checked, not
 * re-encoded: anything that could run code or load something from elsewhere
 * is refused. Stored SVGs are also served with a locked-down policy
 * (src/app/media/[file]/route.ts) and only ever shown through <img>.
 */
const SVG_FORBIDDEN: [RegExp, string][] = [
  [/<!doctype|<!entity|<\?xml-stylesheet/i, "document type or entity definitions"],
  [/<\s*(script|foreignobject|iframe|object|embed|audio|video|canvas|animate|set|handler|listener)\b/i, "scripts or embedded content"],
  [/\son[a-z]+\s*=/i, "event handlers"],
  [/javascript:|data:text\/html|vbscript:/i, "script links"],
  [/@import|expression\s*\(/i, "style imports"],
  [/url\(\s*['"]?\s*(?!#)/i, "links to other files"],
  [/(?:xlink:)?href\s*=\s*['"]\s*(?!#)/i, "links to other files"],
];

export async function checkSvg(bytes: Buffer): Promise<{ width: number; height: number }> {
  const text = bytes.toString("utf8").replace(/^\uFEFF/, "");
  if (!/^\s*(<\?xml[^>]*\?>\s*)?(<!--[\s\S]*?-->\s*)*<svg[\s>]/i.test(text)) throw new Error("This file is not an SVG drawing.");
  for (const [pattern, what] of SVG_FORBIDDEN) {
    if (pattern.test(text)) throw new Error(`This SVG contains ${what}, which is not allowed. Export a plain drawing and try again.`);
  }
  try {
    const meta = await sharp(bytes, { limitInputPixels: MAX_INPUT_PIXELS }).metadata();
    if (meta.format !== "svg" || !meta.width || !meta.height) throw new Error("unreadable");
    return { width: meta.width, height: meta.height };
  } catch {
    throw new Error("This SVG could not be read. It may be damaged.");
  }
}

export type ProcessedImage = { data: Buffer; width: number; height: number };

/**
 * Checks and converts an uploaded image to WebP. Throws an Error with a
 * message that is safe to show to the admin.
 */
export async function processImage(bytes: Buffer): Promise<ProcessedImage> {
  const format = detectImageFormat(bytes);
  if (!format) throw new Error("This file is not a JPG, PNG or WebP image.");

  try {
    const input = sharp(bytes, { limitInputPixels: MAX_INPUT_PIXELS, failOn: "error" });
    const meta = await input.metadata();
    if (meta.format !== format) throw new Error("mismatch");

    const { data, info } = await input
      .rotate() // apply the camera's orientation, then forget it
      .resize({ width: MAX_DIMENSION, height: MAX_DIMENSION, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true }); // metadata (EXIF, GPS) is not copied

    return { data, width: info.width, height: info.height };
  } catch {
    throw new Error("This image could not be read. It may be damaged, too large or not a real image.");
  }
}

/** Use Blob when a store is connected; otherwise the local uploads folder. */
// const blobEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
// const blobPath = (fileName: string) => `media/${fileName}`;
/** Use Blob when the read-write token is configured; otherwise use local storage. */
const blobEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const blobPath = (fileName: string) => `uploads/uploads/${fileName}`;

/** Saves a processed image (or a checked PDF) under a new random name and returns that name. */
export async function writeMediaFile(data: Buffer, extension: "webp" | "pdf" | "svg" = "webp"): Promise<string> {
  const fileName = `${randomBytes(16).toString("hex")}.${extension}`;
  if (blobEnabled()) {
    await put(blobPath(fileName), data, { access: "public", addRandomSuffix: false });
  } else {
    await mkdir(uploadDir(), { recursive: true });
    await writeFile(filePath(fileName), data, { flag: "wx" });
  }
  return fileName;
}

/** Reads a stored file, or null if the name is invalid or the file is missing. */
export async function readMediaFile(fileName: string): Promise<Buffer | null> {
  if (!MEDIA_FILE_PATTERN.test(fileName)) return null;
  try {
    if (!blobEnabled()) return await readFile(filePath(fileName));
    const result = await get(blobPath(fileName), { access: "public" });
    if (!result || result.statusCode !== 200) return null;
    return Buffer.from(await new Response(result.stream).arrayBuffer());
  } catch {
    return null;
  }
}

/** Removes a stored file. A file that is already gone is not an error. */
export async function deleteMediaFile(fileName: string): Promise<void> {
  if (blobEnabled()) {
    if (!MEDIA_FILE_PATTERN.test(fileName)) throw new Error("Invalid media file name.");
    await del(blobPath(fileName));
    return;
  }
  try {
    await unlink(filePath(fileName));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}