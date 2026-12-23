import PeopleDirectory from "@/components/about/PeopleDirectory";
import { getActiveTeamMembers } from "@/lib/db/queries";
import { getPageText } from "@/lib/db/page-text";
import { ABOUT_TEXT_PREFIX, aboutText } from "@/content/pages/about";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/about/team");
}

export default async function TeamOfExpertsPage() {
  const [people, labels] = await Promise.all([getActiveTeamMembers("EXPERT"), getPageText(ABOUT_TEXT_PREFIX, aboutText)]);
  return <PeopleDirectory labels={labels.team} people={people} />;
}
