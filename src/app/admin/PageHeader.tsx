import Link from "next/link";
import { ExternalLink, Plus } from "lucide-react";

/** The top of an admin screen: title, one line on what it is for, its main "Add" action and a link to the public page. */
export default function PageHeader({
  title,
  lead,
  action,
  view,
}: {
  title: string;
  lead?: React.ReactNode;
  action?: { href: string; label: string };
  view?: { href: string; label: string };
}) {
  return (
    <header className="admin-page-header">
      <div>
        <h1>{title}</h1>
        {lead && <p className="admin-page-lead">{lead}</p>}
      </div>
      {(action || view) && (
        <div className="admin-head-actions">
          {view && (
            <a href={view.href} target="_blank" rel="noopener noreferrer" className="admin-button is-secondary admin-button-link">
              <ExternalLink size={16} aria-hidden="true" /> {view.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {action && (
            <Link href={action.href} className="admin-button is-add admin-button-link">
              <Plus size={16} aria-hidden="true" /> {action.label}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
