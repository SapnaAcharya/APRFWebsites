import ComingSoonPage from "@/components/ui/ComingSoonPage";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/publications/blogs");
}

export default async function BlogsPage() {
  const text = await getPageText(`${PUBLICATIONS_TEXT_PREFIX}.blogs`, publicationsText.blogs);

  return <ComingSoonPage category={text.title} description={text.description} note={text.note} />;
}
