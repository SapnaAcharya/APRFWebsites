import PolicyDomainsHero from "@/components/policy-research/domains/PolicyDomainsHero";
import PolicyDomainsHub from "@/components/policy-research/domains/PolicyDomainsHub";
import PolicyDomainsList from "@/components/policy-research/domains/PolicyDomainsList";
import "./domains.css";

export const metadata = {
  title: "Policy Research Domains | APRF",
  description:
    "Explore APRF's Economic, Social and Environmental Policy Research domains and their research areas.",
};

export default function PolicyResearchPage() {
  return (
    <>
      <PolicyDomainsHero />
      <PolicyDomainsHub />
      <PolicyDomainsList />
    </>
  );
}
