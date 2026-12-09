import EnvironmentalPolicyHero from "@/components/policy-research/environmental/EnvironmentalPolicyHero";
import EnvironmentalPolicyOverview from "@/components/policy-research/environmental/EnvironmentalPolicyOverview";
import EnvironmentalPolicyAreas from "@/components/policy-research/environmental/EnvironmentalPolicyAreas";
import EnvironmentalLandscape from "@/components/policy-research/environmental/EnvironmentalLandscape";
import EnvironmentalPolicyApproach from "@/components/policy-research/environmental/EnvironmentalPolicyApproach";
import EnvironmentalPolicyClosing from "@/components/policy-research/environmental/EnvironmentalPolicyClosing";

export const metadata = {
  title: "Environmental Policy Research | APRF",
  description:
    "Explore APRF's environmental policy research areas, including climate action, green economy, and pollution control and waste management.",
};

export default function EnvironmentalPolicyPage() {
  return (
    <>
      <EnvironmentalPolicyHero />
      <EnvironmentalPolicyOverview />
      <EnvironmentalPolicyAreas />
      <EnvironmentalLandscape />
      <EnvironmentalPolicyApproach />
      <EnvironmentalPolicyClosing />
    </>
  );
}
