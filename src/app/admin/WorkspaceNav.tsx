import Link from "next/link";
import { LayoutList } from "lucide-react";

export type WorkspaceItem = {
  id: string;
  label: string;
  /** a short line under the label (a count, "Hidden on the website"…) */
  detail?: string;
  /** what sits in the round marker: a number, a symbol */
  marker: string;
  /** greyed, for things switched off */
  muted?: boolean;
};
export type WorkspaceGroup = { title?: string; items: WorkspaceItem[] };

/**
 * The left column of a two-column admin screen: a list of parts, one open at
 * a time in the column beside it (chosen with ?part=<id>). Groups get a small
 * heading. Layout: .admin-workspace in admin.css.
 */
export default function WorkspaceNav({ label, groups, selected }: { label: string; groups: WorkspaceGroup[]; selected: string }) {
  return (
    <nav className="admin-workspace-nav" aria-label={label}>
      {groups.map((group, g) => (
        <div key={group.title ?? g} className="admin-workspace-group">
          {group.title && (
            <p className="admin-workspace-title">
              {g === 0 && <LayoutList size={16} aria-hidden="true" />} {group.title}
            </p>
          )}
          <ol>
            {group.items.map((item) => (
              <li key={item.id}>
                <Link
                  href={`?part=${item.id}`}
                  scroll={false}
                  className={`admin-workspace-link${item.muted ? " is-hidden" : ""}`}
                  aria-current={selected === item.id ? "page" : undefined}
                >
                  <span className="admin-part-number" aria-hidden="true">{item.marker}</span>
                  <span className="admin-workspace-text">
                    <strong>{item.label}</strong>
                    {item.detail && <small>{item.detail}</small>}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </nav>
  );
}
