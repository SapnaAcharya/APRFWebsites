import ReviewPapersHero from "@/components/publications/review-papers/ReviewPapersHero";
import ReviewPapersIntroduction from "@/components/publications/review-papers/ReviewPapersIntroduction";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import ReviewPaperProcess from "@/components/publications/review-papers/ReviewPaperProcess";
import ReviewPaperLibrary from "@/components/publications/review-papers/ReviewPaperLibrary";

export const metadata = {
  title: "Review Papers | APRF",
  description:
    "Explore research reviews and knowledge synthesis across economic, social, and environmental policy domains.",
};

export default function ReviewPapersPage() {
  return (
    <>
      <ReviewPapersHero />
      <ReviewPapersIntroduction />
      <DomainStrip
        label="AREAS OF INTEREST"
        heading="Reviewing Knowledge Across Policy Domains."
        description="Review papers can help connect existing knowledge across economic, social, and environmental policy issues."
        categories="review-papers"
      />
      <ReviewPaperProcess />
      <ReviewPaperLibrary />
    </>
  );
}