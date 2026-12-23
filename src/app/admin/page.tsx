import { Suspense } from "react";
import { CalendarDays } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { getDashboardData, getWebsiteOverview } from "@/lib/admin/dashboard";
import { buildActivity } from "@/lib/admin/dashboard-activity";
import { buildNotices } from "@/lib/admin/dashboard-notices";
import AdminShell from "./AdminShell";
import { quickActionsFor } from "./modules";
import PortfolioPanel from "./dashboard/PortfolioPanel";
import DomainsPanel from "./dashboard/DomainsPanel";
import QuickActions from "./dashboard/QuickActions";
import ActivityPanel from "./dashboard/ActivityPanel";
import LatestPublication from "./dashboard/LatestPublication";
import HealthPanel from "./dashboard/HealthPanel";

export const metadata = { title: "Dashboard" };

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  const admin = await requireAdmin();
  const [data, overview] = await Promise.all([getDashboardData(), getWebsiteOverview()]);
  const firstName = admin.name.split(/\s+/)[0];
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
  });

  return (
    <AdminShell admin={admin} current="/admin">
      <section className="admin-banner" aria-labelledby="welcome-title">
        <div>
          <h1 id="welcome-title">Welcome to APRF Admin Panel</h1>
          <p>Hello {firstName}. Manage website content and review recent activity.</p>
        </div>
        <p className="admin-banner-date">
          <CalendarDays size={18} aria-hidden="true" /> {today}
        </p>
      </section>

      <div className="admin-dash-row is-top">
        <PortfolioPanel overview={overview} />
        <DomainsPanel overview={overview} />
        <QuickActions actions={quickActionsFor(admin.role)} />
      </div>

      <div className="admin-dash-row">
        <ActivityPanel items={buildActivity(data, admin.role)} isSuperAdmin={admin.role === "SUPER_ADMIN"} />
        <LatestPublication items={overview.latest} />
        <HealthPanel data={data} notices={buildNotices(overview)} />
      </div>
    </AdminShell>
  );
}
