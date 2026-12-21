import KeyObjectives from "@/components/about/KeyObjectives";
import { getPageText } from "@/lib/db/page-text";
import { ABOUT_TEXT_PREFIX, aboutText } from "@/content/pages/about";
import { getAboutText, getObjectives } from "@/lib/db/queries";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/about/objectives");
}

export default async function KeyObjectivesPage() {
  const [items, text, labels] = await Promise.all([getObjectives(), getAboutText(), getPageText(ABOUT_TEXT_PREFIX, aboutText)]);
  return <KeyObjectives items={items} text={text} labels={labels.objectivesPage} />;
}
