"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import TextReveal from "@/components/motion/TextReveal";
import { type ComponentType } from "react";
import { DURATION, EASE } from "@/components/motion/tokens";
import { EconomicIcon, SocialIcon, EnvironmentalIcon } from "./domainIcons";
import DomainConverge from "./DomainConverge";
import type { HomeText } from "@/content/pages/home";
import type { HomeResearchVisualSettings } from "@/lib/content/home-research-visuals";

/** Colour coding: economic = navy, social = crimson, environmental = green. */
export type DomainTone = "economic" | "social" | "environmental";

export interface ResearchDomainCardData {
  slug: string;
  title: string;
  description: string;
  topics: string[];
  image: string;
  imageAlt?: string;
}

interface ResearchDomainCard extends ResearchDomainCardData {
  number: string;
  shortTitle: string;
  tone: DomainTone;
  href: string;
  Icon: ComponentType<{ size?: number; strokeWidth?: number }>;
}

const DOMAIN_PRESENTATION: Record<string, Omit<ResearchDomainCard, keyof ResearchDomainCardData | "number" | "shortTitle" | "image" | "imageAlt">> = {
  economic: { tone: "economic", href: "/policy-research/economic", Icon: EconomicIcon },
  social: { tone: "social", href: "/policy-research/social", Icon: SocialIcon },
  environmental: { tone: "environmental", href: "/policy-research/environmental", Icon: EnvironmentalIcon },
};

function prepareCards(domains: ResearchDomainCardData[]): ResearchDomainCard[] {
  return domains.map((domain, index) => {
    const presentation = DOMAIN_PRESENTATION[domain.slug] ?? DOMAIN_PRESENTATION.economic;
    return {
      ...domain,
      number: String(index + 1).padStart(2, "0"),
      shortTitle: domain.title.replace(/\s+Research$/i, ""),
      ...presentation,
    };
  });
}

/**
 * The three research domains as white cards (photo on top), in the same
 * light layout as the rest of the site.
 *
 * Card copy and topics are supplied by the database; the domain's visual
 * treatment (colour, icon and destination) remains in this component.
 * Styles: .dc-* in src/app/home.css.
 */
function DomainCards({ domains, linkText, cardMotion, showIcons }: { domains: ResearchDomainCard[]; linkText: string; cardMotion: HomeResearchVisualSettings["cardMotion"]; showIcons: boolean }) {
  const reduce = useReducedMotion();

  return (
    <ol className="dc-grid">
      {domains.map((d, i) => {
        const Icon = d.Icon;
        return (
          <motion.li
            key={d.number}
            className={`dc-card tone-${d.tone}`}
            initial={reduce || cardMotion === "still" ? false : cardMotion === "rise" ? { opacity: 0, y: 40 } : { opacity: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: cardMotion === "still" ? 0 : 0.7, delay: reduce || cardMotion === "still" ? 0 : i * 0.12, ease: EASE }}
          >
            <div className="dc-photo">
              <Image
                src={d.image}
                alt={d.imageAlt ?? ""}
                fill
                sizes="(max-width: 900px) 100vw, 400px"
              />
              <span className="dc-number">{d.number}</span>
            </div>

            <div className="dc-body">
              <div className="dc-head">
                {showIcons && <span className="dc-icon"><Icon size={24} strokeWidth={3.6} /></span>}
                <span className="dc-category">{d.shortTitle}</span>
              </div>

              <h3>{d.title}</h3>
              <p>{d.description}</p>

              {d.topics.length > 0 && (
                <ul className="dc-topics" aria-label={`${d.shortTitle} areas`}>
                  {d.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              )}

              <Link href={d.href} className="dc-link">
                {linkText} <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}

export default function ResearchDomains({
  label,
  heading,
  introduction,
  domains,
  text,
  visuals,
}: {
  label: string;
  heading: string;
  introduction: string;
  domains: ResearchDomainCardData[];
  text: HomeText["research"];
  visuals: HomeResearchVisualSettings;
}) {
  const reduceIntro = useReducedMotion();
  const bySlug = new Map(domains.map((domain) => [domain.slug, domain]));
  const orderedDomains = visuals.order.map((slug) => bySlug.get(slug)).filter((domain): domain is ResearchDomainCardData => !!domain);
  const cards = prepareCards([...orderedDomains, ...domains.filter((domain) => !visuals.order.includes(domain.slug as (typeof visuals.order)[number]))]);

  return (
    <section className="research-domains" id="research-domains">
      <div className="research-domains-container">

        {/* Section Introduction */}
        {/* Heading text animates in by itself when scrolled into view */}
        <div className="research-domains-heading home-head">
          <motion.span
            className="section-label"
            initial={reduceIntro ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: DURATION.base, ease: EASE }}
          >
            {label}
          </motion.span>

          <div className="research-domains-heading-content">
            <div className="rd-intro">
              {/* "\n" = line break, *starred* words = green */}
              <TextReveal
                as="h2"
                className="section-heading"
                text={heading}
              />
              <TextReveal
                variant="fade"
                delay={0.4}
                text={introduction}
              />
            </div>

            {/* The headline as a picture: three domains flowing into one purpose */}
            {visuals.diagramVisible && <DomainConverge text={text} domains={orderedDomains} settings={visuals} />}
          </div>
        </div>

        {/* The three domains as cards (see DomainCards above) */}
        <DomainCards domains={cards} linkText={text.cardLink} cardMotion={visuals.cardMotion} showIcons={visuals.showCardIcons} />

        {/* Closing Statement */}
        <motion.div
          className="research-domains-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: DURATION.base, ease: EASE }}
        >
          <span className="research-domains-footer-line" />
          <p>{text.closing}</p>
        </motion.div>

      </div>
    </section>
  );
}
