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

/** Colour coding: economic = navy, social = crimson, environmental = green. */
export type DomainTone = "economic" | "social" | "environmental";

interface ResearchDomain {
  number: string;
  tone: DomainTone;
  title: string;
  shortTitle: string;
  description: string;
  topics: string[];
  image: string;
  href: string;
  Icon: ComponentType<{ size?: number; strokeWidth?: number }>;
}

const researchDomains: ResearchDomain[] = [
  {
    number: "01",
    tone: "economic",
    title: "Economic Policy Research",
    shortTitle: "Economic Policy",
    description:
      "Exploring economic challenges, opportunities, and policy choices that influence Nepal's development.",
    topics: [
      "Fiscal & Monetary Policy",
      "Industrial, Investment & Trade Policy",
      "Labor, Employment & Migration Policy",
      "Digital Economy & Innovation Policy",
      "Fiscal Federalism",
    ],
    image: "/images/research/economic-policy.webp",
    href: "/policy-research/economic",
    Icon: EconomicIcon,
  },
  {
    number: "02",
    tone: "social",
    title: "Social Policy Research",
    shortTitle: "Social Policy",
    description:
      "Examining social challenges and policy priorities that contribute to inclusive and equitable development.",
    topics: [
      "Education Policy",
      "Healthcare Policy",
      "Water and Sanitation Policy",
    ],
    image: "/images/research/social-policy.webp",
    href: "/policy-research/social",
    Icon: SocialIcon,
  },
  {
    number: "03",
    tone: "environmental",
    title: "Environmental Policy Research",
    shortTitle: "Environmental Policy",
    description:
      "Exploring environmental challenges and sustainable approaches for Nepal's long-term development.",
    topics: [
      "Climate Action",
      "Green Economy",
      "Pollution Control and Waste Management",
    ],
    image: "/images/research/environmental-policy.webp",
    href: "/policy-research/environmental",
    Icon: EnvironmentalIcon,
  },
];

/**
 * The three research domains as white cards (photo on top), in the same
 * light layout as the rest of the site.
 *
 * Edit text and photos in the researchDomains array above.
 * Styles: .dc-* in src/app/home.css.
 */
function DomainCards({ domains }: { domains: ResearchDomain[] }) {
  const reduce = useReducedMotion();

  return (
    <ol className="dc-grid">
      {domains.map((d, i) => {
        const Icon = d.Icon;
        return (
          <motion.li
            key={d.number}
            className={`dc-card tone-${d.tone}`}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
          >
            <div className="dc-photo">
              <Image
                src={d.image}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 400px"
              />
              <span className="dc-number">{d.number}</span>
            </div>

            <div className="dc-body">
              <div className="dc-head">
                <span className="dc-icon">
                  <Icon size={24} strokeWidth={3.6} />
                </span>
                <span className="dc-category">{d.shortTitle}</span>
              </div>

              <h3>{d.title}</h3>
              <p>{d.description}</p>

              <ul className="dc-topics" aria-label={`${d.shortTitle} areas`}>
                {d.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>

              <Link href={d.href} className="dc-link">
                Explore Research <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}

export default function ResearchDomains() {
  const reduceIntro = useReducedMotion();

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
            OUR RESEARCH DOMAINS
          </motion.span>

          <div className="research-domains-heading-content">
            <div className="rd-intro">
              {/* "\n" = line break, *starred* words = green */}
              <TextReveal
                as="h2"
                className="section-heading"
                text="Three Areas. *One Shared Purpose.*"
              />
              <TextReveal
                variant="fade"
                delay={0.4}
                text="Explore the interconnected research domains through which APRF examines policy challenges, generates insights, and contributes to development discussions."
              />
            </div>

            {/* The headline as a picture: three domains flowing into one purpose */}
            <DomainConverge />
          </div>
        </div>

        {/* The three domains as cards (see DomainCards above) */}
        <DomainCards domains={researchDomains} />

        {/* Closing Statement */}
        <motion.div
          className="research-domains-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: DURATION.base, ease: EASE }}
        >
          <span className="research-domains-footer-line" />
          <p>
            Connecting research, policy, and development
            perspectives for a sustainable future.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
