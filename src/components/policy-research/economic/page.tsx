
import EconomicPolicyHero from "@/components/policy-research/economic/EconomicPolicyHero";
import EconomicPolicyOverview from "@/components/policy-research/economic/EconomicPolicyOverview";

export const metadata = {
  title: "Economic Policy Research | APRF",
  description:
    "Explore APRF's economic policy research domain and its five official focus areas.",
};

export default function EconomicPolicyPage() {
  return (
    <>
      <EconomicPolicyHero />
      <EconomicPolicyOverview />
    </>
  );
}
