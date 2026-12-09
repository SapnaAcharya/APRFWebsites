
import Link from "next/link";
import {
  ArrowUpRight,
  Landmark,
  Users,
  Leaf,
} from "lucide-react";

const thematicAreas = [
  {
    number: "01",
    title: "Economic Transformation",
    category: "ECONOMIC PERSPECTIVES",
    description:
      "Explore perspectives on economic transformation, fiscal systems, investment, trade, employment, and digital innovation.",
    topics: [
      "Economic Policy",
      "Investment and Trade",
      "Employment and Migration",
      "Digital Economy",
    ],
    icon: Landmark,
    href: "/policy-research/economic",
  },
  {
    number: "02",
    title: "Social Development",
    category: "SOCIAL PERSPECTIVES",
    description:
      "Examine social development issues, public services, human wellbeing, and inclusive development.",
    topics: [
      "Education",
      "Healthcare",
      "Water and Sanitation",
    ],
    icon: Users,
    href: "/policy-research/social",
  },
  {
    number: "03",
    title: "Environmental Sustainability",
    category: "ENVIRONMENTAL PERSPECTIVES",
    description:
      "Consider environmental challenges, sustainable development, climate action, and resource management.",
    topics: [
      "Climate Action",
      "Green Economy",
      "Pollution and Waste Management",
    ],
    icon: Leaf,
    href: "/policy-research/environmental",
  },
];

export default function PerspectiveThematicAreas() {
  return (
    <section className="section perspective-themes">
      <div className="container">
        <div className="perspective-themes-heading">
          <span className="section-label">
            THEMATIC PERSPECTIVES
          </span>

          <h2 className="section-heading">
            Three Domains.{" "}
            <span className="green-text">
              Multiple Dimensions.
            </span>
          </h2>

          <p className="section-description">
            Perspective papers can explore policy questions
            across interconnected areas of economic, social,
            and environmental development.
          </p>
        </div>

        <div className="perspective-theme-grid">
          {thematicAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article
                className="perspective-theme-card"
                key={area.number}
              >
                <div className="perspective-theme-top">
                  <span>{area.number}</span>
                  <Icon size={28} />
                </div>

                <span className="perspective-theme-category">
                  {area.category}
                </span>

                <h3>{area.title}</h3>

                <p>{area.description}</p>

                <div className="perspective-theme-topics">
                  {area.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>

                <Link href={area.href}>
                  Explore Research Domain
                  <ArrowUpRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
