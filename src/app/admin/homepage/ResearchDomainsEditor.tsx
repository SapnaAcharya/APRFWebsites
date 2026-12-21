import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import { getResearchDomainsForAdmin } from "@/lib/admin/research";
import Field from "../Field";
import SaveForm from "../SaveForm";
import { saveResearchDomain } from "../research-actions";
import { getMediaLibrary } from "@/lib/admin/media";
import { getHomeResearchVisuals } from "@/lib/db/home-research-visuals";
import ResearchDomainVisualsEditor from "./ResearchDomainVisualsEditor";

/** The homepage's three research cards: title, description and topics of each. */
export default async function ResearchDomainsEditor({ embedded = false }: { embedded?: boolean }) {
  const [domains, topicRows, library, visuals] = await Promise.all([
    getResearchDomainsForAdmin(),
    prisma.siteContent.findMany({ where: { key: { startsWith: "home.research.topics." } }, select: { key: true, content: true } }),
    getMediaLibrary(),
    getHomeResearchVisuals(),
  ]);
  const written = new Map(topicRows.map((r) => [r.key.replace("home.research.topics.", ""), r.content]));

  return (
    <section className={embedded ? "admin-embedded" : "admin-panel-card"} id="research-cards" aria-labelledby="research-cards-title">
      <div className="admin-card-head">
        <div>
          {embedded ? <h3 id="research-cards-title">Research cards</h3> : <h2 id="research-cards-title">Research cards</h2>}
          <p className="admin-card-sub admin-collection-sub">
            The three cards in the homepage&apos;s research section. The research areas themselves are edited under{" "}
            <Link href="/admin/research-areas" className="admin-link">Policy Research</Link>. Each card&apos;s topics are one per line; leave
            them empty to show the research area titles instead. The card colors and destinations retain their domain identity; visual motion, shared diagram and order are managed below.
          </p>
        </div>
      </div>

      {domains.length === 0 ? (
        <p className="admin-empty">No research domains are in the database yet. Run the seed command to add the current homepage content.</p>
      ) : (
        <div className="admin-domain-grid">
          {domains.map((domain) => (
            <div key={domain.id} className={`admin-domain-card is-${domain.slug} admin-research-card`}>
              <SaveForm action={saveResearchDomain} submitLabel="Save card">
                <input type="hidden" name="slug" value={domain.slug} />
                <Field id={`research-${domain.slug}-title`} name="title" label="Card title" kind="text" value={domain.title} required />
                <Field id={`research-${domain.slug}-description`} name="description" label="Description" kind="textarea" value={domain.description} required />
                <Field
                  id={`research-${domain.slug}-topics`}
                  name="topics"
                  label="Topics shown on the card (one per line)"
                  kind="textarea"
                  value={written.get(domain.slug) ?? ""}
                  help={`Empty = research areas: ${domain.areas.map((a) => a.title).join(", ") || "none yet"}`}
                />
              </SaveForm>
            </div>
          ))}
        </div>
      )}
      <ResearchDomainVisualsEditor settings={visuals} library={library} />
    </section>
  );
}
