import InstitutionalValues from "@/components/about/InstitutionalValues";
import { getPageText } from "@/lib/db/page-text";
import { ABOUT_TEXT_PREFIX, aboutText } from "@/content/pages/about";
import { getAboutText, getInstitutionalValues } from "@/lib/db/queries";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/about/values");
}

export default async function InstitutionalValuesPage() {
  const [items, text, labels] = await Promise.all([getInstitutionalValues(), getAboutText(), getPageText(ABOUT_TEXT_PREFIX, aboutText)]);
  return <InstitutionalValues items={items} text={text} labels={labels.valuesPage} />;
}
