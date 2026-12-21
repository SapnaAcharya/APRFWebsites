"use client";

import { useEffect, useState, type ReactNode } from "react";
import { LayoutGrid } from "lucide-react";
import { EconomicIcon, SocialIcon, EnvironmentalIcon } from "@/components/home/domainIcons";
import {
  DOMAIN_CHANGED_EVENT,
  SHOW_DOMAIN_EVENT,
} from "@/components/publications/PublicationListing";
import { usePublicationListText, usePublications } from "@/components/publications/PublicationsContext";
import { type PublicationCategory, type PublicationDomain } from "@/data/publications";
import CollectionArt, { type CollectionArtKind } from "./CollectionArt";
import PagePhoto, { type PageImage } from "./PageImage";

/*
 * Header of a publication collection: the existing label, heading and
 * sentence, a drawing (see CollectionArt) and optional domain tabs.
 *
 * The tabs are the domain filter for the list below. They only work once the
 * collection has real records; until then they show as plain labels, so
 * nothing looks clickable that does nothing. No counts are shown.
 * Styles: .pcol-* in src/styles/pages/publications/graphics.css.
 */

const domains: { name: PublicationDomain; tone: string; Icon: typeof EconomicIcon }[] = [
  { name: "Economic", tone: "economic", Icon: EconomicIcon },
  { name: "Social", tone: "social", Icon: SocialIcon },
  { name: "Environmental", tone: "environmental", Icon: EnvironmentalIcon },
];

export default function CollectionHeader({
  label,
  heading,
  description,
  categories,
  art,
  image = null,
  tabs = true,
}: {
  label: string;
  heading: ReactNode;
  description: string;
  categories: PublicationCategory | PublicationCategory[];
  /** which drawing to show beside the text */
  art: CollectionArtKind;
  /** a photo chosen in the admin; replaces the drawing when set */
  image?: PageImage | null;
  /** domain tabs under the text; off for a plain header */
  tabs?: boolean;
}) {
  const hasRecords = usePublications(categories).length > 0;
  const allLabel = usePublicationListText().all;
  const [active, setActive] = useState<"All" | PublicationDomain>("All");

  useEffect(() => {
    const onChanged = (event: Event) =>
      setActive((event as CustomEvent<"All" | PublicationDomain>).detail);
    window.addEventListener(DOMAIN_CHANGED_EVENT, onChanged);
    return () => window.removeEventListener(DOMAIN_CHANGED_EVENT, onChanged);
  }, []);

  const pick = (value: "All" | PublicationDomain) => {
    setActive(value);
    window.dispatchEvent(new CustomEvent(SHOW_DOMAIN_EVENT, { detail: value }));
  };

  return (
    <div className="pcol">
      <div className="pcol-text">
        <span className="section-label">{label}</span>
        <h2 className="section-heading">{heading}</h2>
        <p className="section-description">{description}</p>

        {tabs && (
        <div className="pcol-tabs" role={hasRecords ? "group" : undefined} aria-label={hasRecords ? "Filter by research area" : undefined}>
          {hasRecords && (
            <button
              type="button"
              className={`pcol-tab is-all${active === "All" ? " active" : ""}`}
              aria-pressed={active === "All"}
              onClick={() => pick("All")}
            >
              <LayoutGrid size={16} aria-hidden="true" />
              {allLabel}
            </button>
          )}

          {domains.map(({ name, tone, Icon }) =>
            hasRecords ? (
              <button
                type="button"
                key={name}
                className={`pcol-tab tone-${tone}${active === name ? " active" : ""}`}
                aria-pressed={active === name}
                onClick={() => pick(active === name ? "All" : name)}
              >
                <Icon size={16} />
                {name}
              </button>
            ) : (
              <span key={name} className={`pcol-tab is-static tone-${tone}`}>
                <Icon size={16} />
                {name}
              </span>
            ),
          )}
        </div>
        )}
      </div>

      {image ? <PagePhoto image={image} className="pcol-photo" sizes="(max-width: 600px) 100vw, 520px" /> : <CollectionArt kind={art} />}
    </div>
  );
}
