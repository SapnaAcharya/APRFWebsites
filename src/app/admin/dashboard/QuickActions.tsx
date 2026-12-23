import Link from "next/link";
import { ChevronRight, Zap } from "lucide-react";
import { ADMIN_ICONS } from "../icons";
import type { QuickAction } from "../modules";

/** Shortcuts from the registry (`quick` in ../modules.ts), already limited to the admin's role. */
export default function QuickActions({ actions }: { actions: QuickAction[] }) {
  return (
    <section className="admin-quick" aria-labelledby="quick-title">
      <h2 id="quick-title"><Zap size={20} aria-hidden="true" /> Quick Actions</h2>
      <ul>
        {actions.map(({ href, label, icon }) => {
          const Icon = ADMIN_ICONS[icon];
          return (
            <li key={href}>
              <Link href={href}>
                {Icon && <Icon size={18} aria-hidden="true" />}
                <span>{label}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
