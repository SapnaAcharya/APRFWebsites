import Link from "next/link";
import { Eye, ImageOff, Pencil, Trash2 } from "lucide-react";
import ConfirmSubmit from "./ConfirmSubmit";

/** Small cover picture for a table row; a plain tile when there is none. */
export function Thumb({ src }: { src: string | null }) {
  return (
    <span className="admin-thumb">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- small admin preview of an uploaded image
        <img src={src} alt="" loading="lazy" />
      ) : (
        <ImageOff size={18} aria-hidden="true" />
      )}
    </span>
  );
}

/** A status label: green when live, grey for drafts, blue for "Completed". */
export function StatusPill({ tone, children }: { tone: "live" | "draft" | "done" | "hidden"; children: React.ReactNode }) {
  return <span className={`admin-status-pill is-${tone}`}>{children}</span>;
}

/** View, edit and delete buttons for one row. Each has its own name for screen readers. */
export function RowActions({
  name,
  view,
  edit,
  remove,
}: {
  name: string;
  view?: string | null;
  edit: string;
  remove?: { action: (formData: FormData) => Promise<void>; id: number; question: string };
}) {
  return (
    <div className="admin-icon-actions">
      {view && (
        <a href={view} target="_blank" rel="noopener noreferrer" className="admin-icon-action" title="View on website">
          <Eye size={17} aria-hidden="true" />
          <span className="sr-only">View {name} on the website (opens in a new tab)</span>
        </a>
      )}
      <Link href={edit} className="admin-icon-action" title="Edit">
        <Pencil size={16} aria-hidden="true" />
        <span className="sr-only">Edit {name}</span>
      </Link>
      {remove && (
        <form action={remove.action}>
          <input type="hidden" name="id" value={remove.id} />
          <ConfirmSubmit question={remove.question} className="admin-icon-action is-danger">
            <Trash2 size={16} aria-hidden="true" />
            <span className="sr-only">Delete {name}</span>
          </ConfirmSubmit>
        </form>
      )}
    </div>
  );
}
