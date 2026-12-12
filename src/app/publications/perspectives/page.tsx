
import PerspectivePapersHero from "@/components/publications/perspective-papers/PerspectivePapersHero";
import PerspectivePapersIntroduction from "@/components/publications/perspective-papers/PerspectivePapersIntroduction";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import PerspectivePaperStructure from "@/components/publications/perspective-papers/PerspectivePaperStructure";
import PerspectivePaperLibrary from "@/components/publications/perspective-papers/PerspectivePaperLibrary";

export const metadata = {
  title: "Perspective Papers | APRF",
  description:
    "Explore analytical perspectives and policy discussions across economic, social, and environmental development.",
};

export default function PerspectivePapersPage() {
  return (
    <>
      <PerspectivePapersHero />
      <PerspectivePapersIntroduction />
      <DomainStrip
        label="THEMATIC PERSPECTIVES"
        heading={<>Three Domains. <span className="green-text">Multiple Dimensions.</span></>}
        description="Perspective papers can explore policy questions across interconnected areas of economic, social, and environmental development."
        categories="perspective-papers"
      />
      <PerspectivePaperStructure />
      <PerspectivePaperLibrary />
    </>
  );
}
