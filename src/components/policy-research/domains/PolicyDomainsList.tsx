import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CloudSun,
  Droplets,
  HeartPulse,
  Landmark,
  Leaf,
  Lightbulb,
  Network,
  Recycle,
  Users,
  type LucideIcon,
} from "lucide-react";

interface DomainTopic {
  title: string;
  description?: string;
  icon: LucideIcon;
}

interface PolicyDomain {
  id: string;
  number: string;
  title: string;
  href: string;
  areasHref: string;
  topics: DomainTopic[];
}

// Titles and descriptions below are taken from the official
// "Policy Research Domains" document. Social and Environmental topics
// are title-only in that document, so no description is shown for them.
export const policyDomains: PolicyDomain[] = [
  {
    id: "economic-domain",
    number: "01",
    title: "Economic Policy Research",
    href: "/policy-research/economic",
    areasHref: "/policy-research/economic#economic-research-areas",
    topics: [
      {
        title: "Fiscal & Monetary Policy",
        description:
          "Tracking macroeconomic stability by analyzing federal budget allocations, public debt sustainability, revenue mobilization, tax reforms, and central bank directives to stabilize inflation and stimulate inclusive economic growth in Nepal.",
        icon: Landmark,
      },
      {
        title: "Industrial, Investment & Trade Policy",
        description:
          "Formulating strategies to boost domestic manufacturing, developing Special Economic Zones (SEZs), addressing Nepal's massive trade deficit, enhancing the ease of doing business, attracting Foreign Direct Investment (FDI) and maximizing preferential trade agreements.",
        icon: BriefcaseBusiness,
      },
      {
        title: "Labor, Employment & Migration Policy",
        description:
          "Addressing the domestic employment landscape, creating domestic jobs to counter youth out-migration, minimum wage structures, regulating foreign employment frameworks, including making strategies for effective remittance utilization.",
        icon: Users,
      },
      {
        title: "Digital Economy & Innovation Policy",
        description:
          "Broadening digital financial inclusion and bringing the unbanked populations into the formal economy, expanding IT services as a major export driver, regulating e-commerce and artificial intelligence (AI), supporting the Digital Nepal Framework and accelerating Nepal's transition toward a knowledge-based economy.",
        icon: Lightbulb,
      },
      {
        title: "Fiscal Federalism",
        description:
          "Assessing intergovernmental fiscal transfers, revenue-sharing models, provincial and local resource mobilization, and the institutional capacities of sub-national governments under Nepal's federal structure.",
        icon: Network,
      },
    ],
  },
  {
    id: "social-domain",
    number: "02",
    title: "Social Policy Research",
    href: "/policy-research/social",
    areasHref: "/policy-research/social#social-research-areas",
    topics: [
      { title: "Education Policy", icon: BookOpen },
      { title: "Healthcare Policy", icon: HeartPulse },
      { title: "Water and Sanitation Policy", icon: Droplets },
    ],
  },
  {
    id: "environmental-domain",
    number: "03",
    title: "Environmental Policy Research",
    href: "/policy-research/environmental",
    areasHref: "/policy-research/environmental#environmental-research-areas",
    topics: [
      { title: "Climate Action", icon: CloudSun },
      { title: "Green Economy", icon: Leaf },
      { title: "Pollution Control and Waste Management", icon: Recycle },
    ],
  },
];

export default function PolicyDomainsList() {
  return (
    <>
      {policyDomains.map((domain) => (
        <section
          className="pr-domain"
          id={domain.id}
          key={domain.id}
          aria-labelledby={`${domain.id}-title`}
        >
          <div className="container pr-domain-layout">
            <aside className="pr-domain-intro">
              <span className="pr-domain-number">{domain.number}</span>

              <span className="section-label">POLICY RESEARCH DOMAIN</span>

              <h2 id={`${domain.id}-title`}>{domain.title}</h2>

              <p>
                {domain.topics.length} research areas
              </p>

              <Link href={domain.href} className="pr-domain-button">
                Explore {domain.title}
                <ArrowUpRight size={17} />
              </Link>
            </aside>

            <div className="pr-domain-topics">
              {domain.topics.map((topic, index) => {
                const Icon = topic.icon;

                return (
                  <Link
                    href={domain.areasHref}
                    className="pr-topic-card"
                    key={topic.title}
                  >
                    <div className="pr-topic-top">
                      <span>{String(index + 1).padStart(2, "0")}</span>

                      <div className="pr-topic-icon">
                        <Icon size={22} strokeWidth={1.6} />
                      </div>
                    </div>

                    <h3>{topic.title}</h3>

                    {topic.description && <p>{topic.description}</p>}

                    <span className="pr-topic-link">
                      View research area
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
