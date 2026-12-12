"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileText, type LucideIcon } from "lucide-react";
import { EconomicIcon, SocialIcon, EnvironmentalIcon } from "@/components/home/domainIcons";
import { economicAreas } from "@/components/policy-research/economic/economicAreas";
import { socialAreas, socialAreaAnchor } from "@/components/policy-research/social/socialAreas";
import {
  environmentalAreas,
  environmentalAreaAnchor,
} from "@/components/policy-research/environmental/environmentalAreas";
import { SHOW_AREA_EVENT } from "@/components/publications/PublicationListing";
import {
  getPublications,
  type PublicationCategory,
  type PublicationDomain,
} from "@/data/publications";

/*
 * APRF's research areas as a tree: each domain is a hub, with branches to
 * its official research areas (titles and icons from the Policy Research
 * pages, so they stay in sync). The branches draw in when the section
 * scrolls into view.
 *
 * An area with publications on this page shows a count and, when tapped,
 * scrolls to the collection below filtered to that area (SHOW_AREA_EVENT).
 * An area with none links to that area on its Policy Research page.
 * Styles: .dt-* in src/styles/pages/publications/graphics.css.
 */

interface Area {
  title: string;
  icon: LucideIcon;
  href: string;
}

const domains: {
  domain: PublicationDomain;
  name: string;
  href: string;
  Icon: typeof EconomicIcon;
  areas: Area[];
  tone: string;
}[] = [
  {
    domain: "Economic",
    name: "Economic Policy Research",
    href: "/policy-research/economic",
    Icon: EconomicIcon,
    areas: economicAreas.map((a) => ({
      title: a.title,
      icon: a.icon,
      href: `/policy-research/economic#economic-area-${a.number}`,
    })),
    tone: "economic",
  },
  {
    domain: "Social",
    name: "Social Policy Research",
    href: "/policy-research/social",
    Icon: SocialIcon,
    areas: socialAreas.map((a) => ({
      title: a.title,
      icon: a.icon,
      href: `/policy-research/social#${socialAreaAnchor(a.id)}`,
    })),
    tone: "social",
  },
  {
    domain: "Environmental",
    name: "Environmental Policy Research",
    href: "/policy-research/environmental",
    Icon: EnvironmentalIcon,
    areas: environmentalAreas.map((a) => ({
      title: a.title,
      icon: a.icon,
      href: `/policy-research/environmental#${environmentalAreaAnchor(a.id)}`,
    })),
    tone: "environmental",
  },
];

interface DomainStripProps {
  id?: string;
  label: string;
  heading: ReactNode;
  description: string;
  /** Publication categories whose records are counted per domain and area. */
  categories: PublicationCategory | PublicationCategory[];
}

const plural = (n: number) => `${n} ${n === 1 ? "publication" : "publications"}`;

export default function DomainStrip({
  id,
  label,
  heading,
  description,
  categories,
}: DomainStripProps) {
  const records = getPublications(categories);
  const treeRef = useRef<HTMLUListElement>(null);
  const inView = useInView(treeRef, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();

  /* show one area in the collection further down this page */
  const showArea = (title: string, from: HTMLElement) => {
    window.dispatchEvent(new CustomEvent(SHOW_AREA_EVENT, { detail: title }));
    const listing = document.querySelector(".pub-listing");
    const target = listing?.closest("section") ?? listing;
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    from.blur();
  };

  return (
    <section className="domain-strip section" id={id}>
      <div className="container">
        <header className="dm-head">
          <span className="section-label">{label}</span>
          <h2 className="section-heading">{heading}</h2>
          <p className="section-description">{description}</p>
        </header>

        <ul ref={treeRef} className={`dt-tree${inView || reduce ? " is-drawn" : ""}`}>
          {domains.map(({ domain, name, href, Icon, areas, tone }) => {
            const domainCount = records.filter((item) => item.domain === domain).length;

            return (
              <li
                key={domain}
                className={`dt-domain tone-${tone}`}
                style={{ "--n": areas.length } as React.CSSProperties}
              >
                <Link href={href} className="dt-hub">
                  <span className="dt-hub-icon">
                    <Icon size={30} />
                  </span>
                  <span className="dt-hub-text">
                    <span className="dt-hub-name">{name}</span>
                    <span className="dt-hub-meta">
                      {domainCount > 0 ? plural(domainCount) : "Explore the research area"}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </span>
                </Link>

                <ul className="dt-areas">
                  {areas.map(({ title, icon: AreaIcon, href: areaHref }, i) => {
                    const count = records.filter((item) => item.topic === title).length;
                    const body = (
                      <>
                        <span className="dt-area-icon">
                          <AreaIcon size={20} strokeWidth={1.8} aria-hidden="true" />
                          {count > 0 && (
                            <span className="dt-area-count" aria-hidden="true">
                              <FileText size={10} strokeWidth={2.4} />
                              {count}
                            </span>
                          )}
                        </span>
                        <span className="dt-area-title">{title}</span>
                      </>
                    );

                    return (
                      <li key={title} className="dt-area" style={{ "--i": i } as React.CSSProperties}>
                        {count > 0 ? (
                          <button
                            type="button"
                            className="dt-area-tile has-items"
                            aria-label={`${title}: show ${plural(count)} below`}
                            onClick={(event) => showArea(title, event.currentTarget)}
                          >
                            {body}
                          </button>
                        ) : (
                          <Link href={areaHref} className="dt-area-tile">
                            {body}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
