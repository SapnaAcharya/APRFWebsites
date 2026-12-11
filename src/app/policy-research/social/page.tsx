import SocialPolicyHero from "@/components/policy-research/social/SocialPolicyHero";
import SocialPolicyOverview from "@/components/policy-research/social/SocialPolicyOverview";
import SocialPolicyArea from "@/components/policy-research/social/SocialPolicyArea";
import SocialPolicyApproach from "@/components/policy-research/social/SocialPolicyApproach";
import "./social-story.css";

export const metadata = {
  title: "Social Policy Research | APRF",
  description:
    "Explore APRF's social policy research areas, including education, healthcare, water and sanitation.",
};

export default function SocialPolicyPage() {
  return (
    <>
      <SocialPolicyHero />
      <SocialPolicyOverview />
      <SocialPolicyArea />
      <SocialPolicyApproach />
    </>
  );
}