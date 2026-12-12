import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EconomicIcon, SocialIcon, EnvironmentalIcon } from "@/components/home/domainIcons";

/*
 * The three research domains as linked tiles (official names and icons),
 * with one lead sentence supplied by the page. Shared by the Research
 * Articles and Research Journals introductions.
 * Styles: .ra-tiles / .ra-tile in src/styles/pages/publications/research-articles.css.
 */

const domains = [
  { name: "Economic Policy", href: "/policy-research/economic", tone: "economic", Icon: EconomicIcon },
  { name: "Social Policy", href: "/policy-research/social", tone: "social", Icon: SocialIcon },
  { name: "Environmental Policy", href: "/policy-research/environmental", tone: "environmental", Icon: EnvironmentalIcon },
];

export default function DomainTiles({ lead }: { lead: string }) {
  return (
    <>
      <p className="ra-panel-lead">{lead}</p>
      <ul className="ra-tiles">
        {domains.map(({ name, href, tone, Icon }) => (
          <li key={name}>
            <Link href={href} className={`ra-tile tone-${tone}`}>
              <span className="ra-tile-icon">
                <Icon size={26} />
              </span>
              {name}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
