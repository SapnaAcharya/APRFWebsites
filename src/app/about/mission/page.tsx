import MissionSection from "@/components/about/MissionSection";
import { getAboutText } from "@/lib/db/queries";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/about/mission");
}

export default async function MissionPage() {
  return <MissionSection text={await getAboutText()} />;
}
