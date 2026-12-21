import PeopleDirectory from "@/components/about/PeopleDirectory";
import { getActiveTeamMembers } from "@/lib/db/queries";
import { getPageText } from "@/lib/db/page-text";
import { ABOUT_TEXT_PREFIX, aboutText } from "@/content/pages/about";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/about/advisory-board");
}

export default async function AdvisoryBoardPage() {
  const [people, labels] = await Promise.all([getActiveTeamMembers("ADVISORY_BOARD"), getPageText(ABOUT_TEXT_PREFIX, aboutText)]);
  return <PeopleDirectory labels={labels.advisory} people={people} />;
}
