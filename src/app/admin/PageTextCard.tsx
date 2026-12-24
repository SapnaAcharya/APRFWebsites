import { PAGE_TEXT_GROUPS, getPageTextSections, type PageTextGroupId } from "@/lib/admin/page-text";
import TextSectionsEditor from "./TextSectionsEditor";
import { restorePageTextSection, savePageText } from "./page-text-actions";

/**
 * One page area's wording (headings, labels, buttons, captions), shown on
 * its module's own admin screen. Every section opens and saves on its own.
 */
export default async function PageTextCard({
  group,
  id = "page-text",
  title,
  lead,
  only,
}: {
  group: PageTextGroupId;
  id?: string;
  title?: string;
  lead?: React.ReactNode;
  /** show only these sections (ids such as "about-message"); default: all */
  only?: string[];
}) {
  const def = PAGE_TEXT_GROUPS[group];
  const sections = (await getPageTextSections(group)).filter((s) => !only || only.includes(s.id));
  return (
    <section className="admin-panel-card admin-page-text" id={id} aria-labelledby={`${id}-title`}>
      <div className="admin-card-head">
        <div>
          <h2 id={`${id}-title`}>{title ?? `${def.title}: page text`}</h2>
          <p className="admin-card-sub admin-collection-sub">
            {lead ?? def.description} Put <code>*stars*</code> around words to show them in the accent colour; start a
            new line where a heading should break.
          </p>
        </div>
      </div>
      <div className="admin-fold-stack">
        <TextSectionsEditor sections={sections} collapsed action={savePageText} group={group} restore={restorePageTextSection} />
      </div>
    </section>
  );
}
