import EnvironmentalPolicyHero from "@/components/policy-research/environmental/EnvironmentalPolicyHero";
import EnvironmentalPolicyOverview from "@/components/policy-research/environmental/EnvironmentalPolicyOverview";
import EnvironmentalPolicyAreas from "@/components/policy-research/environmental/EnvironmentalPolicyAreas";
import EnvironmentalPolicyApproach from "@/components/policy-research/environmental/EnvironmentalPolicyApproach";
import "./environmental-story.css";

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
      <EnvironmentalPolicyApproach />
    </>
  );
}
