
import PerspectivePapersHero from "@/components/publications/perspective-papers/PerspectivePapersHero";
import PerspectivePapersIntroduction from "@/components/publications/perspective-papers/PerspectivePapersIntroduction";
import PerspectiveThematicArea from "@/components/publications/perspective-papers/PerspectiveThematicArea";
import PerspectivePaperStructure from "@/components/publications/perspective-papers/PerspectivePaperStructure";
import PerspectivePaperLibrary from "@/components/publications/perspective-papers/PerspectivePaperLibrary";
import PerspectivePapersClosing from "@/components/publications/perspective-papers/PerspectivePapersClosing";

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
      <PerspectiveThematicArea />
      <PerspectivePaperStructure />
      <PerspectivePaperLibrary />
      <PerspectivePapersClosing />
    </>
  );
}
