"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { DURATION, EASE, STAGGER } from "@/components/motion/tokens";
import type { HomeText } from "@/content/pages/home";
import type { HomeResearchVisualSettings } from "@/lib/content/home-research-visuals";
import type { ResearchDomainCardData } from "./ResearchDomains";
import { EconomicIcon, EnvironmentalIcon, SocialIcon } from "./domainIcons";

const DOMAIN_INDEX = { economic: 0, social: 1, environmental: 2 } as const;
const ICONS = { economic: EconomicIcon, social: SocialIcon, environmental: EnvironmentalIcon } as const;
const PATHS = ["M0 30 C 60 30 60 90 120 90", "M0 90 H120", "M0 150 C 60 150 60 90 120 90"];

export default function DomainConverge({ text, domains, settings }: {
  text: HomeText["research"];
  domains: ResearchDomainCardData[];
  settings: HomeResearchVisualSettings;
}) {
  const reduce = !!useReducedMotion();
  const still = reduce || settings.diagramMotion === "still";
  const show = (index: number) => ({
    initial: still ? false : settings.diagramMotion === "draw" ? { opacity: 0, x: -16 } : { opacity: 0 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: settings.diagramMotion === "still" ? 0 : DURATION.base, ease: EASE, delay: still ? 0 : index * STAGGER },
  });
  const description = `${text.diagramDescription}. ${domains.map((domain) => domain.title).join(", then ")}.`;
  const layoutClass = [!settings.showConnectors && "rc-no-lines", !settings.showHub && "rc-no-hub"].filter(Boolean).join(" ");

  return (
    <div className={`rc ${layoutClass}`} id="domain-converge" role="img" aria-label={description} data-rc-palette={settings.diagramPalette} data-rc-motion={settings.diagramMotion}>
      <ul className="rc-nodes" aria-hidden="true">
        {domains.map((domain, index) => {
          if (!(domain.slug in ICONS)) return null;
          const slug = domain.slug as keyof typeof ICONS;
          const Icon = ICONS[slug];
          const name = text.domains[DOMAIN_INDEX[slug]] ?? domain.title;
          const artwork = settings.artwork[slug]?.image;
          return (
            <motion.li key={slug} className={`rc-node tone-${slug}`} {...show(index)}>
              <span className="rc-icon">
                {artwork ? <Image src={artwork} alt="" width={34} height={34} sizes="34px" /> : <Icon size={22} strokeWidth={4} />}
              </span>
              {name}
            </motion.li>
          );
        })}
      </ul>

      {settings.showConnectors && <svg className="rc-lines" viewBox="0 0 120 180" width="120" height="180" preserveAspectRatio="none" aria-hidden="true">
        {domains.map((domain, index) => {
          if (!(domain.slug in ICONS)) return null;
          const slug = domain.slug as keyof typeof ICONS;
          const path = PATHS[index];
          if (!path) return null;
          return (
            <g key={slug} className={`tone-${slug}`}>
              <motion.path
                id={`rc-path-${slug}`}
                d={path}
                className="rc-line"
                initial={still ? false : settings.diagramMotion === "draw" ? { pathLength: 0 } : { opacity: 0 }}
                whileInView={settings.diagramMotion === "draw" ? { pathLength: 1 } : { opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: settings.diagramMotion === "still" ? 0 : settings.diagramMotion === "draw" ? DURATION.draw : DURATION.base, ease: EASE, delay: still ? 0 : 0.3 + index * STAGGER }}
              />
              {settings.showParticles && !still && <circle r="3.5" className="rc-pulse" opacity="0">
                <animateMotion dur="3s" begin={`${2 + index * 0.5}s`} repeatCount="indefinite"><mpath href={`#rc-path-${slug}`} /></animateMotion>
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="3s" begin={`${2 + index * 0.5}s`} repeatCount="indefinite" />
              </circle>}
            </g>
          );
        })}
      </svg>}

      {settings.showHub && <motion.div
        className="rc-hub"
        aria-hidden="true"
        initial={still ? false : settings.diagramMotion === "draw" ? { opacity: 0, scale: 0.8 } : { opacity: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: settings.diagramMotion === "still" ? 0 : DURATION.base, ease: EASE, delay: still ? 0 : 1.1 }}
      >
        <span className="rc-hub-ring"><b>1</b></span>
        <span className="rc-hub-text">{text.sharedPurpose}<small>{text.sharedGoal}</small></span>
      </motion.div>}
    </div>
  );
}
