import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { getMessageCounts, getMessages, parseStatusFilter, type MessageStatus } from "@/lib/admin/messages";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import ImageSlotPicker from "../ImageSlotPicker";
import WorkspaceNav, { type WorkspaceGroup } from "../WorkspaceNav";
import ContactLocationForm from "./ContactLocationForm";
import { getMediaLibrary, getSlotChoices } from "@/lib/admin/media";
import { getPageTextSections } from "@/lib/admin/page-text";
import { restorePageTextSection, savePageText } from "../page-text-actions";
import TextSectionsEditor from "../TextSectionsEditor";
import { getSiteTextSections } from "@/lib/admin/content";
import { StatusPill } from "../ListParts";
import ConfirmSubmit from "../ConfirmSubmit";
import { deleteMessage, setMessageStatus } from "../message-actions";

export const metadata = { title: "Messages" };

const FILTERS: { value: MessageStatus | "ALL"; label: string }[] = [
  { value: "NEW", label: "New" },
  { value: "READ", label: "Read" },
  { value: "ARCHIVED", label: "Archived" },
  { value: "ALL", label: "All" },
];

const formatDate = (date: Date) =>
  date.toLocaleString("en-GB", {
    timeZone: "Asia/Kathmandu",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function AdminMessagesPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Inbox searchParams={searchParams} />
    </Suspense>
  );
}

