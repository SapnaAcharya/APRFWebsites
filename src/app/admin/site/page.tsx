import { Suspense } from "react";
import Link from "next/link";
import { Database } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { getSiteTextSections } from "@/lib/admin/content";
import { getContentCoverage } from "@/lib/admin/content-sync";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import PageTextCard from "../PageTextCard";
import SaveForm from "../SaveForm";
import SettingsTabs from "../SettingsTabs";
import TextSectionsEditor from "../TextSectionsEditor";
import { SideFacts } from "../EditorLayout";
import { storeAllContent } from "../content-sync-actions";

export const metadata = { title: "Settings" };

export default function AdminSitePage() {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <SiteEditor />
    </Suspense>
  );
}

async function SiteEditor() {
  const admin = await requireAdmin();
  // contact details are edited under Contact; the rest of the site details here
  const [allSections, coverage] = await Promise.all([getSiteTextSections(), getContentCoverage()]);
  const sections = allSections.filter((s) => s.id !== "site-contact");
  const count = (c: { stored: number; total: number }) => `${c.stored} of ${c.total} stored`;

  return (
    <AdminShell admin={admin} current="/admin/site" preview={{ path: "/contact", title: "Contact page preview" }}>
      <PageHeader
        title="Settings"
        lead={<>Wording shown on every page, such as the tagline in the top bar and footer, the menus and the search details. APRF&apos;s contact details are under <Link href="/admin/messages?part=details" className="admin-link">Contact</Link>.</>}
      />
      <SettingsTabs current="/admin/site" />

      <section className="admin-panel-card admin-content-store" id="database" aria-labelledby="database-title">
        <div className="admin-card-head">
          <div>
            <h2 id="database-title"><Database size={20} aria-hidden="true" /> Website content in the database</h2>
            <p className="admin-card-sub admin-collection-sub">
              {coverage.complete
                ? "All website text, menus and search details are stored in the database and edited here in the admin."
                : "Some website text, menu links or search details still come from the website's built-in originals. Storing them puts every piece in the database, where it is edited from the admin. Nothing you have already changed is overwritten."}
            </p>
          </div>
        </div>
        <SideFacts
          items={[
            ["Page text", count(coverage.text)],
            ["Menus", count(coverage.menus)],
            ["Search & sharing pages", count(coverage.seo)],
          ]}
        />
        {!coverage.complete && admin.role === "SUPER_ADMIN" && (
          <SaveForm action={storeAllContent} submitLabel="Store all website content in the database">
            {null}
          </SaveForm>
        )}
        {!coverage.complete && admin.role !== "SUPER_ADMIN" && (
          <p className="admin-help">A super admin can store the remaining content from this screen.</p>
        )}
      </section>

      <TextSectionsEditor sections={sections} />

      <PageTextCard group="layout" title="Header and footer text" />
      <PageTextCard group="records" id="records-text" title="Record pages and lists" />
    </AdminShell>
  );
}
