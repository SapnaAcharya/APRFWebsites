import Link from "next/link";
import { ArrowRight, History } from "lucide-react";
import { timeAgo } from "@/lib/admin/dashboard";
import type { ActivityItem } from "@/lib/admin/dashboard-activity";
import { ADMIN_ICONS } from "../icons";

export default function ActivityPanel({ items, isSuperAdmin }: { items: ActivityItem[]; isSuperAdmin: boolean }) {
  return (
    <section className="admin-panel-card" aria-labelledby="activity-title">
      <div className="admin-card-head">
        <h2 id="activity-title"><History size={20} aria-hidden="true" /> Recent Activities</h2>
        {isSuperAdmin ? (
          <Link href="/admin/activity" className="admin-link">View all <ArrowRight size={14} aria-hidden="true" /></Link>
        ) : (
          <Link href="/admin/messages" className="admin-link">Messages <ArrowRight size={14} aria-hidden="true" /></Link>
        )}
      </div>
      {items.length === 0 ? (
        <p className="admin-empty">No activity yet.</p>
      ) : (
        <ul className="admin-activity">
          {items.map(({ key, kind, icon, title, sub, href, at }) => {
            const Icon = ADMIN_ICONS[icon] ?? History;
            return (
              <li key={key}>
                <span className={`admin-activity-icon is-${kind}`} aria-hidden="true"><Icon size={16} /></span>
                <span className="admin-activity-text">
                  {href ? <Link href={href}>{title}</Link> : <strong>{title}</strong>}
                  <small>{sub}</small>
                </span>
                <time dateTime={at.toISOString()}>{timeAgo(at)}</time>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
