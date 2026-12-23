import CorePillars from "@/components/about/CorePillars";
import { getPageText } from "@/lib/db/page-text";
import { ABOUT_TEXT_PREFIX, aboutText } from "@/content/pages/about";
import { getAboutPillars, getAboutText } from "@/lib/db/queries";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/about/core-pillars");
}

export default async function CorePillarsPage() {
  const [items, text, labels] = await Promise.all([getAboutPillars(), getAboutText(), getPageText(ABOUT_TEXT_PREFIX, aboutText)]);
  return <CorePillars items={items} text={text} labels={labels.pillarsPage} />;
}
