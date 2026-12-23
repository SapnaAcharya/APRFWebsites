import ResearchJournalsHero from "@/components/publications/research-journals/ResearchJournalsHero";
import ResearchJournalsIntroduction from "@/components/publications/research-journals/ResearchJournalsIntroduction";
import ResearchJournalLibrary from "@/components/publications/research-journals/ResearchJournalLibrary";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/research-journals");
}

export default async function ResearchJournalsPage() {
  const text = await getPageText(`${PUBLICATIONS_TEXT_PREFIX}.researchJournals`, publicationsText.researchJournals);

  return (
    <PublicationPageSections page="research-journals" sections={{ hero: <ResearchJournalsHero text={text.hero} />, intro: <ResearchJournalsIntroduction text={text.intro} />, library: <ResearchJournalLibrary text={text.library} /> }} />
  );
}
