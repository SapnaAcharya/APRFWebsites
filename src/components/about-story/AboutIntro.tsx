import { ChevronDown } from "lucide-react";
import {
  EvidenceIcon,
  InnovationIcon,
  SustainabilityIcon,
  PolicyResearchIcon,
  ConsultingIcon,
  DiscourseIcon,
  DecisionMakerIcon,
  CommunityIcon,
  InstitutionIcon,
} from "./icons";
import PlayInView from "./PlayInView";
import BridgeScene from "./BridgeScene";
import ChallengesVenn from "./ChallengesVenn";

/*
 * "Who we are" as one diagram, read left to right like the bridge:
 *
 *   left bank          the APRF bridge          right bank
 *   01 What drives us  02 How we work           03 Who we empower
 *   (research)         (people carry the work)  (policy)
 *
 * The flow bar under the scene is split in the same proportions as the
 * scene (bank 238 / bridge 524 / bank 238 of 1000), so each column sits
 * under the part of the picture it describes. On phones the bar turns
 * into a vertical step list.
 *
 * Every short label comes from APRF's official introduction; the full
 * official text is one click away (Read more). The wording is official;
 * do not edit.
 * Styles: .ai-* in src/app/about/about-story.css.
 */

const BADGES = ["Independent", "Research-driven", "Interdisciplinary"];

const ZONES = [
  {
    label: "What drives us",
    items: [
      { Icon: EvidenceIcon, text: "Evidence" },
      { Icon: InnovationIcon, text: "Innovation" },
      { Icon: SustainabilityIcon, text: "Sustainability" },
    ],
  },
  {
    label: "How we work",
    items: [
      { Icon: PolicyResearchIcon, text: "Applied research" },
      { Icon: ConsultingIcon, text: "Expert consulting" },
      { Icon: DiscourseIcon, text: "Policy dialogues" },
    ],
  },
  {
    label: "Who we empower",
    items: [
      { Icon: DecisionMakerIcon, text: "Decision-makers" },
      { Icon: CommunityIcon, text: "Community leaders" },
      { Icon: InstitutionIcon, text: "Institutions" },
    ],
  },
];

export default function AboutIntro() {
  return (
    <section className="ui-section is-neutral ai" id="introduction" aria-labelledby="ai-title">
      <div className="ui-container">
        <div className="ui-heading is-center">
          <span className="ui-label">Who we are</span>
          <h2 id="ai-title">
            The bridge between <em>research and policy.</em>
          </h2>
          <ul className="ai-badges" aria-label="What kind of organisation APRF is">
            {BADGES.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>

        <PlayInView className="ai-diagram">
          {/* the bridge scene, with each bank named */}
          <div className="ai-scene">
            <BridgeScene />
            <span className="ai-keystone" aria-hidden="true">APRF</span>
            <span className="ai-bankcap is-left" aria-hidden="true">Rigorous empirical analysis</span>
            <span className="ai-bankcap is-right" aria-hidden="true">Real-world application</span>
          </div>
          <p className="ai-sr">
            APRF bridges rigorous empirical analysis and real-world application.
          </p>

          {/* the flow under it: one column per part of the picture */}
          <ol className="ai-zones">
            {ZONES.map((z, k) => (
              <li key={z.label} className="ai-zone" style={{ "--k": k } as React.CSSProperties}>
                <span className="ai-zone-num" aria-hidden="true">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="ai-zone-label">{z.label}</h3>
                <ul>
                  {z.items.map(({ Icon, text }) => (
                    <li key={text}>
                      <span className="ai-zone-icon"><Icon size={18} /></span>
                      {text}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

        </PlayInView>

        {/* the challenges we tackle, and where */}
        <ChallengesVenn />

        <details className="ui-more ai-more">
          <summary>
            Read our full introduction <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <p>
            The Apex Policy Research Foundation (APRF) is an independent, research-driven think
            tank committed to resolving the most pressing economic, social, and environmental
            challenges facing the world. By bridging the critical gap between rigorous empirical
            analysis and real-world application, we empower decision-makers, community leaders,
            and institutions in Nepal and beyond with the evidence-based research and actionable
            insights to shape innovative policies.
          </p>
          <p>
            Our work is driven by a core commitment to evidence, innovation, and sustainability.
            APRF adopts an interdisciplinary approach that combines applied research, high-level
            expert consulting, and collaborative policy dialogues to formulate impactful policies.
          </p>
        </details>
      </div>
    </section>
  );
}
