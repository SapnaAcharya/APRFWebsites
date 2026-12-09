
import Link from "next/link";
import {
  ArrowUpRight,
  Landmark,
  Users,
  Leaf,
  type LucideIcon,
} from "lucide-react";

interface PolicyDomain {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  image: string;
  href: string;
  icon: LucideIcon;
}

const policyDomains: PolicyDomain[] = [
  {
    number: "01",
    title: "Economic Policy",
    subtitle: "Economy, Markets & Opportunity",
    description:
      "Explore research areas concerned with economic policy, investment, employment, innovation, and fiscal systems.",
    focusAreas: [
      "Fiscal & Monetary Policy",
      "Industrial, Investment & Trade Policy",
      "Labor, Employment & Migration Policy",
      "Digital Economy & Innovation Policy",
      "Fiscal Federalism",
    ],
    image:
      "/images/publications/policy-recommendations/economic-policy.jpg",
    href: "/policy-research/economic",
    icon: Landmark,
  },
  {
    number: "02",
    title: "Social Policy",
    subtitle: "People, Wellbeing & Inclusion",
    description:
      "Explore research areas focused on social development, public services, and the wellbeing of communities.",
    focusAreas: [
      "Education Policy",
      "Healthcare Policy",
      "Water and Sanitation Policy",
    ],
    image:
      "/images/publications/policy-recommendations/social-policy.jpg",
    href: "/policy-research/social",
    icon: Users,
  },
  {
    number: "03",
    title: "Environmental Policy",
    subtitle: "Climate, Sustainability & Resources",
    description:
      "Explore research areas addressing environmental challenges, sustainable development, and resource management.",
    focusAreas: [
      "Climate Action",
      "Green Economy",
      "Pollution Control and Waste Management",
    ],
    image:
      "/images/publications/policy-recommendations/environmental-policy.jpg",
    href: "/policy-research/environmental",
    icon: Leaf,
  },
];

export default function PolicyRecommendationDomains() {
  return (
    <section
      className="section policy-rec-domains"
      id="recommendation-domains"
    >
      <div className="container">
        <div className="policy-rec-domains-heading">
          <div>
            <span className="section-label">
              EXPLORE POLICY AREAS
            </span>

            <h2 className="section-heading">
              Three Domains.{" "}
              <span className="green-text">
                Connected Development.
              </span>
            </h2>
          </div>

          <p className="section-description">
            Explore APRF&apos;s three policy research domains and
            discover the key areas connected with each field.
          </p>
        </div>

        <div className="policy-rec-domain-grid">
          {policyDomains.map((domain) => {
            const Icon = domain.icon;

            return (
              <article
                className="policy-rec-domain-card"
                key={domain.number}
              >
                <div
                  className="policy-rec-domain-image"
                  style={{
                    backgroundImage: `url("${domain.image}")`,
                  }}
                  role="img"
                  aria-label={`${domain.title} research`}
                >
                  <div className="policy-rec-domain-image-overlay" />

                  <span className="policy-rec-domain-number">
                    {domain.number}
                  </span>

                  <div className="policy-rec-domain-image-title">
                    <div className="policy-rec-domain-icon">
                      <Icon size={22} />
                    </div>

                    <span>{domain.subtitle}</span>
                    <h3>{domain.title}</h3>
                  </div>
                </div>

                <div className="policy-rec-domain-content">
                  <p>{domain.description}</p>

                  <h4>Research Areas</h4>

                  <ul>
                    {domain.focusAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>

                  <Link
                    href={domain.href}
                    className="policy-rec-domain-link"
                  >
                    Explore Research Domain
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <p className="policy-rec-domains-note">
          These links introduce APRF&apos;s research domains. Published
          policy recommendations will be featured separately when
          verified materials become available.
        </p>
      </div>
    </section>
  );
}
