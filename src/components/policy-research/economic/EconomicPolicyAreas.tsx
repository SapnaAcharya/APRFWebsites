
"use client";

import { useState } from "react";
import {
  Landmark,
  Factory,
  Users,
  Lightbulb,
  Network,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

interface EconomicPolicyArea {
  number: string;
  title: string;
  description: string;
  themes: string[];
  icon: LucideIcon;
}

const economicPolicyAreas: EconomicPolicyArea[] = [
  {
    number: "01",
    title: "Fiscal & Monetary Policy",
    description:
      "Tracking macroeconomic stability by analyzing federal budget allocations, public debt sustainability, revenue mobilization, tax reforms, and central bank directives to stabilize inflation and stimulate inclusive economic growth in Nepal.",
    themes: [
      "Federal budget allocations",
      "Public debt sustainability",
      "Revenue mobilization",
      "Tax reforms",
      "Central bank directives",
      "Inflation stabilization",
    ],
    icon: Landmark,
  },
  {
    number: "02",
    title: "Industrial, Investment & Trade Policy",
    description:
      "Formulating strategies to boost domestic manufacturing, developing Special Economic Zones (SEZs), addressing Nepal's massive trade deficit, enhancing the ease of doing business, attracting Foreign Direct Investment (FDI) and maximizing preferential trade agreements.",
    themes: [
      "Domestic manufacturing",
      "Special Economic Zones (SEZs)",
      "Trade deficit",
      "Ease of doing business",
      "Foreign Direct Investment (FDI)",
      "Preferential trade agreements",
    ],
    icon: Factory,
  },
  {
    number: "03",
    title: "Labor, Employment & Migration Policy",
    description:
      "Addressing the domestic employment landscape, creating domestic jobs to counter youth out-migration, minimum wage structures, regulating foreign employment frameworks, including making strategies for effective remittance utilization.",
    themes: [
      "Domestic employment landscape",
      "Youth out-migration",
      "Minimum wage structures",
      "Foreign employment frameworks",
      "Remittance utilization",
    ],
    icon: Users,
  },
  {
    number: "04",
    title: "Digital Economy & Innovation Policy",
    description:
      "Broadening digital financial inclusion and bringing the unbanked populations into the formal economy, expanding IT services as a major export driver, regulating e-commerce and artificial intelligence (AI), supporting the Digital Nepal Framework and accelerating Nepal's transition toward a knowledge-based economy.",
    themes: [
      "Digital financial inclusion",
      "IT services as an export driver",
      "E-commerce and AI regulation",
      "Digital Nepal Framework",
      "Knowledge-based economy",
    ],
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Fiscal Federalism",
    description:
      "Assessing intergovernmental fiscal transfers, revenue-sharing models, provincial and local resource mobilization, and the institutional capacities of sub-national governments under Nepal's federal structure.",
    themes: [
      "Intergovernmental fiscal transfers",
      "Revenue-sharing models",
      "Provincial and local resource mobilization",
      "Sub-national institutional capacity",
    ],
    icon: Network,
  },
];

export default function EconomicPolicyAreas() {
  const [expandedArea, setExpandedArea] = useState<string | null>(null);

  const toggleArea = (number: string) => {
    setExpandedArea((current) =>
      current === number ? null : number
    );
  };

  return (
    <section
      className="economic-areas section"
      id="economic-research-areas"
    >
      <div className="container">
        <div className="economic-areas-heading">
          <span className="section-label">
            OUR ECONOMIC RESEARCH DOMAINS
          </span>

          <h2 className="section-heading">
            Five Focus Areas.
            <span className="green-text">
              {" "}One Connected Economy.
            </span>
          </h2>

          <p className="section-description">
            Economic policy involves interconnected decisions across
            public finance, industries, employment, technology and
            government institutions. APRF&apos;s economic policy research
            domain is organised around five focus areas.
          </p>
        </div>

        <div className="economic-areas-grid">
          {economicPolicyAreas.map((area) => {
            const Icon = area.icon;
            const isExpanded = expandedArea === area.number;

            return (
              <article
                className={`economic-area-card ${
                  isExpanded ? "is-expanded" : ""
                }`}
                key={area.number}
              >
                <div className="economic-area-card-top">
                  <span className="economic-area-number">
                    {area.number}
                  </span>

                  <div className="economic-area-icon">
                    <Icon size={25} strokeWidth={1.6} />
                  </div>
                </div>

                <div className="economic-area-card-content">
                  <h3>{area.title}</h3>

                  <p>{area.description}</p>
                </div>

                <div
                  id={`economic-area-details-${area.number}`}
                  className={`economic-area-details ${
                    isExpanded ? "is-open" : ""
                  }`}
                  aria-hidden={!isExpanded}
                  inert={!isExpanded}
                >
                  <div className="economic-area-details-inner">
                    <div className="economic-area-themes">
                      <span>KEY THEMES</span>

                      <ul>
                        {area.themes.map((theme) => (
                          <li key={theme}>{theme}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="economic-area-toggle"
                  onClick={() => toggleArea(area.number)}
                  aria-expanded={isExpanded}
                  aria-controls={`economic-area-details-${area.number}`}
                >
                  {isExpanded ? "Hide key themes" : "Key themes"}

                  <ArrowUpRight
                    size={17}
                    className={isExpanded ? "rotated" : ""}
                  />
                </button>
              </article>
            );
          })}
        </div>

        <div className="economic-areas-footer">
          <span className="economic-areas-footer-line" />
          <p>
            Exploring the connections between policy, institutions
            and economic development.
          </p>
          <span className="economic-areas-footer-line" />
        </div>
      </div>
    </section>
  );
}
