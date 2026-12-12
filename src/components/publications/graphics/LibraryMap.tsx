"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Landmark, Search, Users, Building2, Briefcase, BookOpenText } from "lucide-react";
import { EconomicIcon, SocialIcon, EnvironmentalIcon } from "@/components/home/domainIcons";
import { EASE } from "@/components/motion/tokens";
import TypeCover from "./TypeCover";
import { families, typesInFamily } from "./publicationTypes";

/*
 * Publications landing: "how the library works" in two pictures.
 *  1. A map: APRF's three research domains feed four publication families,
 *     which reach readers. Every domain and type links to its page.
 *  2. Three steps to find a publication.
 * Domain names are official; reader groups are the site's existing wording
 * (Policy Briefs intro). Section heading, family names and step labels are
 * pending APRF approval.
 * Styles: .lm-* in src/styles/pages/publications/graphics.css.
 */

const domains = [
  { name: "Economic Policy", href: "/policy-research/economic", Icon: EconomicIcon },
  { name: "Social Policy", href: "/policy-research/social", Icon: SocialIcon },
  { name: "Environmental Policy", href: "/policy-research/environmental", Icon: EnvironmentalIcon },
];

const readers = [
  { name: "Policymakers", Icon: Landmark },
  { name: "Institutions", Icon: Building2 },
  { name: "Practitioners", Icon: Briefcase },
  { name: "Interested readers", Icon: Users },
];

/* Connector lines between two evenly spaced columns of `from` and `to` items */
function Connectors({ from, to, delay }: { from: number; to: number; delay: number }) {
  const reduce = useReducedMotion();
  const ys = (n: number) => Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 100);

  return (
    <svg className="lm-connectors" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {ys(from).flatMap((y1, i) =>
        ys(to).map((y2, j) => (
          <motion.path
            key={`${i}-${j}`}
            d={`M0 ${y1} C 50 ${y1}, 50 ${y2}, 100 ${y2}`}
            vectorEffect="non-scaling-stroke"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: delay + (i + j) * 0.04, ease: EASE }}
          />
        )),
      )}
    </svg>
  );
}

const steps = [
  { label: "Pick a publication type", Icon: BookOpenText },
  { label: "Search or filter by research area", Icon: Search },
  { label: "Read or download", Icon: Download },
];

export default function LibraryMap() {
  const reduce = useReducedMotion();
  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.6, delay: i * 0.12, ease: EASE },
        };

  return (
    <section className="library-map section" aria-labelledby="library-map-title">
      <div className="container">
        <header className="lm-head">
          <span className="section-label">HOW THE LIBRARY WORKS</span>
          <h2 id="library-map-title" className="section-heading">
            From research <span className="green-text">to readers.</span>
          </h2>
        </header>

        <div className="lm-map">
          <div className="lm-col lm-domains">
            <p className="lm-col-title">Research domains</p>
            {domains.map(({ name, href, Icon }, i) => (
              <motion.div key={name} {...rise(i)}>
                <Link href={href} className="lm-domain">
                  <span className="lm-domain-icon"><Icon size={24} /></span>
                  {name}
                </Link>
              </motion.div>
            ))}
          </div>

          <Connectors from={3} to={4} delay={0.2} />

          <div className="lm-col lm-families">
            <p className="lm-col-title">Publication families</p>
            {families.map((family, i) => (
              <motion.div key={family.id} className={`lm-family fam-${family.id}`} {...rise(i + 1)}>
                <span className="lm-family-name">{family.name}</span>
                <ul className="lm-family-types">
                  {typesInFamily(family.id).map((type) => (
                    <li key={type.slug}>
                      <Link href={type.href} className="lm-type">
                        <TypeCover shape={type.cover} />
                        <span>{type.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <Connectors from={4} to={4} delay={0.6} />

          <div className="lm-col lm-readers">
            <p className="lm-col-title">Readers</p>
            {readers.map(({ name, Icon }, i) => (
              <motion.div key={name} className="lm-reader" {...rise(i + 2)}>
                <span className="lm-reader-icon"><Icon size={20} strokeWidth={1.6} /></span>
                {name}
              </motion.div>
            ))}
          </div>
        </div>

        <ol className="lm-steps" aria-label="How to find a publication">
          {steps.map(({ label, Icon }, i) => (
            <motion.li key={label} className="lm-step" {...rise(i)}>
              <span className="lm-step-num">{i + 1}</span>
              <span className="lm-step-icon"><Icon size={22} strokeWidth={1.6} /></span>
              <span className="lm-step-label">{label}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
