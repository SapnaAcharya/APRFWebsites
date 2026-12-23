import { ACTION_WORDS, ENTITIES } from "@/lib/admin/entities";
import type { DashboardData } from "@/lib/admin/dashboard";

/* "Recent Activities": admin changes and contact-form messages, newest first. */

export type ActivityItem = {
  key: string;
  kind: string; // styling: create | update | delete | new | message …
  icon: string; // a key of ADMIN_ICONS
  title: string;
  sub: string;
  href?: string;
  at: Date;
};

export function buildActivity(data: DashboardData, role: string, limit = 6): ActivityItem[] {
  const changes = data.activity.map((a): ActivityItem => {
    // only super admins manage admin accounts, so only they get that link
    const entity = a.entity === "Admin" && role !== "SUPER_ADMIN" ? undefined : ENTITIES[a.entity];
    return {
      key: `a${a.id}`,
      kind: a.action.toLowerCase(),
      icon: entity?.icon ?? "activity",
      title: a.details || `${ACTION_WORDS[a.action] ?? a.action} ${entity?.label ?? a.entity}`,
      sub: [entity?.label ?? a.entity, a.admin?.name ?? "Someone"].join(" · "),
      href: entity?.href,
      at: a.createdAt,
    };
  });

  const messages = data.messages.map((m): ActivityItem => ({
    key: `m${m.id}`,
    kind: m.status === "NEW" ? "new" : "message",
    icon: "messages",
    title: m.status === "NEW" ? "New message received" : "Message",
    sub: `${m.subject} · from ${m.name}`,
    href: "/admin/messages",
    at: m.createdAt,
  }));

  return [...changes, ...messages].sort((a, b) => b.at.getTime() - a.at.getTime()).slice(0, limit);
}
