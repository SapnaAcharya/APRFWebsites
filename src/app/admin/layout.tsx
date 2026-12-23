import type { Metadata } from "next";
import "./admin.css";

/*
 * Admin area. Not linked from the public site and hidden from search
 * engines. This layout does not check the login: every admin page and
 * server action calls requireAdmin() itself (see src/lib/auth/session.ts).
 */
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | APRF Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-root">{children}</div>;
}
