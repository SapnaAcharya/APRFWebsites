import PolicyDomainsHero from "@/components/policy-research/domains/PolicyDomainsHero";
import PolicyDomainsHub from "@/components/policy-research/domains/PolicyDomainsHub";
import PolicyDomainsList, { domainsWithText } from "@/components/policy-research/domains/PolicyDomainsList";
import { getPageText } from "@/lib/db/page-text";
import { POLICY_RESEARCH_TEXT_PREFIX, policyResearchText } from "@/content/pages/policy-research";
import { getHomeResearchDomains } from "@/lib/db/queries";
import { getPolicyAreas } from "@/lib/db/research-areas";
import "./domains.css";
import { pageMetadata } from "@/lib/db/seo";
import { getResearchVisualSettings } from "@/lib/db/research-visual-settings";

export function generateMetadata() {
  return pageMetadata("/policy-research");
}

export default async function PolicyResearchPage() {
  const [text, databaseDomains, areas, visuals] = await Promise.all([
    getPageText(`${POLICY_RESEARCH_TEXT_PREFIX}.hub`, policyResearchText.hub),
    getHomeResearchDomains(),
    getPolicyAreas(),
    getResearchVisualSettings(),
  ]);
  /* domain titles from the homepage research cards, areas from Admin → Research areas */
  const domains = domainsWithText(databaseDomains, areas).filter((domain) => visuals.hub.visibleDomains.includes(domain.slug as (typeof visuals.hub.visibleDomains)[number]));

  return (
    <>
      <PolicyDomainsHero text={text.hero} domainLinks={domains.map((d) => ({ label: d.title, href: `#${d.id}` }))} />
      <PolicyDomainsHub text={text.glance} domains={domains} visuals={visuals.hub} />
      <PolicyDomainsList text={text.list} domains={domains} />
    </>
  );
}
