import Image from "next/image";
import Link from "next/link";
import type { MediaItem } from "@/lib/admin/media";
import { MAX_PHOTOS, type AttachmentOwner } from "@/lib/admin/attachments";
import SaveForm from "./SaveForm";
import { savePhotos } from "./attachment-actions";

/**
 * Tick the photos (images from Media) shown on an event's or project's
 * page. They appear in the order they were uploaded.
 */
export default function PhotosEditor({
  owner,
  ownerId,
  images,
  chosen,
  what,
}: {
  owner: AttachmentOwner;
  ownerId: number;
  images: MediaItem[];
  chosen: number[];
  /** "event" or "project", for the help text */
  what: string;
}) {
  return (
    <SaveForm action={savePhotos} submitLabel="Save photos" className="admin-photos-form">
      <input type="hidden" name="owner" value={owner} />
      <input type="hidden" name="id" value={ownerId} />
      <fieldset className="admin-picker" aria-describedby={`${owner}-photos-help`}>
        <legend className="sr-only">Photos of the {what}</legend>
        <small id={`${owner}-photos-help`} className="admin-help">
          Tick the photos to show on the {what}&apos;s page (at most {MAX_PHOTOS}), in the order they were
          uploaded. Their descriptions from Media are used for people who cannot see them. Upload photos in{" "}
          <Link href="/admin/media">Media</Link> first.
        </small>
        {images.length === 0 ? (
          <p className="admin-help">No images in Media yet.</p>
        ) : (
          <div className="admin-picker-options">
            {images.map((item) => (
              <label key={item.id} className="admin-picker-option">
                <input type="checkbox" name="photo" value={item.id} defaultChecked={chosen.includes(item.id)} />
                <Image src={item.path} alt="" width={item.width ?? 320} height={item.height ?? 200} sizes="200px" />
                <span>{item.altText || item.originalName}</span>
              </label>
            ))}
          </div>
        )}
      </fieldset>
    </SaveForm>
  );
}
