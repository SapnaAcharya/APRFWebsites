"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { filterPublications, type Publication, type PublicationCategory } from "@/data/publications";
import type { PolicyArea, PolicyDomainSlug } from "@/components/policy-research/areaRegistry";
import { recordsText, type RecordsText } from "@/content/pages/records";

/*
 * The published records, read once on the server by the publications layout
 * (src/app/publications/layout.tsx) and shared with the client components
 * that list, count or filter them. The research areas of each domain
 * (Admin → Research areas) are shared the same way, for the area trees.
 */

export type PolicyAreasByDomain = Record<PolicyDomainSlug, PolicyArea[]>;

const PublicationsContext = createContext<Publication[]>([]);
const AreasContext = createContext<PolicyAreasByDomain>({ economic: [], social: [], environmental: [] });
const DomainTitlesContext = createContext<Partial<Record<PolicyDomainSlug, string>>>({});
const ListTextContext = createContext<RecordsText["publicationList"]>(recordsText.publicationList);
/** Banner photos chosen in Admin → Publications → Page banners, by photo name; none = the default files. */
export type HeroPhotoChoices = Partial<Record<string, string>>;
const HeroPhotosContext = createContext<HeroPhotoChoices>({});
/** How each banner is animated (Admin → Publications → Page banners), by photo name; none = stays still. */
export type HeroAnimationChoices = Partial<Record<string, string>>;
const HeroAnimationsContext = createContext<HeroAnimationChoices>({});

export function PublicationsProvider({
  records,
  areas,
  listText,
  domainTitles,
  heroPhotos = {},
  heroAnimations = {},
  children,
}: {
  records: Publication[];
  areas: PolicyAreasByDomain;
  listText: RecordsText["publicationList"];
  /** the domains' titles (homepage research cards), by slug */
  domainTitles: Partial<Record<PolicyDomainSlug, string>>;
  /** the banner photos chosen in the admin (only those changed from the default) */
  heroPhotos?: HeroPhotoChoices;
  /** the banners that have an animation chosen */
  heroAnimations?: HeroAnimationChoices;
  children: ReactNode;
}) {
  return (
    <PublicationsContext.Provider value={records}>
      <AreasContext.Provider value={areas}>
        <ListTextContext.Provider value={listText}>
          <DomainTitlesContext.Provider value={domainTitles}>
            <HeroPhotosContext.Provider value={heroPhotos}>
              <HeroAnimationsContext.Provider value={heroAnimations}>{children}</HeroAnimationsContext.Provider>
            </HeroPhotosContext.Provider>
          </DomainTitlesContext.Provider>
        </ListTextContext.Provider>
      </AreasContext.Provider>
    </PublicationsContext.Provider>
  );
}

/** The banner photo chosen for a family of pages, or undefined for the default file. */
export function useHeroPhoto(name: string): string | undefined {
  return useContext(HeroPhotosContext)[name];
}

/** The animation chosen for a family of pages' banner, or undefined when it stays still. */
export function useHeroAnimation(name: string): string | undefined {
  return useContext(HeroAnimationsContext)[name];
}

/** The Policy Research domains' titles, by slug. */
export function useDomainTitles(): Partial<Record<PolicyDomainSlug, string>> {
  return useContext(DomainTitlesContext);
}

/** The labels of the publication lists (Admin → Page wording → Record pages). */
export function usePublicationListText(): RecordsText["publicationList"] {
  return useContext(ListTextContext);
}

/** The visible research areas of each Policy Research domain, in order. */
export function usePolicyAreas(): PolicyAreasByDomain {
  return useContext(AreasContext);
}

/** Published records in the given categories, newest first. */
export function usePublications(categories: PublicationCategory | PublicationCategory[]): Publication[] {
  const records = useContext(PublicationsContext);
  const key = Array.isArray(categories) ? categories.join(",") : categories;
  return useMemo(
    () => filterPublications(records, key.split(",") as PublicationCategory[]),
    [records, key],
  );
}
