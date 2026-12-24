"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus } from "lucide-react";
import { saveImageSlot, uploadImageInline } from "./media-actions";

/**
 * "Upload a new image" for one image place (homepage hero, page banners…).
 * It adds the image to the Media library (same checks and conversion as the
 * Media Manager) and then makes it the image for this place straight away,
 * so the admin does not have to leave the page. The animation choice below
 * is a separate form and keeps its own Save button.
 */
export default function SlotUpload({ slot }: { slot: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<{ error?: string; message?: string }>({});
  const [pending, startTransition] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const altRef = useRef<HTMLInputElement>(null);
  const id = `slot-upload-${slot.replaceAll(".", "-")}`;

  const upload = () => {
    const file = fileRef.current?.files?.[0];
    const altText = altRef.current?.value.trim() ?? "";
    if (!file) return setStatus({ error: "Choose an image file first." });
    if (altText.length < 3) return setStatus({ error: "Describe the image in a few words (at least 3 characters)." });
    const data = new FormData();
    data.set("file", file);
    data.set("altText", altText);
    setStatus({});
    startTransition(async () => {
      const uploaded = await uploadImageInline(data);
      if (uploaded.error || !uploaded.media) return setStatus({ error: uploaded.error ?? "The image could not be uploaded." });
      const choice = new FormData();
      choice.set("slot", slot);
      choice.set("media", String(uploaded.media.id));
      const saved = await saveImageSlot(undefined, choice);
      if (saved?.error) return setStatus({ error: `Uploaded to Media, but it could not be chosen here: ${saved.error}` });
      setStatus({ message: "Uploaded and now used here. It is also in the Media library." });
      if (fileRef.current) fileRef.current.value = "";
      if (altRef.current) altRef.current.value = "";
      router.refresh();
    });
  };

  return (
    <details className="admin-image-upload">
      <summary>
        <ImagePlus size={16} aria-hidden="true" /> Upload a new image and use it here
      </summary>
      {/* no `name` on these fields: the Upload button sends them, not a form */}
      <div className="admin-field">
        <label htmlFor={`${id}-file`}>Image file</label>
        <input id={`${id}-file`} ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" />
        <small className="admin-help">JPG, PNG or WebP up to 5 MB (large photos are made smaller), or an SVG drawing up to 5 MB.</small>
      </div>
      <div className="admin-field">
        <label htmlFor={`${id}-alt`}>Description</label>
        <input id={`${id}-alt`} ref={altRef} type="text" maxLength={250} placeholder="What the image shows, e.g. “Panel discussion in Kathmandu”" />
      </div>
      <div className="admin-form-actions">
        <button type="button" className="admin-button is-secondary" onClick={upload} disabled={pending}>
          {pending ? "Uploading…" : "Upload and use"}
        </button>
        <p className="admin-status" role="status" aria-live="polite">
          {status.error && <span className="admin-error">{status.error}</span>}
          {status.message && <span className="admin-saved">{status.message}</span>}
        </p>
      </div>
    </details>
  );
}
