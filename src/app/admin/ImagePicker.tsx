"use client";

import { useRef, useState, useTransition } from "react";
import { ImagePlus } from "lucide-react";
import { uploadImageInline } from "./media-actions";

type PickerImage = { id: number; path: string; originalName: string; altText: string | null };

/**
 * Choose one image as thumbnails, or none: from the gallery (the Media
 * Manager) or by uploading a new one right here. A new upload is added to
 * the gallery and chosen at once. Sends the chosen image's id under `name`
 * ("" for none).
 */
export default function ImagePicker({
  id,
  name,
  legend,
  help,
  noneTile,
  noneLabel,
  images,
  chosen,
  keep,
}: {
  id: string;
  name: string;
  legend: string;
  help: string;
  /** short word in the "none" tile, e.g. "No photo" */
  noneTile: string;
  noneLabel: string;
  images: PickerImage[];
  chosen: number | null;
  /** the record's current image when it is not in the list, offered first and chosen */
  keep?: { value: string; src: string; label: string };
}) {
  const chosenExists = chosen !== null && images.some((m) => m.id === chosen);
  const [selected, setSelected] = useState<string>(keep ? keep.value : chosenExists ? String(chosen) : "");
  const [uploaded, setUploaded] = useState<PickerImage[]>([]);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [status, setStatus] = useState<{ error?: string; message?: string }>({});
  const [pending, startTransition] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const altRef = useRef<HTMLInputElement>(null);

  // new uploads first, then the gallery (the page's list includes them after it refreshes)
  const list = [...uploaded.filter((u) => !images.some((i) => i.id === u.id)), ...images];
  const current = list.find((m) => String(m.id) === selected);
  const currentLabel = keep && selected === keep.value ? keep.label : current ? current.altText || current.originalName : noneLabel;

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
      const result = await uploadImageInline(data);
      if (result.error || !result.media) {
        setStatus({ error: result.error ?? "The image could not be uploaded." });
        return;
      }
      const media = result.media;
      setUploaded((u) => [media, ...u]);
      setSelected(String(media.id));
      setGalleryOpen(true);
      setStatus({ message: "Uploaded and chosen. Save the form to keep it." });
      if (fileRef.current) fileRef.current.value = "";
      if (altRef.current) altRef.current.value = "";
    });
  };

  return (
    <fieldset className="admin-fieldset admin-picker" aria-describedby={`${id}-help`}>
      <legend>{legend}</legend>
      <small id={`${id}-help`} className="admin-help">
        {help}
      </small>
      {/* what is saved: the image named in "Chosen:" below ("" = none) */}
      <input type="hidden" name={name} value={selected} />
      <p className="admin-picker-current">
        Chosen: <strong>{currentLabel}</strong>
      </p>

      <details className="admin-image-gallery" open={galleryOpen} onToggle={(e) => setGalleryOpen(e.currentTarget.open)}>
        <summary>
          Choose from gallery <small>{list.length} {list.length === 1 ? "image" : "images"} available</small>
        </summary>
        <div className="admin-picker-options">
          <label className="admin-picker-option">
            <input type="radio" name={`${name}-choice`} value="" checked={selected === ""} onChange={() => setSelected("")} />
            <span className="admin-picker-none" aria-hidden="true">
              {noneTile}
            </span>
            <span>{noneLabel}</span>
          </label>
          {keep && (
            <label className="admin-picker-option">
              <input type="radio" name={`${name}-choice`} value={keep.value} checked={selected === keep.value} onChange={() => setSelected(keep.value)} />
              {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of the current image */}
              <img src={keep.src} alt="" loading="lazy" />
              <span>{keep.label}</span>
            </label>
          )}
          {list.map((item) => (
            <label key={item.id} className="admin-picker-option">
              <input type="radio" name={`${name}-choice`} value={item.id} checked={selected === String(item.id)} onChange={() => setSelected(String(item.id))} />
              {/* eslint-disable-next-line @next/next/no-img-element -- small admin preview of an uploaded image */}
              <img src={item.path} alt="" loading="lazy" />
              <span>{item.altText || item.originalName}</span>
            </label>
          ))}
        </div>
      </details>

      <details className="admin-image-upload">
        <summary>
          <ImagePlus size={16} aria-hidden="true" /> Upload a new image
        </summary>
        {/* no `name` on these fields: they are sent by the Upload button, not with the form */}
        <div className="admin-field">
          <label htmlFor={`${id}-upload-file`}>Image file</label>
          <input id={`${id}-upload-file`} ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" />
          <small className="admin-help">JPG, PNG or WebP up to 5 MB (large photos are made smaller), or an SVG drawing up to 5 MB.</small>
        </div>
        <div className="admin-field">
          <label htmlFor={`${id}-upload-alt`}>Description</label>
          <input id={`${id}-upload-alt`} ref={altRef} type="text" maxLength={250} placeholder="What the image shows, e.g. “Panel discussion in Kathmandu”" />
        </div>
        <div className="admin-form-actions">
          <button type="button" className="admin-button is-secondary" onClick={upload} disabled={pending}>
            {pending ? "Uploading…" : "Upload and choose"}
          </button>
          <p className="admin-status" role="status" aria-live="polite">
            {status.error && <span className="admin-error">{status.error}</span>}
            {status.message && <span className="admin-saved">{status.message}</span>}
          </p>
        </div>
      </details>
    </fieldset>
  );
}
