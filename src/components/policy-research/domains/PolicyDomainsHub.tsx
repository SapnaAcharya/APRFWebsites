import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EconomicIcon, SocialIcon, EnvironmentalIcon } from "@/components/home/domainIcons";
import { renderAccent } from "@/lib/content/accent";
import type { PolicyDomain } from "./PolicyDomainsList";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import Image from "next/image";
import type { ResearchVisualSettings } from "@/lib/content/research-visual-settings";

/*
 * Overview of the three Policy Research domains and their research areas,
 * drawn as one hub: the research programme at the top, three domains below,
 * each listing its official area titles. Everything is visible at once.
 * Titles come from PolicyDomainsList (official Policy Research Domains
 * document); nothing here is new content. Counts are the number of listed areas.
 * Styles: .pr-hub-* in src/app/policy-research/domains.css.
 */

const iconBySlug = { economic: EconomicIcon, social: SocialIcon, environmental: EnvironmentalIcon };

export default function PolicyDomainsHub({
  text,
  domains,
  visuals,
}: {
  text: PolicyResearchText["hub"]["glance"];
  domains: PolicyDomain[];
  visuals: ResearchVisualSettings["hub"];
}) {
  return (
    <section className="pr-hub" data-pr-motion={visuals.motion} data-pr-palette={visuals.palette} data-pr-connection={visuals.showConnection} aria-labelledby="pr-hub-title">
      <div className="container">
        <header className="pr-hub-head">
          <span className="section-label">{text.label}</span>
          <h2 id="pr-hub-title" className="section-heading">
            {renderAccent(text.heading, (s, k) => <span key={k} className="green-text">{s}</span>)}
          </h2>
        </header>

        {visuals.showRoot && <div className="pr-hub-root">{text.root}</div>}

        <div className="pr-hub-grid">
          {domains.map((domain, index) => {
            const Icon = iconBySlug[domain.slug as keyof typeof iconBySlug] ?? EconomicIcon;
            const image = visuals.images[domain.slug as keyof typeof visuals.images]?.image;
            return (
              <article key={domain.id} className={`pr-hub-card tone-${domain.slug}`}>
                <span className="pr-hub-icon">
                  {image ? <Image src={image} alt="" width={56} height={56} /> : <Icon size={28} />}
                </span>
                <h3>{domain.title}</h3>
                <p className="pr-hub-count">{domain.topics.length} {text.countLabel}</p>

                <ul>
                  {domain.topics.map(({ title, icon: TopicIcon }) => (
                    <li key={title}>
                      <TopicIcon size={16} strokeWidth={1.7} aria-hidden="true" />
                      {title}
                    </li>
                  ))}
                </ul>

                <Link href={domain.href} className="pr-hub-link">
                  {text.linkText}
                  <ArrowUpRight size={16} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
