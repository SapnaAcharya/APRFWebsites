import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { areaIcon, type PolicyArea, type PolicyDomainSlug } from "../areaRegistry";
import type { PolicyResearchText } from "@/content/pages/policy-research";

interface DomainTopic {
  title: string;
  description?: string;
  icon: LucideIcon;
  href: string;
}

export interface PolicyDomain {
  id: string;
  slug: PolicyDomainSlug;
  number: string;
  title: string;
  href: string;
  areasHref: string;
  topics: DomainTopic[];
}

/* The three domains (fixed). Their research areas come from Admin →
   Research areas; descriptions are shown for the economic areas only, as
   APRF's official document describes only those. */
const DOMAINS: Omit<PolicyDomain, "topics">[] = [
  { id: "economic-domain", slug: "economic", number: "01", title: "Economic Policy Research", href: "/policy-research/economic", areasHref: "/policy-research/economic#economic-research-areas" },
  { id: "social-domain", slug: "social", number: "02", title: "Social Policy Research", href: "/policy-research/social", areasHref: "/policy-research/social#social-research-areas" },
  { id: "environmental-domain", slug: "environmental", number: "03", title: "Environmental Policy Research", href: "/policy-research/environmental", areasHref: "/policy-research/environmental#environmental-research-areas" },
];

/** The domains with their titles (homepage research cards) and research areas. */
export function domainsWithText(
  databaseDomains: { slug: string; title: string }[],
  areas: Record<PolicyDomainSlug, PolicyArea[]>,
): PolicyDomain[] {
  return DOMAINS.map((domain) => ({
    ...domain,
    title: databaseDomains.find((item) => item.slug === domain.slug)?.title ?? domain.title,
    topics: areas[domain.slug].map((area) => ({
      title: area.title,
      icon: areaIcon(area.icon),
      href: `${domain.href}#${area.anchor}`,
      ...(domain.slug === "economic" && area.description ? { description: area.description } : {}),
    })),
  }));
}

export default function PolicyDomainsList({
  text,
  domains,
}: {
  text: PolicyResearchText["hub"]["list"];
  domains: PolicyDomain[];
}) {
  return (
    <>
      {domains.map((domain) => (
        <section
          className="pr-domain"
          id={domain.id}
          key={domain.id}
          aria-labelledby={`${domain.id}-title`}
        >
          <div className="container pr-domain-layout">
            <aside className="pr-domain-intro">
              <span className="pr-domain-number">{domain.number}</span>

              <span className="section-label">{text.label}</span>

              <h2 id={`${domain.id}-title`}>{domain.title}</h2>

              <p>
                {domain.topics.length} {text.countLabel}
              </p>

              <Link href={domain.href} className="pr-domain-button">
                {text.buttonPrefix} {domain.title}
                <ArrowUpRight size={17} />
              </Link>
            </aside>

            <div className="pr-domain-topics">
              {domain.topics.map((topic, index) => {
                const Icon = topic.icon;

                return (
                  <Link
                    href={topic.href}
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
                      {text.topicLink}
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
