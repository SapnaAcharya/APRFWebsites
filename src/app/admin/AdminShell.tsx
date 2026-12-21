import Link from "next/link";
import { Bell, ExternalLink } from "lucide-react";
import type { CurrentAdmin } from "@/lib/auth/session";
import { getNavCounts } from "@/lib/admin/nav";
import AdminNav, { MenuToggle, UserMenu, type AdminNavGroup } from "./AdminNav";
import { getPreviewStamp } from "@/lib/admin/preview";
import LivePreview from "./LivePreview";
import { navGroupsFor, type AdminSection } from "./modules";

export type { AdminSection };

/* The sidebar comes from the registry of admin sections: ./modules.ts */


const ROLE_NAMES: Record<string, string> = { SUPER_ADMIN: "Super admin", EDITOR: "Editor" };

/** Sidebar, header, page frame and footer for signed-in admin screens. */
export default async function AdminShell({
  admin,
  current,
  preview,
  previewPlacement = "bottom",
  children,
}: {
  admin: CurrentAdmin;
  current: AdminSection;
    /** The public page to preview after the editor (a path such as "/about" or "/#research-domains"). */
  preview?: { path: string; title?: string };
  previewPlacement?: "side" | "bottom";
  children: React.ReactNode;
}) {
  const [counts, stamp] = await Promise.all([getNavCounts(), preview ? getPreviewStamp() : 0]);
  /* new messages need a reply (highlighted); drafts are only a reminder */
  const groups: AdminNavGroup[] = navGroupsFor(admin.role).map((group) => ({
    title: group.title,
    items: group.items.map((item) => {
      const count = item.badge ? counts.bySource[item.badge.source] : 0;
      return {
        href: item.href,
        label: item.label,
        icon: item.icon,
        ...(item.planned ? { planned: true } : {}),
        ...(item.badge && count ? { badge: { count, kind: item.badge.kind } } : {}),
      };
    }),
  }));
  const initials =
    admin.name
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "A";
  const year = new Date().getFullYear();

  return (
    <div className="admin-shell">
      <a href="#admin-content" className="admin-skip">Skip to content</a>
      <AdminNav groups={groups} current={current} />

      <div className="admin-body">
        <header className="admin-topbar">
          <MenuToggle />
          <div className="admin-topbar-title">
            <strong>APRF Admin Panel</strong>
            <small>Evidence. Innovation. Sustainability.</small>
          </div>
          <div className="admin-topbar-actions">
            <a href="/" className="admin-topbar-icon" target="_blank" rel="noopener noreferrer">
              <ExternalLink size={20} aria-hidden="true" />
              <span className="sr-only">View website (opens in a new tab)</span>
            </a>
            <Link href="/admin/messages" className="admin-topbar-icon">
              <Bell size={21} aria-hidden="true" />
              {counts.messages > 0 && <span className="admin-bell-count" aria-hidden="true">{counts.messages}</span>}
              <span className="sr-only">
                Messages{counts.messages ? `, ${counts.messages} new` : ", none new"}
              </span>
            </Link>
            <UserMenu name={admin.name} role={ROLE_NAMES[admin.role] ?? admin.role} initials={initials} />
          </div>
        </header>

        <main id="admin-content" className="admin-main">
          {children}
          {preview && previewPlacement === "bottom" && (
            <LivePreview path={preview.path} stamp={stamp} title={preview.title} placement="bottom" />
          )}
        </main>
        {preview && previewPlacement === "side" && <LivePreview path={preview.path} stamp={stamp} title={preview.title} />}

        <footer className="admin-footer">
          <span>© {year} Apex Policy Research Foundation (APRF). All rights reserved.</span>
        </footer>
      </div>
    </div>
  );
}
