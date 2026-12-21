import type { ReactNode } from "react";
import { getPublicationLayout } from "@/lib/db/publication-layout";
import type { PublicationPageId } from "@/lib/content/publication-layout";
export default async function PublicationPageSections({ page, sections }: { page: PublicationPageId; sections: Record<string, ReactNode> }) {
  const config = (await getPublicationLayout()).pages[page];
  return <div className="publication-page-sections" data-publication-motion={config.motion}>{config.order.filter((name) => !config.hidden.includes(name)).map((name) => <div className="publication-page-section" key={name}>{sections[name]}</div>)}</div>;
}
