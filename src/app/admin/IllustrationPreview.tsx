import Link from "next/link";
import { ExternalLink, Pencil } from "lucide-react";

export type IllustrationPreviewItem = {
  title: string;
  path: string;
  editHref: string;
  editLabel: string;
};

/** Shows the real public illustration in an admin-only frame beside its controls. */
export default function IllustrationPreview({
  items,
  label = "Illustration previews",
}: {
  items: IllustrationPreviewItem[];
  label?: string;
}) {
  if (!items.length) return null;

  return (
    <section className="admin-illustration-preview" aria-label={label}>
      <div className="admin-card-head">
        <div>
          <h3>{label}</h3>
          <p className="admin-card-sub">Current artwork from the public page. Edit its content using the related controls.</p>
        </div>
      </div>
      <div className="admin-illustration-grid">
        {items.map((item) => (
          <article className="admin-illustration-card" key={`${item.title}:${item.path}`}>
            <div className="admin-illustration-card-head">
              <strong>{item.title}</strong>
              <a href={item.path} target="_blank" rel="noreferrer" aria-label={`Open ${item.title} on the public page`}>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
            <iframe src={item.path} title={`${item.title} public preview`} loading="lazy" />
            <Link className="admin-link" href={item.editHref}>
              <Pencil size={14} aria-hidden="true" /> {item.editLabel}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
