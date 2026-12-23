/*
 * Photos and resources (PDFs or links) attached to an event or a project.
 * Limits shared by the admin editors (PhotosEditor, ResourcesEditor) and
 * the server actions (attachment-actions.ts).
 */

export const ATTACHMENT_OWNERS = ["event", "project"] as const;
export type AttachmentOwner = (typeof ATTACHMENT_OWNERS)[number];

export function isAttachmentOwner(value: unknown): value is AttachmentOwner {
  return typeof value === "string" && (ATTACHMENT_OWNERS as readonly string[]).includes(value);
}

export const MAX_PHOTOS = 40;
export const MAX_RESOURCES = 20;
export const MAX_RESOURCE_LABEL = 150;

/** One resource as the admin editor lists it. */
export type AdminResource = {
  id: number;
  label: string;
  fileId: number | null;
  fileName: string | null;
  url: string | null;
};
