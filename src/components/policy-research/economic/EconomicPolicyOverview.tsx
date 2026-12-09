
"use client";

import { motion } from "framer-motion";
import {
  Landmark,
  BriefcaseBusiness,
  Users,
  Lightbulb,
  Network,
} from "lucide-react";

const economicThemes = [
  {
    number: "01",
    title: "Fiscal & Monetary Policy",
    description:
      "Tracking macroeconomic stability by analyzing federal budget allocations, public debt sustainability, revenue mobilization, tax reforms, and central bank directives to stabilize inflation and stimulate inclusive economic growth in Nepal.",
    icon: Landmark,
  },
  {
    number: "02",
    title: "Industrial, Investment & Trade Policy",
    description:
      "Formulating strategies to boost domestic manufacturing, developing Special Economic Zones (SEZs), addressing Nepal's massive trade deficit, enhancing the ease of doing business, attracting Foreign Direct Investment (FDI) and maximizing preferential trade agreements.",
    icon: BriefcaseBusiness,
  },
  {
    number: "03",
    title: "Labor, Employment & Migration Policy",
    description:
      "Addressing the domestic employment landscape, creating domestic jobs to counter youth out-migration, minimum wage structures, regulating foreign employment frameworks, including making strategies for effective remittance utilization.",
    icon: Users,
  },
  {
    number: "04",
    title: "Digital Economy & Innovation Policy",
    description:
      "Broadening digital financial inclusion and bringing the unbanked populations into the formal economy, expanding IT services as a major export driver, regulating e-commerce and artificial intelligence (AI), supporting the Digital Nepal Framework and accelerating Nepal's transition toward a knowledge-based economy.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Fiscal Federalism",
    description:
      "Assessing intergovernmental fiscal transfers, revenue-sharing models, provincial and local resource mobilization, and the institutional capacities of sub-national governments under Nepal's federal structure.",
    icon: Network,
  },
];

export default function EconomicPolicyOverview() {
  return (
    <section
      className="economic-overview section"
      id="economic-overview"
    >
      <div className="container">
        <motion.div
          className="economic-overview-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">
            OUR RESEARCH PERSPECTIVE
          </span>

          <h2 className="section-heading">
            Understanding the Forces Behind
            <span className="green-text"> Economic Development</span>
          </h2>

          <p className="section-description">
            Economic policies influence how resources are managed,
            industries grow, employment opportunities develop and
            innovation contributes to national progress. Understanding
            these connections is important for informed economic
            decision-making and sustainable development.
          </p>
        </motion.div>

        <div className="economic-overview-content">
          <motion.div
            className="economic-overview-main"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="economic-overview-eyebrow">
              THE BIGGER PICTURE
            </span>

            <h3>
              Connecting economic policy with Nepal&apos;s development
              priorities.
            </h3>

            <p>
              Economic development is shaped by interconnected policy
              decisions. Public finance, industrial development, trade,
              labour markets, technological change and relationships
              between levels of government all contribute to the wider
              economic environment.
            </p>

            <p>
              APRF&apos;s economic policy research domain is organised around
              these areas to provide a structured perspective on the
              policies and institutions influencing economic development.
            </p>

            <a
              href="#economic-research-areas"
              className="economic-overview-link"
            >
              Explore our research areas
              <span aria-hidden="true">&rarr;</span>
            </a>
          </motion.div>

          <div className="economic-overview-themes">
            {economicThemes.map((theme, index) => {
              const Icon = theme.icon;

              return (
                <motion.article
                  className="economic-overview-theme"
                  key={theme.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <div className="economic-overview-theme-top">
                    <span>{theme.number}</span>
                    <Icon size={23} strokeWidth={1.6} />
                  </div>

                  <h4>{theme.title}</h4>
                  <p>{theme.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
