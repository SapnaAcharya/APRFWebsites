"use client";

import { useRef, useState, useTransition } from "react";
import { FileUp } from "lucide-react";
import { uploadPdfInline } from "../media-actions";

type PdfOption = { id: number; originalName: string; altText: string | null };

/**
 * The PDF field of a publication: choose a PDF already in the Media library,
 * or upload a new one right here (it is added to the library and chosen at
 * once). Sends the chosen PDF's id as `fileId` ("" for none).
 */
export default function PdfPicker({
  id,
  pdfs,
  chosen,
}: {
  id: string;
  pdfs: PdfOption[];
  chosen: number | null;
}) {
  const [selected, setSelected] = useState(chosen !== null && pdfs.some((p) => p.id === chosen) ? String(chosen) : "");
  const [uploaded, setUploaded] = useState<PdfOption[]>([]);
  const [status, setStatus] = useState<{ error?: string; message?: string }>({});
  const [pending, startTransition] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const altRef = useRef<HTMLInputElement>(null);

  // new uploads first; the page's own list includes them after it refreshes
  const list = [...uploaded.filter((u) => !pdfs.some((p) => p.id === u.id)), ...pdfs];

  const upload = () => {
    const file = fileRef.current?.files?.[0];
    const altText = altRef.current?.value.trim() ?? "";
    if (!file) return setStatus({ error: "Choose a PDF file first." });
    if (altText.length < 3) return setStatus({ error: "Describe the document in a few words (at least 3 characters)." });
    if (file.size > 20 * 1024 * 1024) return setStatus({ error: "This PDF is larger than 20 MB. Choose a smaller file." });
    const data = new FormData();
    data.set("file", file);
    data.set("altText", altText);
    setStatus({});
    startTransition(async () => {
      const result = await uploadPdfInline(data);
      if (result.error || !result.media) {
        setStatus({ error: result.error ?? "The PDF could not be uploaded." });
        return;
      }
      const media = result.media;
      setUploaded((u) => [{ id: media.id, originalName: media.originalName, altText: media.altText }, ...u]);
      setSelected(String(media.id));
      setStatus({ message: "Uploaded and chosen. Save the form to keep it." });
      if (fileRef.current) fileRef.current.value = "";
      if (altRef.current) altRef.current.value = "";
    });
  };

  return (
    <div className="admin-field">
      <label htmlFor={`${id}-file`}>PDF</label>
      <select id={`${id}-file`} name="fileId" value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="">No PDF</option>
        {list.map((pdf) => (
          <option key={pdf.id} value={pdf.id}>
            {pdf.originalName} — {pdf.altText}
          </option>
        ))}
      </select>

      <details className="admin-image-upload">
        <summary>
          <FileUp size={16} aria-hidden="true" /> Upload a new PDF
        </summary>
        {/* no `name` on these fields: they are sent by the Upload button, not with the form */}
        <div className="admin-field">
          <label htmlFor={`${id}-upload-file`}>PDF file</label>
          <input id={`${id}-upload-file`} ref={fileRef} type="file" accept="application/pdf,.pdf" />
          <small className="admin-help">PDF up to 20 MB. Readers get it as a download.</small>
        </div>
        <div className="admin-field">
          <label htmlFor={`${id}-upload-alt`}>Description</label>
          <input id={`${id}-upload-alt`} ref={altRef} type="text" maxLength={250} placeholder="What the document is, e.g. “Full report (PDF)”" />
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
    </div>
  );
}
