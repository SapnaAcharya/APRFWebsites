import { getPageText } from "@/lib/db/page-text";
import { getInfluenceGraphic, influenceTextDefaults } from "@/lib/db/influence-graphic";
import { POLICY_RESEARCH_TEXT_PREFIX, policyResearchText } from "@/content/pages/policy-research";
import type { MediaItem } from "@/lib/admin/media";
import { influenceIds, influenceTextFields, type InfluenceDomain, type InfluenceId } from "@/lib/influence-graphic";
import SaveForm from "../SaveForm";
import { saveInfluenceGraphic } from "../influence-graphic-actions";
import InfluenceItemsEditor from "./InfluenceItemsEditor";
import GraphicTextFields from "./GraphicTextFields";

/**
 * Content of a domain page's "policies influence" graphic: section wording,
 * outcome, paragraph and the items (and, on Social, the wording of the
 * research areas street), saved together by saveInfluenceGraphic(); plus a
 * confirmed reset. The wording fields edit the same SiteContent keys as Page
 * wording. Only content is edited here; the drawings, lines and motion stay
 * in the page's components.
 */
export default async function InfluenceGraphicForm({ domain, library }: { domain: InfluenceDomain; library: MediaItem[] }) {
  const [page, structure] = await Promise.all([
    getPageText(`${POLICY_RESEARCH_TEXT_PREFIX}.${domain}`, policyResearchText[domain]),
    getInfluenceGraphic(domain),
  ]);
  const overview: Record<string, unknown> = page.overview;
  const titles = overview.influenceItems as Record<InfluenceId, string>;
  const defaults = influenceTextDefaults(domain);
  const fields = influenceTextFields(domain);
  const values = Object.fromEntries(fields.map(({ field }) => [field, String(overview[field] ?? "")]));
  const idPrefix = `influence-${domain}`;

  const items = influenceIds(domain).map((itemId) => ({
    id: itemId,
    title: titles[itemId],
    defaultTitle: defaults.items[itemId] ?? itemId,
    description: structure.descriptions[itemId] ?? "",
    imageId: structure.images[itemId]?.id ?? null,
    shown: !structure.hidden.includes(itemId),
  }));
  const areaSteps = fields.filter((f) => f.group === "areas");

  return (
    <div className="admin-hero-manager">
      <SaveForm action={saveInfluenceGraphic} submitLabel="Save graphic content" className="admin-hero-form">
        <input type="hidden" name="domain" value={domain} />

        <GraphicTextFields
          idPrefix={idPrefix}
          legend="1. Section text"
          help="The same wording as Page wording → Policy Research; saving here updates both. Empty fields use the default."
          fields={fields.filter((f) => f.group === "section")}
          values={values}
          defaults={defaults}
        />

        <InfluenceItemsEditor items={items} initialOrder={structure.order} images={library.filter((m) => m.mimeType.startsWith("image/"))} />

        {areaSteps.length > 0 ? (
          <GraphicTextFields
            idPrefix={idPrefix}
            legend={`3. Research areas ${domain === "social" ? "street" : "valley"} (steps 2 and 3)`}
            help={`The windows on the ${domain === "social" ? "street" : "valley"} are the research areas: add, rename, reorder, hide or change their icons in Research areas above. Here you edit the wording around them.`}
            fields={areaSteps}
            values={values}
            defaults={defaults}
          />
        ) : null}
      </SaveForm>

      <SaveForm action={saveInfluenceGraphic} submitLabel="Reset graphic to defaults" className="admin-hero-reset">
        <input type="hidden" name="domain" value={domain} />
        <input type="hidden" name="intent" value="reset" />
        <label className="admin-check">
          <input type="checkbox" name="confirm" value="yes" required />
          Put the graphic back to its original text, items, order and drawings. Saved changes are removed.
        </label>
      </SaveForm>
    </div>
  );
}
