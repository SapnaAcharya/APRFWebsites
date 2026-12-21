import VisionSection from "@/components/about/VisionSection";
import { getAboutText } from "@/lib/db/queries";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/about/vision");
}

export default async function VisionPage() {
  return <VisionSection text={await getAboutText()} />;
}
