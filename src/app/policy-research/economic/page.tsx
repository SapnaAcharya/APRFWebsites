import EconomicPolicyHero from "@/components/policy-research/economic/EconomicPolicyHero";
import EconomicPolicyOverview from "@/components/policy-research/economic/EconomicPolicyOverview";
import EconomicPolicyAreas from "@/components/policy-research/economic/EconomicPolicyAreas";
import EconomicLandscape from "@/components/policy-research/economic/EconomicLandscape";
import EconomicPolicyApproach from "@/components/policy-research/economic/EconomicPolicyApproach";
import EconomicPolicyClosing from "@/components/policy-research/economic/EconomicPolicyClosing";

export const metadata = {
  title: "Economic Policy Research | APRF",
  description:
    "Explore APRF's economic policy research and its five focus areas.",
};

export default function EconomicPolicyPage() {
  return (
    <>
      <EconomicPolicyHero />
      <EconomicPolicyOverview />
      <EconomicPolicyAreas />
      <EconomicLandscape />
      <EconomicPolicyApproach />
      <EconomicPolicyClosing />
    </>
  );
}
