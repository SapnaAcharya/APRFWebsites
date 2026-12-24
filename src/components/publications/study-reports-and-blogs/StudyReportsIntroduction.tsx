import AboutCards from "@/components/publications/graphics/AboutCards";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import type { PublicationsText } from "@/content/pages/publications";

/* Same "About" layout as Policy Briefs (see graphics/AboutCards.tsx). */
export default function StudyReportsIntroduction({ text, images = [] }: { text: PublicationsText["studyReports"]["intro"]; images?: (PageImage | null)[] }) {
  return <AboutCards id="study-reports-introduction" label={text.label} heading={text.heading} description={text.description} cards={text.parts} note={text.note} family="fam-updates" images={images} />;
}
