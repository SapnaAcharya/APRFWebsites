import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PageHeader from "./PageHeader";

/**
 * An add or edit screen: a back link and title, the form on the left and a
 * side column (status, the record at a glance, delete) on the right. On
 * narrow screens the side column follows the form.
 */
export default function EditorLayout({
  back,
  title,
  lead,
  view,
  aside,
  children,
}: {
  back: { href: string; label: string };
  title: string;
  lead?: React.ReactNode;
  view?: { href: string; label: string } | null;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <Link href={back.href} className="admin-back-link">
        <ArrowLeft size={16} aria-hidden="true" /> {back.label}
      </Link>
      <PageHeader title={title} lead={lead} view={view ?? undefined} />
      <div className={`admin-editor${aside ? "" : " is-single"}`}>
        <div className="admin-editor-main">{children}</div>
        {aside && <div className="admin-editor-side">{aside}</div>}
      </div>
    </>
  );
}

/** A white card in the form column, with its own heading. */
export function EditorCard({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="admin-panel-card admin-editor-card" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {lead && <p className="admin-card-sub">{lead}</p>}
      {children}
    </section>
  );
}

/** A card in the side column. "danger" marks the delete card. */
export function SideCard({
  id,
  title,
  tone,
  children,
}: {
  id: string;
  title: string;
  tone?: "danger";
  children: React.ReactNode;
}) {
  return (
    <section className={`admin-side-card${tone ? ` is-${tone}` : ""}`} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

/** Label and value pairs for a side card; empty values show "Not set". */
export function SideFacts({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="admin-side-facts">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value === "" || value == null ? <span className="admin-not-set">Not set</span> : value}</dd>
        </div>
      ))}
    </dl>
  );
}
