import ReviewPapersHero from "@/components/publications/review-papers/ReviewPapersHero";
import ReviewPapersIntroduction from "@/components/publications/review-papers/ReviewPapersIntroduction";
import ReviewThemes from "@/components/publications/review-papers/ReviewThemes";
import ReviewPaperProcess from "@/components/publications/review-papers/ReviewPaperProcess";
import ReviewPaperLibrary from "@/components/publications/review-papers/ReviewPaperLibrary";
import ReviewPapersClosing from "@/components/publications/review-papers/ReviewPapersClosing";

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
      <ReviewThemes />
      <ReviewPaperProcess />
      <ReviewPaperLibrary />
      <ReviewPapersClosing />
    </>
  );
}