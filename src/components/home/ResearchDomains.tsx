
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  TrendingUp,
  Users,
  Leaf,
} from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";

interface ResearchDomain {
  number: string;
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
    image: "/images/research/economic-policy.jpeg",
    href: "/policy-research/economic",
    Icon: TrendingUp,
  },
  {
    number: "02",
    title: "Social Policy Research",
    shortTitle: "Social Policy",
    description:
      "Examining social challenges and policy priorities that contribute to inclusive and equitable development.",
    topics: [
      "Education Policy",
      "Healthcare Policy",
      "Water and Sanitation Policy",
    ],
    image: "/images/research/social-policy.jpeg",
    href: "/policy-research/social",
    Icon: Users,
  },
  {
    number: "03",
    title: "Environmental Policy Research",
    shortTitle: "Environmental Policy",
    description:
      "Exploring environmental challenges and sustainable approaches for Nepal's long-term development.",
    topics: [
      "Climate Action",
      "Green Economy",
      "Pollution Control and Waste Management",
    ],
    image: "/images/research/environmental-policy.jpeg",
    href: "/policy-research/environmental",
    Icon: Leaf,
  },
];

export default function ResearchDomains() {
  return (
    <section className="research-domains" id="research-domains">
      <div className="research-domains-container">

        {/* Section Introduction */}
        <motion.div
          className="research-domains-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="research-domains-label">
            <span />
            OUR RESEARCH DOMAINS
          </div>

          <div className="research-domains-heading-content">
            <div>
              <h2>
                Three Areas.
                <br />
                <span>One Shared Purpose.</span>
              </h2>
            </div>

            <p>
              Explore the interconnected research domains through
              which APRF examines policy challenges, generates
              insights, and contributes to development discussions.
            </p>
          </div>
        </motion.div>

        {/* Domain Cards */}
        <div className="research-domains-grid">
          {researchDomains.map((domain, index) => {
            const Icon = domain.Icon;

            return (
              <motion.article
                key={domain.number}
                className="research-domain-card"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.15,
                }}
              >
                {/* Background Image */}
                <div
                  className="research-domain-image"
                  style={{
                    backgroundImage: `url("${domain.image}")`,
                  }}
                />

                <div className="research-domain-overlay" />

                {/* Card Content */}
                <div className="research-domain-content">

                  <div className="research-domain-top">
                    <span className="research-domain-number">
                      {domain.number}
                    </span>

                    <div className="research-domain-icon">
                      <Icon size={23} strokeWidth={1.6} />
                    </div>
                  </div>

                  <div className="research-domain-main">
                    <span className="research-domain-category">
                      {domain.shortTitle}
                    </span>

                    <h3>{domain.title}</h3>

                    <p>{domain.description}</p>

                    <div className="research-domain-topics">
                      {domain.topics.map((topic) => (
                        <span key={topic}>{topic}</span>
                      ))}
                    </div>
                  </div>

                  <div className="research-domain-bottom">
                    <Link
                      href={domain.href}
                      className="research-domain-link"
                    >
                      Explore Research
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>

                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Closing Statement */}
        <motion.div
          className="research-domains-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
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
