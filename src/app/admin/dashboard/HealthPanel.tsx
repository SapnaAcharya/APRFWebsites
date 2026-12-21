import Link from "next/link";
import { AlertTriangle, CheckCircle2, Database, HardDrive, Info, UserCheck } from "lucide-react";
import { formatBytes } from "@/lib/admin/media";
import { plural } from "@/lib/admin/format";
import type { DashboardData } from "@/lib/admin/dashboard";
import type { Notice } from "@/lib/admin/dashboard-notices";

/** System status (database, uploads, accounts) and the notices from dashboard-notices.ts. */
export default function HealthPanel({ data, notices }: { data: DashboardData; notices: Notice[] }) {
  const quota = data.storageQuotaBytes;
  const used = quota ? Math.round((data.media.bytes / quota) * 100) : 0;
  const storageUnavailable = data.uploadStorageStatus === "unavailable";
  const checksToReview = notices.length + Number(!data.databaseConnected) + Number(storageUnavailable);
  const uploadStorageLabel =
    data.uploadStorageStatus === "available"
      ? "Storage folder available"
      : data.uploadStorageStatus === "not-created"
        ? "Folder will be created on first upload"
        : "Storage folder unavailable";
  return (
    <section className="admin-panel-card" aria-labelledby="health-title">
      <div className="admin-card-head">
        <h2 id="health-title"><Database size={20} aria-hidden="true" /> Website Health</h2>
        <span className={`admin-health-pill${checksToReview ? " is-warn" : ""}`}>
          {checksToReview ? `${checksToReview} to check` : "All good"}
        </span>
      </div>
      <ul className="admin-health">
        <li>
          <Database size={18} aria-hidden="true" />
          <span><strong>Database</strong><small>{data.databaseConnected ? "Connected" : "Unavailable"}</small></span>
          {data.databaseConnected ? (
            <CheckCircle2 size={18} className="admin-health-ok" aria-label="OK" />
          ) : (
            <AlertTriangle size={18} className="admin-health-warn" aria-label="Check database connection" />
          )}
        </li>
        <li className="admin-health-storage">
          <HardDrive size={18} aria-hidden="true" />
          <span><strong>Uploaded files</strong><small>{uploadStorageLabel} · {data.media.files ? `${plural(data.media.files, "file")} · ${formatBytes(data.media.bytes)}` : "No uploads yet"}{quota ? ` of ${formatBytes(data.storageQuotaBytes ?? 0)} (${used}%)` : ""}</small></span>
          {quota && (
            <span className="admin-meter" role="img" aria-label={`${used}% of storage used`}>
              <span style={{ width: `${Math.min(100, used)}%` }} />
            </span>
          )}
        </li>
        <li>
          <UserCheck size={18} aria-hidden="true" />
          <span><strong>Admin accounts</strong><small>{data.admins} active · {data.signedInToday} signed in today</small></span>
        </li>
      </ul>
      {notices.length > 0 && (
        <ul className="admin-notices">
          {notices.map((n) => (
            <li key={n.id} className={n.tone === "warn" ? "is-warn" : undefined}>
              {n.tone === "warn" ? <AlertTriangle size={16} aria-hidden="true" /> : <Info size={16} aria-hidden="true" />}
              <Link href={n.href}>{n.text}</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
