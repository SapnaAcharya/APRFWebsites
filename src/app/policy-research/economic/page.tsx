import EconomicPolicyHero from "@/components/policy-research/economic/EconomicPolicyHero";
import EconomicPolicyOverview from "@/components/policy-research/economic/EconomicPolicyOverview";
import EconomicFocusAreas from "@/components/policy-research/economic/EconomicFocusAreas";
import EconomicPolicyApproach from "@/components/policy-research/economic/EconomicPolicyApproach";
import EconomicPolicyClosing from "@/components/policy-research/economic/EconomicPolicyClosing";
import { getPageText } from "@/lib/db/page-text";
import { pageMetadata } from "@/lib/db/seo";
import { POLICY_RESEARCH_TEXT_PREFIX, policyResearchText } from "@/content/pages/policy-research";
import { getPolicyAreas } from "@/lib/db/research-areas";
import { getImageSlots } from "@/lib/db/queries";
import { getHeroSettings } from "@/lib/db/hero-settings";
import { getInfluenceGraphic } from "@/lib/db/influence-graphic";
import { getForcesGraphic } from "@/lib/db/forces-graphic";
import { countWord, fillCount } from "@/components/policy-research/areaRegistry";
import { getResearchVisualSettings } from "@/lib/db/research-visual-settings";
import "./economic-story.css";

export async function generateMetadata() {
  const { economic } = await getPolicyAreas();
  // {count} in the description is the number of focus areas, as a word
  return pageMetadata("/policy-research/economic", { count: countWord(economic.length) });
}

/*
 * The focus areas (Admin → Research areas) are shown once, in
 * EconomicFocusAreas, with APRF's official descriptions.
 * {count} in the wording is the number of areas.
 */
export default async function EconomicPolicyPage() {
  const [pageText, { economic: areas }, slots, heroSettings, influence, forces, parent, researchVisuals] = await Promise.all([
    getPageText(`${POLICY_RESEARCH_TEXT_PREFIX}.economic`, policyResearchText.economic),
    getPolicyAreas(),
    getImageSlots(),
    getHeroSettings("economic"),
    getInfluenceGraphic("economic"),
    getForcesGraphic("economic"),
    // the breadcrumb's parent link: the Policy Research hub's own name
    getPageText(`${POLICY_RESEARCH_TEXT_PREFIX}.hub.hero.breadcrumb`, policyResearchText.hub.hero.breadcrumb),
    getResearchVisualSettings(),
  ]);
  const text = fillCount(pageText, areas.length);

  return (
    <>
      <EconomicPolicyHero text={text.hero} photo={slots["research.economic.hero"].src} animation={slots["research.economic.hero"].animation} parent={parent} settings={heroSettings} />
      <EconomicPolicyOverview text={text.overview} influence={influence} forces={forces} />
      <EconomicFocusAreas text={text.areas} areas={areas} />
      <EconomicPolicyApproach text={text.approach} identifyIllustration={slots["research.economic.stage.identify"].src} visuals={researchVisuals.journeys.economic} />
      <EconomicPolicyClosing text={text.closing} photo={slots["research.economic.hero"].src} />
    </>
  );
}
