import Link from "next/link";

const TABS = [
  { href: "/admin/site", label: "General" },
  { href: "/admin/menus", label: "Menus" },
  { href: "/admin/seo", label: "Search & sharing" },
] as const;

/** The tabs at the top of the Settings screens. */
export default function SettingsTabs({ current }: { current: (typeof TABS)[number]["href"] }) {
  return (
    <nav className="admin-filters admin-settings-tabs" aria-label="Settings">
      {TABS.map((tab) => (
        <Link key={tab.href} href={tab.href} className="admin-filter" aria-current={tab.href === current ? "page" : undefined}>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
