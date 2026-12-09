
"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import TextReveal from "@/components/motion/TextReveal";
import { useRef, useState, type ComponentType } from "react";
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
 * Scrollytelling story for the three domains.
 *
 * The domain photos are pinned full-screen (position: sticky) while one text
 * card per domain scrolls up over them. Whichever card is in the middle of the
 * screen becomes "active": its photo cross-fades in and the 01/02/03 index
 * on the right updates. The photos also zoom very slowly as you scroll.
 *
 * Edit text and photos in the researchDomains array above.
 * Styles: .ds-* in src/app/home.css.
 */
function DomainStory({ domains }: { domains: ResearchDomain[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const zoom = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);

  return (
    <div className="ds" ref={ref}>
      {/* Pinned background: one photo per domain */}
      <div className="ds-sticky" aria-hidden="true">
        <motion.div className="ds-images" style={reduce ? undefined : { scale: zoom }}>
          {domains.map((d, i) => (
            <motion.div
              key={d.number}
              className="ds-image"
              style={{ backgroundImage: `url("${d.image}")` }}
              initial={false}
              animate={{ opacity: i === active ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 1.1, ease: "easeInOut" }}
            />
          ))}
        </motion.div>
        <div className="ds-overlay" />

        <div className="container ds-index">
          {domains.map((d, i) => (
            <span key={d.number} className={`tone-${d.tone}${i === active ? " is-active" : ""}`}>
              <b>{d.number}</b>
              {d.shortTitle}
            </span>
          ))}
        </div>
      </div>

      {/* Text steps that scroll over the photos */}
      <div className="ds-steps">
        {domains.map((d, i) => {
          const Icon = d.Icon;
          return (
            <motion.div
              key={d.number}
              className="ds-step"
              onViewportEnter={() => setActive(i)}
              viewport={{ amount: 0.5 }}
            >
              <div className="container">
                <motion.article
                  className={`ds-card tone-${d.tone}`}
                  initial={reduce ? false : { opacity: 0, y: 70 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.4 }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <div className="ds-card-top">
                    <span className="ds-card-number">{d.number}</span>
                    <span className="ds-card-icon">
                      <Icon size={26} strokeWidth={3.6} />
                    </span>
                  </div>

                  <span className="ds-card-category">{d.shortTitle}</span>
                  <h3>{d.title}</h3>

                  {/* Picture first: the policy areas as chips */}
                  <div className="ds-card-topics">
                    {d.topics.map((topic) => (
                      <span key={topic}>{topic}</span>
                    ))}
                  </div>

                  {/* Description on demand */}
                  <details className="ds-more">
                    <summary>About this domain</summary>
                    <p>{d.description}</p>
                  </details>

                  <Link href={d.href} className="ds-card-link">
                    Explore Research <ArrowUpRight size={18} />
                  </Link>
                </motion.article>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function ResearchDomains() {
  const reduceIntro = useReducedMotion();

  return (
    <section className="research-domains has-story" id="research-domains">
      <div className="research-domains-container">

        {/* Section Introduction */}
        {/* Heading text animates in by itself when scrolled into view */}
        <div className="research-domains-heading">
          <motion.div
            className="research-domains-label"
            initial={reduceIntro ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: DURATION.base, ease: EASE }}
          >
            <span />
            OUR RESEARCH DOMAINS
          </motion.div>

          <div className="research-domains-heading-content">
            <div className="rd-intro">
              {/* "\n" = line break, *starred* words = green */}
              <TextReveal
                as="h2"
                text={"Three Areas.\n*One Shared Purpose.*"}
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

      </div>

      {/* Pinned-photo story, full width (see DomainStory above) */}
      <DomainStory domains={researchDomains} />

      <div className="research-domains-container">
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
