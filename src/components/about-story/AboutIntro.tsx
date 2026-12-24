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
import SectionPhoto from "./SectionPhoto";
import { splitParagraphs, withEm } from "@/lib/content/accent";
import { contentList, textGetter, type ContentMap } from "@/lib/content/text";
import type { AboutText } from "@/content/pages/about";
import { PROVINCE_SHAPES, NEPAL_VIEWBOX } from "@/components/home/nepalShapes";
import type { AboutIntroVisualSettings, AboutIntroIcon } from "@/lib/content/about-intro-visuals";
import Image from "next/image";
import type { AboutChallengeSettings } from "@/lib/content/about-challenges";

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
 * official text is one click away (Read more). The heading, badges and
 * full introduction are edited in Admin → About content; the diagram
 * labels below stay in code.
 * Styles: .ai-* in src/app/about/about-story.css.
 */

/* one icon per item, in the order of the zones' words (Admin → Page wording → About) */
const ZONE_ICONS: Record<AboutIntroIcon, typeof EvidenceIcon> = { evidence: EvidenceIcon, innovation: InnovationIcon, sustainability: SustainabilityIcon, research: PolicyResearchIcon, consulting: ConsultingIcon, dialogue: DiscourseIcon, decisionMaker: DecisionMakerIcon, community: CommunityIcon, institution: InstitutionIcon };

export default function AboutIntro({
  text,
  labels,
  challengesImage,
  visuals,
  challengeVisuals,
}: {
  text: ContentMap;
  labels: AboutText["intro"];
  /** optional photo over the challenges map (Admin → About Us → Section photos) */
  challengesImage?: string;
  visuals: AboutIntroVisualSettings;
  challengeVisuals: AboutChallengeSettings;
}) {
  const t = textGetter(text);
  const zones = visuals.configured ? visuals.zones : labels.zones.map((zone, i) => ({ ...visuals.zones[i % visuals.zones.length], label: zone.label, items: zone.items.map((item, j) => ({ ...visuals.zones[i % visuals.zones.length].items[j % visuals.zones[i % visuals.zones.length].items.length], text: item })) }));
  return (
    <section className="ui-section is-neutral ai" id="introduction" aria-labelledby="ai-title">
      <div className="ui-container">
        <div className="ui-heading is-center">
          <span className="ui-label">{t("about.intro.label")}</span>
          <h2 id="ai-title">{withEm(t("about.intro.heading"))}</h2>
          {labels.description.trim() && <p className="ai-description">{labels.description}</p>}
          <ul className="ai-badges" aria-label="What kind of organisation APRF is">
            {contentList(text, "about.intro.badges").map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>

        <PlayInView className="ai-diagram" dataAttributes={{ "data-ai-motion": visuals.motion, "data-ai-palette": visuals.palette }}>
          {/* the bridge scene, with each bank named */}
          {visuals.showBridge && <div className="ai-scene">
            <BridgeScene />
            <span className="ai-keystone" aria-hidden="true">APRF</span>
            <span className="ai-bankcap is-left" aria-hidden="true">{labels.leftBank}</span>
            <span className="ai-bankcap is-right" aria-hidden="true">{labels.rightBank}</span>
          </div>}
          {visuals.showBridge && <p className="ai-sr">{labels.bridgeSentence}</p>}
          {visuals.showNepalMap && <figure className="ai-nepal-map">
            <svg viewBox={`0 0 ${NEPAL_VIEWBOX.width} ${NEPAL_VIEWBOX.height}`} role="img" aria-label="Map of Nepal divided into provinces">
              {Object.entries(PROVINCE_SHAPES).map(([id, shape], i) => <path key={id} d={shape.d} className={`ai-map-province is-${i % 4}`} />)}
            </svg><figcaption>{visuals.mapCaption}</figcaption>
          </figure>}

          {/* the flow under it: one column per part of the picture */}
          <ol className="ai-zones" style={zones.length === 3 ? undefined : { gridTemplateColumns: `repeat(${zones.length}, minmax(0, 1fr))` }}>
            {zones.map((z, k) => (
              <li key={z.id} className="ai-zone" data-zone-scene={(k % 3) + 1} style={{ "--k": k } as React.CSSProperties}>
                <span className="ai-zone-num" aria-hidden="true">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="ai-zone-label">{z.label}</h3>
                <ul>
                  {z.items.map((item, i) => {
                    const Icon = ZONE_ICONS[item.icon];
                    return (
                      <li key={`${z.id}-${i}`}>
                        {item.image ? <Image className="ai-zone-image" src={item.image} alt="" width={36} height={36} /> : <span className="ai-zone-icon"><Icon size={18} /></span>}
                        {item.text}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>

        </PlayInView>

        {/* the challenges we tackle, and where */}
        <SectionPhoto src={challengesImage}>
          <ChallengesVenn
            label={t("about.intro.challengesLabel")}
            heading={t("about.intro.challengesHeading")}
            quote={t("about.intro.challengesQuote")}
            visuals={challengeVisuals}
          />
        </SectionPhoto>

        <details className="ui-more ai-more">
          <summary>
            {labels.readMore} <ChevronDown size={16} aria-hidden="true" />
          </summary>
          {splitParagraphs(t("about.intro.fullText")).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </details>
      </div>
    </section>
  );
}
