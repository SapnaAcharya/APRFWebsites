
"use client";

import { useState } from "react";
import {
  Landmark,
  Factory,
  Users,
  Lightbulb,
  Network,
  ArrowUpRight,
  ArrowDown,
  type LucideIcon,
} from "lucide-react";

interface LandscapeArea {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  connection: string;
  icon: LucideIcon;
}

const landscapeAreas: LandscapeArea[] = [
  {
    number: "01",
    title: "Fiscal & Monetary Policy",
    shortTitle: "Public Finance",
    description:
      "Fiscal and monetary decisions influence the wider economic environment, including public resources, financial conditions and economic stability.",
    connection:
      "Connects public resource management and financial policy with the broader economic environment.",
    icon: Landmark,
  },
  {
    number: "02",
    title: "Industrial, Investment & Trade Policy",
    shortTitle: "Industry & Trade",
    description:
      "Industrial, investment and trade policies shape the environment in which businesses operate, production takes place and markets connect.",
    connection:
      "Connects production, investment and trade with economic activity and market development.",
    icon: Factory,
  },
  {
    number: "03",
    title: "Labor, Employment & Migration Policy",
    shortTitle: "People & Employment",
    description:
      "Labour, employment and migration policies relate to workforce participation, access to opportunities and the movement of people.",
    connection:
      "Connects people, workforce participation and employment with economic opportunities.",
    icon: Users,
  },
  {
    number: "04",
    title: "Digital Economy & Innovation Policy",
    shortTitle: "Digital Innovation",
    description:
      "Digital economy and innovation policies address the role of technology, digital activity and innovation in economic change.",
    connection:
      "Connects technological change and innovation with evolving economic activities.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Fiscal Federalism",
    shortTitle: "Federal Finance",
    description:
      "Fiscal federalism concerns how public financial responsibilities and resources are organised across different levels of government.",
    connection:
      "Connects intergovernmental responsibilities and public resources within the federal system.",
    icon: Network,
  },
];

export default function EconomicLandscape() {
  const [selectedArea, setSelectedArea] = useState("01");

  const activeArea =
    landscapeAreas.find((area) => area.number === selectedArea) ??
    landscapeAreas[0];

  const ActiveIcon = activeArea.icon;

  return (
    <section className="economic-landscape section" id="economic-landscape">
      <div className="container">
        <div className="economic-landscape-heading">
          <span className="section-label">
            THE ECONOMIC LANDSCAPE
          </span>

          <h2 className="section-heading">
            An Interconnected View of
            <span className="green-text"> Economic Development</span>
          </h2>

          <p className="section-description">
            Economic development is influenced by several connected
            policy areas. Explore how APRF&apos;s five economic policy
            research areas relate to the wider economic landscape.
          </p>
        </div>

        <div className="economic-landscape-visual">
          <div className="economic-landscape-hub">
            <div className="economic-landscape-hub-icon">
              <Landmark size={27} strokeWidth={1.6} />
            </div>

            <div>
              <span>THE CENTRAL THEME</span>
              <h3>Economic Development</h3>
              <p>Connected policy perspectives</p>
            </div>
          </div>

          <div className="economic-landscape-connector">
            <span />
            <ArrowDown size={19} />
            <span />
          </div>

          <div className="economic-landscape-network-label">
            FIVE CONNECTED POLICY AREAS
          </div>

          <div className="economic-landscape-grid">
            {landscapeAreas.map((area) => {
              const Icon = area.icon;
              const isSelected = selectedArea === area.number;

              return (
                <button
                  type="button"
                  key={area.number}
                  className={`economic-landscape-node ${
                    isSelected ? "active" : ""
                  }`}
                  onClick={() => setSelectedArea(area.number)}
                  aria-pressed={isSelected}
                >
                  <span className="economic-landscape-node-number">
                    {area.number}
                  </span>

                  <span className="economic-landscape-node-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>

                  <span className="economic-landscape-node-title">
                    {area.shortTitle}
                  </span>

                  <span className="economic-landscape-node-link">
                    Explore area
                    <ArrowUpRight size={15} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="economic-landscape-detail" aria-live="polite">
            <div className="economic-landscape-detail-icon">
              <ActiveIcon size={27} strokeWidth={1.6} />
            </div>

            <div className="economic-landscape-detail-content">
              <span>
                SELECTED POLICY AREA · {activeArea.number}
              </span>

              <h3>{activeArea.title}</h3>

              <p>{activeArea.description}</p>

              <div className="economic-landscape-connection">
                <strong>Its connection to the wider economy</strong>
                <p>{activeArea.connection}</p>
              </div>
            </div>
          </div>
        </div>

        <p className="economic-landscape-note">
          This graphic is a conceptual representation of the five
          economic policy research areas, not a statistical model or
          a claim of measured relationships.
        </p>
      </div>
    </section>
  );
}
