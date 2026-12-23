import Link from "next/link";
import { ArrowUp } from "lucide-react";
import type { Trend } from "@/lib/admin/dashboard";
import { ADMIN_ICONS } from "../icons";
import Sparkline from "./Sparkline";

export type Stat = {
  label: string;
  value: number;
  note: string;
  href: string;
  icon: string;
  highlight?: boolean;
  /** Records added over the last weeks: shows "↑ +n" and a sparkline. */
  trend?: Trend;
};

/** The row of key figures at the top (which cards: `stat` in ../modules.ts). */
export default function StatCards({ stats }: { stats: Stat[] }) {
  return (
    <section className="admin-stats" aria-label="Key figures">
      {stats.map(({ label, value, note, href, icon, highlight, trend }) => {
        const Icon = ADMIN_ICONS[icon];
        return (
          <Link key={label} href={href} className={`admin-stat${highlight ? " is-highlight" : ""}`}>
            <span className="admin-stat-icon" aria-hidden="true">{Icon && <Icon size={24} />}</span>
            <span className="admin-stat-body">
              <strong className="admin-stat-value">{value}</strong>
              <span className="admin-stat-label">{label}</span>
              <span className="admin-stat-note">{note}</span>
            </span>
            {trend && (
              <span className="admin-stat-trend">
                {trend.last30 > 0 && (
                  <span className="admin-stat-delta">
                    <ArrowUp size={12} aria-hidden="true" />+{trend.last30}
                    <span className="sr-only"> added in the last 30 days</span>
                  </span>
                )}
                <Sparkline values={trend.weekly} />
              </span>
            )}
          </Link>
        );
      })}
    </section>
  );
}