async function Inbox({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const filter = parseStatusFilter(params.status);
  const [counts, messages, siteSections, wording, library, choices] = await Promise.all([
    getMessageCounts(),
    getMessages(filter),
    getSiteTextSections(),
    getPageTextSections("contact"),
    getMediaLibrary(),
    getSlotChoices(),
  ]);
  const contactSections = siteSections.filter((s) => s.id === "site-contact");
  const wordingById = new Map(wording.map((w) => [w.id, w]));

  /* The Contact screen: parts on the left, the open part on the right (?part=). */
  const PARTS = [
    { id: "inbox", group: "Messages", title: "Inbox", lead: "Messages sent through the website's contact form. They contain personal details: reply by email and delete messages you no longer need.", detail: `${counts.NEW} new`, anchor: "contact-information" },
    { id: "details", group: "Contact page", title: "Contact details", lead: "Address, phone, email and website. Shown in the top bar, the footer and on the Contact page; change them here and every page updates.", anchor: "contact-information" },
    { id: "location", group: "Contact page", title: "Office hours & map", lead: "Office hours, map position, and optional location artwork. Leave the coordinates empty to hide the map section.", anchor: "contact-information", images: ["contact.location.illustration" as const] },
    { id: "banner", group: "Contact page", title: "Banner", lead: "The photo and wording at the top of the page.", anchor: "", images: ["contact.hero" as const], text: ["contact-hero"] },
    { id: "intro", group: "Contact page", title: "How can we connect", lead: "The introduction and three ways to get in touch, with an optional editable path illustration.", anchor: "", images: ["contact.path.illustration" as const], text: ["contact-intro"] },
    { id: "cards", group: "Contact page", title: "Contact cards & office", lead: "Headings and labels of the contact details cards, and of the office location section.", anchor: "contact-information", text: ["contact-details", "contact-location"] },
    { id: "form", group: "Contact page", title: "Message form", lead: "The form's headings, field labels, inquiry types, consent and thank-you message.", anchor: "", text: ["contact-form"] },
  ];
  const asked = typeof params.part === "string" ? params.part : "";
  const current = PARTS.find((p) => p.id === asked) ?? PARTS[0];
  const index = PARTS.indexOf(current);
  const groups: WorkspaceGroup[] = ["Messages", "Contact page"].map((title) => ({
    title,
    items: PARTS.filter((p) => p.group === title).map((p) => ({ id: p.id, label: p.title, detail: p.detail, marker: String(PARTS.indexOf(p) + 1).padStart(2, "0") })),
  }));

  return (
    <AdminShell
      admin={admin}
      current="/admin/messages"
      preview={{ path: current.id === "inbox" ? "/contact" : `/contact${current.anchor ? "#" + current.anchor : ""}`, title: "Contact page preview" }}
      previewPlacement="bottom"
    >
      <PageHeader
        title="Contact"
        lead="Manage messages and edit the Contact page. Save page changes to update the website."
        view={{ href: "/contact", label: "View page" }}
      />

      <div className="admin-workspace">
        <WorkspaceNav label="Contact parts" groups={groups} selected={current.id} />

        <div className="admin-workspace-main">
          {current.id === "inbox" ? (
          <div className="admin-panel-card admin-list-card">
          <div className="admin-list-toolbar">
          <nav className="admin-filters" aria-label="Filter messages">
            {FILTERS.map((f) => (
              <Link
                key={f.value}
                href={`/admin/messages?part=inbox&status=${f.value.toLowerCase()}`}
                className="admin-filter"
                aria-current={f.value === filter ? "page" : undefined}
              >
                {f.label} <span className="admin-count">{counts[f.value]}</span>
              </Link>
            ))}
          </nav>
          </div>
    
          {messages.length === 0 ? (
            <p className="admin-empty admin-list-empty">No messages here.</p>
          ) : (
            <>
            <div className="admin-inbox-head" aria-hidden="true">
              <span>Name</span><span>Subject</span><span>Received</span><span>Status</span>
            </div>
            <ul className="admin-inbox">
              {messages.map((m) => (
                <li key={m.id} className={`admin-inbox-item is-${m.status.toLowerCase()}`}>
                  <details>
                    <summary>
                      <span className="admin-inbox-name">
                        <span className="admin-avatar is-small" aria-hidden="true">{m.name.trim().charAt(0).toUpperCase() || "?"}</span>
                        <strong>{m.name}</strong>
                      </span>
                      <span className="admin-inbox-subject">{m.subject}</span>
                      <span className="admin-inbox-date">{formatDate(m.createdAt)}</span>
                      <span>
                        <StatusPill tone={m.status === "NEW" ? "draft" : m.status === "READ" ? "live" : "hidden"}>
                          {m.status === "NEW" ? "New" : m.status === "READ" ? "Read" : "Archived"}
                        </StatusPill>
                      </span>
                    </summary>
                    <div className="admin-inbox-body">
    
                    <dl className="admin-message-meta">
                      <div>
                        <dt>Email</dt>
                        <dd>{m.email}</dd>
                      </div>
                      <div>
                        <dt>Inquiry type</dt>
                        <dd>{m.inquiryType ?? "—"}</dd>
                      </div>
                    </dl>
    
                    <p className="admin-message-body">{m.message}</p>
    
                    <div className="admin-message-actions">
                      <a
                        className="admin-button"
                        href={`mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                      >
                        Reply by email
                      </a>
    
                      {m.status !== "READ" && (
                        <form action={setMessageStatus}>
                          <input type="hidden" name="id" value={m.id} />
                          <input type="hidden" name="status" value="READ" />
                          <button type="submit" className="admin-button is-quiet">
                            Mark as read
                          </button>
                        </form>
                      )}
                      {m.status !== "NEW" && (
                        <form action={setMessageStatus}>
                          <input type="hidden" name="id" value={m.id} />
                          <input type="hidden" name="status" value="NEW" />
                          <button type="submit" className="admin-button is-quiet">
                            Mark as new
                          </button>
                        </form>
                      )}
                      {m.status !== "ARCHIVED" && (
                        <form action={setMessageStatus}>
                          <input type="hidden" name="id" value={m.id} />
                          <input type="hidden" name="status" value="ARCHIVED" />
                          <button type="submit" className="admin-button is-quiet">
                            Archive
                          </button>
                        </form>
                      )}
                      <form action={deleteMessage}>
                        <input type="hidden" name="id" value={m.id} />
                        <ConfirmSubmit
                          className="admin-button is-danger"
                          question={`Delete the message from ${m.name}? This cannot be undone.`}
                        >
                          Delete
                        </ConfirmSubmit>
                      </form>
                    </div>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
            </>
          )}
          </div>
    
    
          ) : (
            <section className="admin-panel-card" id={current.id} aria-labelledby={`${current.id}-title`}>
              <div className="admin-card-head">
                <div>
                  <h2 id={`${current.id}-title`}>
                    <span className="admin-part-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span> {current.title}
                  </h2>
                  <p className="admin-card-sub admin-collection-sub">{current.lead}</p>
                </div>
              </div>
              <div className="admin-fold-stack">
                {"images" in current && current.images?.map((slot) => (
                  <ImageSlotPicker key={slot} slot={slot} chosenId={choices[slot]} library={library} />
                ))}
                {current.id === "details" && <TextSectionsEditor sections={contactSections} collapsed openFirst />}
                {current.id === "location" && <ContactLocationForm />}
                {"text" in current && current.text && (
                  <TextSectionsEditor
                    sections={current.text.flatMap((id) => wordingById.get(id) ?? [])}
                    collapsed
                    openFirst={!("images" in current)}
                    action={savePageText}
                    group="contact"
                    restore={restorePageTextSection}
                  />
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
