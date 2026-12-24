import AboutCards from "@/components/publications/graphics/AboutCards";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import type { PublicationsText } from "@/content/pages/publications";

/* Same "About" layout as Policy Briefs (see graphics/AboutCards.tsx). Cards and links can come from Admin → Publications. */
export default function BlogsIntroduction({
  text,
  cards,
  images = [],
  links,
}: {
  text: PublicationsText["blogs"]["intro"];
  /** the cards to show; defaults to the page wording */
  cards?: { title: string; description: string }[];
  images?: (PageImage | null)[];
  links?: { name: string; href: string }[];
}) {
  return <AboutCards id="blogs-introduction" label={text.label} heading={text.heading} description={text.description} cards={cards ?? text.parts} note={text.note} family="fam-updates" images={images} links={links} />;
}
