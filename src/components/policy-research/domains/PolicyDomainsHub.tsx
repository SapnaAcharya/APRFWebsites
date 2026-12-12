import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EconomicIcon, SocialIcon, EnvironmentalIcon } from "@/components/home/domainIcons";
import { policyDomains } from "./PolicyDomainsList";

/*
 * Overview of the three Policy Research domains and their research areas,
 * drawn as one hub: the research programme at the top, three domains below,
 * each listing its official area titles. Everything is visible at once.
 * Titles come from PolicyDomainsList (official Policy Research Domains
 * document); nothing here is new content. Counts are the number of listed areas.
 * Styles: .pr-hub-* in src/app/policy-research/domains.css.
 */

const tones = ["economic", "social", "environmental"] as const;
const icons = [EconomicIcon, SocialIcon, EnvironmentalIcon];

export default function PolicyDomainsHub() {
  return (
    <section className="pr-hub" aria-labelledby="pr-hub-title">
      <div className="container">
        <header className="pr-hub-head">
          <span className="section-label">POLICY RESEARCH AT A GLANCE</span>
          <h2 id="pr-hub-title" className="section-heading">
            Three domains, <span className="green-text">one research programme.</span>
          </h2>
        </header>

        <div className="pr-hub-root">Policy Research</div>

        <div className="pr-hub-grid">
          {policyDomains.map((domain, index) => {
            const Icon = icons[index];
            return (
              <article key={domain.id} className={`pr-hub-card tone-${tones[index]}`}>
                <span className="pr-hub-icon">
                  <Icon size={28} />
                </span>
                <h3>{domain.title}</h3>
                <p className="pr-hub-count">{domain.topics.length} research areas</p>

                <ul>
                  {domain.topics.map(({ title, icon: TopicIcon }) => (
                    <li key={title}>
                      <TopicIcon size={16} strokeWidth={1.7} aria-hidden="true" />
                      {title}
                    </li>
                  ))}
                </ul>

                <Link href={domain.href} className="pr-hub-link">
                  Explore domain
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
