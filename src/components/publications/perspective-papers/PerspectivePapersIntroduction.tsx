import AboutCards from "@/components/publications/graphics/AboutCards";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import type { PublicationsText } from "@/content/pages/publications";

/* Same "About" layout as Policy Briefs (see graphics/AboutCards.tsx). */
export default function PerspectivePapersIntroduction({ text, images = [] }: { text: PublicationsText["perspectivePapers"]["intro"]; images?: (PageImage | null)[] }) {
  return <AboutCards id="perspective-introduction" label={text.label} heading={text.heading} description={text.description} cards={text.parts} note={text.note} family="fam-perspectives" images={images} />;
}
