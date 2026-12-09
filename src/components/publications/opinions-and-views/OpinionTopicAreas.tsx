
import Link from "next/link";
import {
  ArrowUpRight,
  Landmark,
  Users,
  Leaf,
} from "lucide-react";

const topics = [
  {
    number: "01",
    title: "Economic Perspectives",
    subtitle: "Markets, Growth & Opportunity",
    description:
      "Explore perspectives on economic development, investment, employment, innovation, and fiscal policy.",
    icon: Landmark,
    href: "/policy-research/economic",
  },
  {
    number: "02",
    title: "Social Perspectives",
    subtitle: "People, Equity & Wellbeing",
    description:
      "Explore ideas related to education, healthcare, water, sanitation, and inclusive social development.",
    icon: Users,
    href: "/policy-research/social",
  },
  {
    number: "03",
    title: "Environmental Perspectives",
    subtitle: "Climate & Sustainability",
    description:
      "Consider perspectives on climate action, green economic development, and environmental management.",
    icon: Leaf,
    href: "/policy-research/environmental",
  },
];

export default function OpinionTopicAreas() {
  return (
    <section className="section opinions-topics">
      <div className="container">
        <div className="opinions-topics-heading">
          <span className="section-label">
            EXPLORE AREAS OF DISCUSSION
          </span>

          <h2 className="section-heading">
            Perspectives Across{" "}
            <span className="green-text">Policy Domains</span>
          </h2>

          <p className="section-description">
            Explore the policy research areas that provide context
            for future opinion pieces and institutional discussions.
          </p>
        </div>

        <div className="opinions-topic-grid">
          {topics.map((topic) => {
            const Icon = topic.icon;

            return (
              <article className="opinions-topic-card" key={topic.number}>
                <div className="opinions-topic-card-top">
                  <span>{topic.number}</span>
                  <Icon size={27} />
                </div>

                <span className="opinions-topic-subtitle">
                  {topic.subtitle}
                </span>

                <h3>{topic.title}</h3>

                <p>{topic.description}</p>

                <Link href={topic.href}>
                  Explore Research Area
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
