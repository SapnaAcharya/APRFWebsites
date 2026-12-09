import PolicyBriefsHero from "@/components/publications/policy-briefs/PolicyBriefsHero";
import PolicyBriefsIntroduction from "@/components/publications/policy-briefs/PolicyBriefsIntroduction";
import PolicyBriefLibrary from "@/components/publications/policy-briefs/PolicyBriefLibrary";
import PolicyBriefsClosing from "@/components/publications/policy-briefs/PolicyBriefsClosing";

export const metadata = {
  title: "Policy Briefs | APRF",
  description:
    "Explore policy briefs and research insights from Apex Policy Research Foundation.",
};

export default function PolicyBriefsPage() {
  return (
    <>
      <PolicyBriefsHero />
      <PolicyBriefsIntroduction />
      <PolicyBriefLibrary />
      <PolicyBriefsClosing />
    </>
  );
}