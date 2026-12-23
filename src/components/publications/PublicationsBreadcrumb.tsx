"use client";

import Link from "next/link";
import { usePublicationListText } from "@/components/publications/PublicationsContext";

/*
 * Breadcrumb for the publication heroes, in the same pattern as the policy
 * research and projects pages: Home / Publications / <page>, the current
 * page marked with aria-current. Placed as the first child of each hero
 * section and pinned to its top edge, like the policy research heroes.
 * Styles: .pub-breadcrumb in src/styles/pages/publications/breadcrumb.css.
 */
export default function PublicationsBreadcrumb({ current }: { current?: string }) {
  // the two fixed words are editable: Admin → Page wording → Record pages
  const { breadcrumbHome, breadcrumbPublications } = usePublicationListText();
  return (
    <nav className="container pub-breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">{breadcrumbHome}</Link>
        </li>
        <li>
          {current ? (
            <Link href="/publications">{breadcrumbPublications}</Link>
          ) : (
            <span aria-current="page">{breadcrumbPublications}</span>
          )}
        </li>
        {current && (
          <li>
            <span aria-current="page">{current}</span>
          </li>
        )}
      </ol>
    </nav>
  );
}
