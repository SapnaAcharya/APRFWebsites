import EconomicPolicyHero from "@/components/policy-research/economic/EconomicPolicyHero";
import EconomicPolicyOverview from "@/components/policy-research/economic/EconomicPolicyOverview";
import EconomicFocusAreas from "@/components/policy-research/economic/EconomicFocusAreas";
import EconomicPolicyApproach from "@/components/policy-research/economic/EconomicPolicyApproach";
import EconomicPolicyClosing from "@/components/policy-research/economic/EconomicPolicyClosing";
import "./economic-story.css";

export const metadata = {
  title: "Economic Policy Research | APRF",
  description:
    "Explore APRF's economic policy research and its five focus areas.",
};

/*
 * The five focus areas are shown once, in EconomicFocusAreas, with APRF's
 * official descriptions (data: components/policy-research/economic/economicAreas.ts).
 */
export default function EconomicPolicyPage() {
  return (
    <>
      <EconomicPolicyHero />
      <EconomicPolicyOverview />
      <EconomicFocusAreas />
      <EconomicPolicyApproach />
      <EconomicPolicyClosing />
    </>
  );
}
