import EnvironmentalPolicyHero from "@/components/policy-research/environmental/EnvironmentalPolicyHero";
import EnvironmentalPolicyOverview from "@/components/policy-research/environmental/EnvironmentalPolicyOverview";
import EnvironmentalPolicyAreas from "@/components/policy-research/environmental/EnvironmentalPolicyAreas";
import EnvironmentalPolicyApproach from "@/components/policy-research/environmental/EnvironmentalPolicyApproach";
import { getPageText } from "@/lib/db/page-text";
import { POLICY_RESEARCH_TEXT_PREFIX, policyResearchText } from "@/content/pages/policy-research";
import { getPolicyAreas } from "@/lib/db/research-areas";
import { getImageSlots } from "@/lib/db/queries";
import { getHeroSettings } from "@/lib/db/hero-settings";
import { getInfluenceGraphic } from "@/lib/db/influence-graphic";
import { fillCount } from "@/components/policy-research/areaRegistry";
import "./environmental-story.css";
import { pageMetadata } from "@/lib/db/seo";
import { getResearchVisualSettings } from "@/lib/db/research-visual-settings";

export function generateMetadata() {
  return pageMetadata("/policy-research/environmental");
}

export default async function EnvironmentalPolicyPage() {
  const [pageText, { environmental: areas }, slots, heroSettings, influence, parent, researchVisuals] = await Promise.all([
    getPageText(`${POLICY_RESEARCH_TEXT_PREFIX}.environmental`, policyResearchText.environmental),
    getPolicyAreas(),
    getImageSlots(),
    getHeroSettings("environmental"),
    getInfluenceGraphic("environmental"),
    // the breadcrumb's parent link: the Policy Research hub's own name
    getPageText(`${POLICY_RESEARCH_TEXT_PREFIX}.hub.hero.breadcrumb`, policyResearchText.hub.hero.breadcrumb),
    getResearchVisualSettings(),
  ]);
  // {count} in the wording is the number of research areas
  const text = fillCount(pageText, areas.length);

  return (
    <>
      <EnvironmentalPolicyHero text={text.hero} photo={slots["research.environmental.hero"].src} animation={slots["research.environmental.hero"].animation} parent={parent} settings={heroSettings} />
      <EnvironmentalPolicyOverview text={text.overview} areas={areas} influence={influence} />
      <EnvironmentalPolicyAreas text={text.areas} areas={areas} />
      <EnvironmentalPolicyApproach text={text.approach} visuals={researchVisuals.journeys.environmental} />
    </>
  );
}
