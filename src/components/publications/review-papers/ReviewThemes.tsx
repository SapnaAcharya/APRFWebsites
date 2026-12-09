import Link from "next/link";
import {
  ArrowUpRight,
  TrendingUp,
  Users,
  Leaf,
} from "lucide-react";

const themes = [
  {
    number: "01",
    title: "Economic Research",
    description:
      "Explore existing research on economic policy, investment, employment, trade, and digital transformation.",
    topics: [
      "Fiscal and Monetary Policy",
      "Industrial, Investment and Trade Policy",
      "Labor, Employment and Migration",
      "Digital Economy and Innovation",
      "Fiscal Federalism",
    ],
    href: "/policy-research/economic",
    icon: TrendingUp,
    className: "economic",
  },
  {
    number: "02",
    title: "Social Research",
    description:
      "Examine research and evidence concerning social development, public services, and human well-being.",
    topics: [
      "Education Policy",
      "Healthcare Policy",
      "Water and Sanitation Policy",
    ],
    href: "/policy-research/social",
    icon: Users,
    className: "social",
  },
  {
    number: "03",
    title: "Environmental Research",
    description:
      "Connect research on environmental challenges, sustainability, and approaches to responsible development.",
    topics: [
      "Climate Action",
      "Green Economy",
      "Pollution Control and Waste Management",
    ],
    href: "/policy-research/environmental",
    icon: Leaf,
    className: "environmental",
  },
];

export default function ReviewThemes() {
  return (
    <section className="review-themes section">
      <div className="container">
        <div className="review-themes-heading">
          <div>
            <span className="section-label">AREAS OF INTEREST</span>
            <h2 className="section-heading">
              Reviewing Knowledge Across Policy Domains.
            </h2>
          </div>

          <p className="section-description">
            Review papers can help connect existing knowledge across
            economic, social, and environmental policy issues.
          </p>
        </div>

        <div className="review-theme-grid">
          {themes.map((theme) => {
            const Icon = theme.icon;

            return (
              <article
                className={`review-theme-card ${theme.className}`}
                key={theme.number}
              >
                <div className="review-theme-top">
                  <span>{theme.number}</span>
                  <Icon size={27} />
                </div>

                <h3>{theme.title}</h3>
                <p>{theme.description}</p>

                <div className="review-theme-topics">
                  <span>RELATED POLICY AREAS</span>

                  <ul>
                    {theme.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <Link href={theme.href} className="review-theme-link">
                  Explore Research Domain
                  <ArrowUpRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>

        <p className="review-editorial-note">
          These are thematic areas aligned with APRF&apos;s research domains, not
          a list of completed review papers.
        </p>
      </div>
    </section>
  );
}