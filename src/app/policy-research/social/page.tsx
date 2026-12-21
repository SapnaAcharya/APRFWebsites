import SocialPolicyHero from "@/components/policy-research/social/SocialPolicyHero";
import SocialPolicyOverview from "@/components/policy-research/social/SocialPolicyOverview";
import SocialPolicyArea from "@/components/policy-research/social/SocialPolicyArea";
import SocialPolicyApproach from "@/components/policy-research/social/SocialPolicyApproach";
import { getPageText } from "@/lib/db/page-text";
import { POLICY_RESEARCH_TEXT_PREFIX, policyResearchText } from "@/content/pages/policy-research";
import { getPolicyAreas } from "@/lib/db/research-areas";
import { getImageSlots } from "@/lib/db/queries";
import { getHeroSettings } from "@/lib/db/hero-settings";
import { getInfluenceGraphic } from "@/lib/db/influence-graphic";
import { fillCount } from "@/components/policy-research/areaRegistry";
import "./social-story.css";
import { pageMetadata } from "@/lib/db/seo";
import { getResearchVisualSettings } from "@/lib/db/research-visual-settings";

export function generateMetadata() {
  return pageMetadata("/policy-research/social");
}

export default async function SocialPolicyPage() {
  const [pageText, { social: areas }, slots, heroSettings, influence, parent, researchVisuals] = await Promise.all([
    getPageText(`${POLICY_RESEARCH_TEXT_PREFIX}.social`, policyResearchText.social),
    getPolicyAreas(),
    getImageSlots(),
    getHeroSettings("social"),
    getInfluenceGraphic("social"),
    // the breadcrumb's parent link: the Policy Research hub's own name
    getPageText(`${POLICY_RESEARCH_TEXT_PREFIX}.hub.hero.breadcrumb`, policyResearchText.hub.hero.breadcrumb),
    getResearchVisualSettings(),
  ]);
  // {count} in the wording is the number of research areas
  const text = fillCount(pageText, areas.length);

  return (
    <>
      <SocialPolicyHero text={text.hero} photo={slots["research.social.hero"].src} animation={slots["research.social.hero"].animation} parent={parent} settings={heroSettings} />
      <SocialPolicyOverview text={text.overview} areas={areas} influence={influence} />
      <SocialPolicyArea text={text.areas} areas={areas} />
      <SocialPolicyApproach text={text.approach} visuals={researchVisuals.journeys.social} />
    </>
  );
}
