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
    title: "Economic Development",
    description:
      "Research and discussions related to economic policy, investment, employment, trade, and innovation.",
    topics: [
      "Fiscal and Monetary Policy",
      "Investment and Trade",
      "Employment and Migration",
      "Digital Economy",
      "Fiscal Federalism",
    ],
    href: "/policy-research/economic",
    icon: TrendingUp,
    className: "economic",
  },
  {
    number: "02",
    title: "Social Development",
    description:
      "Research and discussions concerning education, healthcare, public services, and social well-being.",
    topics: [
      "Education Policy",
      "Healthcare Policy",
      "Water and Sanitation",
    ],
    href: "/policy-research/social",
    icon: Users,
    className: "social",
  },
  {
    number: "03",
    title: "Environmental Sustainability",
    description:
      "Research and discussions on environmental protection, climate challenges, and sustainable development.",
    topics: [
      "Climate Action",
      "Green Economy",
      "Pollution Control",
      "Waste Management",
    ],
    href: "/policy-research/environmental",
    icon: Leaf,
    className: "environmental",
  },
];

export default function StudyReportsThemes() {
  return (
    <section className="study-themes section">
      <div className="container">
        <div className="study-themes-heading">
          <div>
            <span className="section-label">RESEARCH THEMES</span>

            <h2 className="section-heading">
              Exploring the Issues That Shape Development.
            </h2>
          </div>

          <p className="section-description">
            Study reports and blogs can address interconnected challenges
            across economic, social, and environmental development.
          </p>
        </div>

        <div className="study-themes-grid">
          {themes.map((theme) => {
            const Icon = theme.icon;

            return (
              <article
                className={`study-theme-card ${theme.className}`}
                key={theme.number}
              >
                <div className="study-theme-top">
                  <span>{theme.number}</span>
                  <Icon size={27} />
                </div>

                <h3>{theme.title}</h3>
                <p>{theme.description}</p>

                <div className="study-theme-topics">
                  <span>RELATED POLICY AREAS</span>

                  <ul>
                    {theme.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={theme.href}
                  className="study-theme-link"
                >
                  Explore Research Domain
                  <ArrowUpRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>

        <p className="study-reports-editorial-note">
          These themes reflect APRF&apos;s research domains. They are not a list
          of completed studies or published blogs.
        </p>
      </div>
    </section>
  );
}