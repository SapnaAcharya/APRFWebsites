import { getPageText } from "@/lib/db/page-text";
import { forceTextDefaults, getForcesGraphic } from "@/lib/db/forces-graphic";
import {
  POLICY_RESEARCH_TEXT_PREFIX,
  policyResearchText,
} from "@/content/pages/policy-research";
import {
  DEFAULT_ICONS,
  FORCE_ICON_NAMES,
  FORCE_ICONS,
  FORCE_IDS,
  FORCE_TEXT_FIELDS,
  MAX_FORCE_DESCRIPTION,
  MAX_FORCE_TITLE,
  MIN_SHOWN_FORCES,
  type ForceDomain,
} from "@/lib/forces-graphic";
import SaveForm from "../SaveForm";
import { saveForcesGraphic } from "../forces-graphic-actions";
import ForceItemsEditor from "./ForceItemsEditor";
import GraphicTextFields from "./GraphicTextFields";

const group = (name: "section" | "centre" | "text") =>
  FORCE_TEXT_FIELDS.filter((f) => f.group === name);

/**
 * Content of a domain page's "Interconnected policy decisions" graphic:
 * A. section information, B. central concept, C. the ring's nodes,
 * D. explanatory text; saved together by saveForcesGraphic(), plus a
 * confirmed reset. Node positions, lines, ring and motion stay in
 * PerspectiveStory.tsx and cannot be edited.
 */
export default async function ForcesGraphicForm({
  domain,
}: {
  domain: ForceDomain;
}) {
  const [page, structure] = await Promise.all([
    getPageText(
      `${POLICY_RESEARCH_TEXT_PREFIX}.${domain}`,
      policyResearchText[domain],
    ),
    getForcesGraphic(domain),
  ]);
  const overview = page.overview;
  const defaults = forceTextDefaults(domain);
  const idPrefix = `forces-${domain}`;
  const values = Object.fromEntries(
    FORCE_TEXT_FIELDS.map(({ field }) => [field, overview[field]]),
  );

  const items = FORCE_IDS.map((id) => ({
    id,
    title: overview.forceItems[id],
    defaultTitle: defaults.items[id],
    description: structure.descriptions[id] ?? "",
    shown: !structure.hidden.includes(id),
    icon: structure.icons[id] ?? DEFAULT_ICONS[id],
    defaultIcon: DEFAULT_ICONS[id],
  }));

  return (
    <div className="admin-hero-manager">
      <SaveForm
        action={saveForcesGraphic}
        submitLabel="Save graphic content"
        className="admin-hero-form"
      >
        <input type="hidden" name="domain" value={domain} />

        <GraphicTextFields
          idPrefix={idPrefix}
          legend="A. Section information"
          help="The same wording as Page wording → Policy Research; saving here updates both. Empty fields use the default."
          fields={group("section")}
          values={values}
          defaults={defaults}
        />
        <GraphicTextFields
          idPrefix={idPrefix}
          legend="B. Central concept"
          help="The circle in the middle of the ring."
          fields={group("centre")}
          values={values}
          defaults={defaults}
        />
        <ForceItemsEditor
          legend="C. Diagram nodes"
          help={`The nodes around the ring, clockwise from the top. Move them, hide some (at least ${MIN_SHOWN_FORCES} stay), rename them or pick another approved icon. The nodes are spaced evenly on the ring; positions and lines are not editable. On phones a description shows under its node; on larger screens it shows on hover.`}
          noun="node"
          items={items}
          initialOrder={structure.order}
          maxTitle={MAX_FORCE_TITLE}
          maxDescription={MAX_FORCE_DESCRIPTION}
          descriptionHelp="Empty by default, which keeps the graphic as it is."
          icons={FORCE_ICON_NAMES.map((name) => ({
            name,
            label: FORCE_ICONS[name],
          }))}
        />
        <GraphicTextFields
          idPrefix={idPrefix}
          legend="D. Explanatory content"
          help="The text beside the ring."
          fields={group("text")}
          values={values}
          defaults={defaults}
        />
      </SaveForm>

      <SaveForm
        action={saveForcesGraphic}
        submitLabel="Reset graphic to defaults"
        className="admin-hero-reset"
      >
        <input type="hidden" name="domain" value={domain} />
        <input type="hidden" name="intent" value="reset" />
        <label className="admin-check">
          <input type="checkbox" name="confirm" value="yes" required />
          Put the graphic back to its original text, nodes, order and icons.
          Saved changes are removed.
        </label>
      </SaveForm>
    </div>
  );
}
