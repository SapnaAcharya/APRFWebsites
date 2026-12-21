"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { SaveState } from "../content-actions";
import { UploadCloud } from "lucide-react";
import { uploadMedia } from "../media-actions";

// Same limits as src/lib/media/storage.ts (checked again on the server).
const MAX_BYTES = 5 * 1024 * 1024;
const MAX_PDF_BYTES = 20 * 1024 * 1024;
const MAX_SVG_BYTES = 5 * 1024 * 1024;
const SVG = "image/svg+xml";
const PDF = "application/pdf";
const ACCEPT = ["image/jpeg", "image/png", "image/webp", SVG, PDF];
const MAX_ALT = 250;

/** Upload form for the Media library: image or PDF, required description, preview. */
export default function MediaUploadForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, dispatch, pending] = useActionState<SaveState, FormData>(uploadMedia, undefined);
  const [preview, setPreview] = useState<string | null>(null);
  const [isPdf, setIsPdf] = useState(false);
  const [fileName, setFileName] = useState("");

  // Clear the form after a successful upload.
  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  // Free the preview's memory when it changes or the form goes away.
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    let problem = "";
    const pdf = file?.type === PDF;
    if (file && !ACCEPT.includes(file.type)) problem = "Choose a JPG, PNG, WebP or SVG image, or a PDF.";
    else if (file && file.type === SVG && file.size > MAX_SVG_BYTES) problem = "This SVG is larger than 5 MB. Choose a smaller or simpler drawing.";
    else if (file && pdf && file.size > MAX_PDF_BYTES) problem = "This PDF is larger than 20 MB. Choose a smaller file.";
    else if (file && !pdf && file.size > MAX_BYTES) problem = "This image is larger than 5 MB. Choose a smaller image.";
    input.setCustomValidity(problem);
    if (problem) input.reportValidity();
    setIsPdf(Boolean(pdf));
    setFileName(file && !problem ? file.name : "");
    setPreview(file && !problem && !pdf ? URL.createObjectURL(file) : null);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => dispatch(data));
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} onReset={() => {
        setPreview(null);
        setIsPdf(false);
        setFileName("");
      }} className="admin-form admin-upload">
      <div className="admin-upload-fields">
        <div className="admin-field admin-dropzone">
          <label htmlFor="media-file">
            <UploadCloud size={34} aria-hidden="true" />
            <strong>{fileName || "Drag and drop a file here, or click to choose"}</strong>
            <span>Images (JPG, PNG, WebP, SVG) or PDF</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            id="media-file"
            name="file"
            type="file"
            accept={ACCEPT.join(",")}
            required
            onChange={onFileChange}
            aria-describedby="media-file-help"
          />
          <small id="media-file-help" className="admin-help">
            Images: JPG, PNG, WebP or SVG, up to 5 MB each (SVG drawings are checked for scripts and outside links). Large photos are made smaller and location data is
            removed. Documents: PDF, up to 20 MB, offered to readers as a download.
          </small>
        </div>

        <div className="admin-field">
          <label htmlFor="media-alt">
            Description<span className="admin-required"> (required)</span>
          </label>
          <input
            id="media-alt"
            name="altText"
            type="text"
            required
            minLength={3}
            maxLength={MAX_ALT}
            aria-describedby="media-alt-help"
          />
          <small id="media-alt-help" className="admin-help">
            {isPdf
              ? "What the document is, e.g. “Full report (PDF)”."
              : "What the image shows, for people who cannot see it, e.g. “Participants at a policy dialogue in Kathmandu”."}
          </small>
        </div>
      </div>

      {preview && (
        // A local preview of the chosen file (a blob: URL, so not next/image).
        // eslint-disable-next-line @next/next/no-img-element
        <img src={preview} alt="" className="admin-upload-preview" />
      )}

      <div className="admin-form-actions">
        <button type="submit" className="admin-button" disabled={pending}>
          {pending ? "Uploading…" : isPdf ? "Upload PDF" : "Upload"}
        </button>
        <p className="admin-status" role="status" aria-live="polite">
          {!pending && state?.error && <span className="admin-error">{state.error}</span>}
          {!pending && state?.ok && <span className="admin-saved">{state.message}</span>}
        </p>
      </div>
    </form>
  );
}
