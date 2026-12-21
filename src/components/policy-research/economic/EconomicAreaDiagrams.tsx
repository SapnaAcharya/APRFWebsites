import {
  ArrowDown,
  ArrowRight,
  Banknote,
  Blocks,
  BriefcaseBusiness,
  Building2,
  Coins,
  Cpu,
  Factory,
  Globe,
  Handshake,
  Home,
  Landmark,
  Map as MapIcon,
  Plane,
  Scale,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import { AREA_ICONS, areaIcon, type AreaIconKey } from "../areaRegistry";
import type { PolicyResearchText } from "@/content/pages/policy-research";

/** The diagrams' labels: page text, edited in Admin → Policy Research. */
export type DiagramText = PolicyResearchText["economic"]["areas"]["diagrams"];

/*
 * One static diagram per economic focus area, drawn from the structure of
 * that area's official description (economicAreas.ts). Rules:
 * - Every label is a phrase from the description (verbs kept as written).
 *   The labels are page text (policyResearchText.economic.areas.diagrams),
 *   editable in Admin → Policy Research; only the drawing is code.
 * - Groupings only follow the description's own wording or the area title
 *   (e.g. "Fiscal" / "Monetary" in 01; Nepal's three levels of government
 *   in 05, named in "Nepal's federal structure").
 * - No numbers, rankings or cause-and-effect beyond what the text states.
 * Styles: .ed-* in src/app/policy-research/economic/economic-story.css.
 */

/* Reveal order: parts marked ed-s appear one after another (--i) the first
   time the area scrolls into view; see FocusAreaRail.tsx. */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

function Tile({ verb, text, icon: Icon, i }: { verb: string; text: string; icon: LucideIcon; i: number }) {
  return (
    <li className="ed-tile ed-s" style={step(i)}>
      <span className="ed-tile-icon" aria-hidden="true">
        <Icon size={18} strokeWidth={1.8} />
      </span>
      <span>
        {verb && <><b className="ed-verb">{verb}</b> </>}{text}
      </span>
    </li>
  );
}

/* 01 — "Tracking macroeconomic stability by analyzing … to stabilize
   inflation and stimulate inclusive economic growth in Nepal."
   Drawn as: a stability pulse being tracked, two policy levers (fiscal and
   monetary) whose lines merge, then fork to the two aims. */
function FiscalMonetary({ t }: { t: DiagramText["fiscalMonetary"] }) {
  return (
    <div className="ed-flow">
      <div className="ed-band is-dark ed-pulse-band ed-s" style={step(0)}>
        <span>
          <small>{t.tracking}</small>
          {t.stability}
        </span>
        <svg className="ed-pulse" viewBox="0 0 120 30" aria-hidden="true" focusable="false">
          <path d="M0 15 H34 L41 6 L49 24 L56 9 L62 15 H120" />
          <path className="ed-pulse-trace" d="M0 15 H34 L41 6 L49 24 L56 9 L62 15 H120" />
        </svg>
      </div>
      <p className="ed-link ed-s" style={step(1)}><ArrowDown size={16} aria-hidden="true" /> {t.analyzing}</p>
      <div className="ed-split">
        <div className="ed-group ed-lever ed-s" style={step(2)}>
          <h4><span className="ed-badge" aria-hidden="true"><Landmark size={16} /></span> {t.fiscal}</h4>
          <ul>
            {t.fiscalItems.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
        <div className="ed-group ed-lever ed-s" style={step(3)}>
          <h4><span className="ed-badge" aria-hidden="true"><Banknote size={16} /></span> {t.monetary}</h4>
          <ul>
            {t.monetaryItems.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
      </div>
      <svg className="ed-wire ed-s" style={step(4)} viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M25 0 C25 16, 50 10, 50 26" vectorEffect="non-scaling-stroke" />
        <path d="M75 0 C75 16, 50 10, 50 26" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="ed-link ed-to ed-s" style={step(4)}><ArrowDown size={16} aria-hidden="true" /> {t.to}</p>
      <svg className="ed-wire ed-s" style={step(4)} viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M50 0 C50 16, 25 10, 25 26" vectorEffect="non-scaling-stroke" />
        <path d="M50 0 C50 16, 75 10, 75 26" vectorEffect="non-scaling-stroke" />
      </svg>
      <ul className="ed-goals ed-aims">
        <li className="ed-s" style={step(5)}>
          <svg className="ed-gauge" viewBox="0 0 48 30" aria-hidden="true" focusable="false">
            <path d="M6 26 A18 18 0 0 1 42 26" />
            <line className="ed-needle" x1="24" y1="26" x2="24" y2="11" />
            <circle cx="24" cy="26" r="3" />
          </svg>
          <span>{t.aims[0]}</span>
        </li>
        <li className="ed-s" style={step(6)}>
          <svg className="ed-trend" viewBox="0 0 48 30" aria-hidden="true" focusable="false">
            <path className="ed-trend-line" d="M4 25 L15 18 L23 21 L33 11 L43 5" />
            <path d="M36 5 H43 V12" />
          </svg>
          <span>{t.aims[1]}</span>
        </li>
      </ul>
    </div>
  );
}

/* 02 — "Formulating strategies to boost …, developing …, addressing …,
   enhancing …, attracting … and maximizing …" */
const INDUSTRY_ICONS = [Factory, Building2, Scale, BriefcaseBusiness, Globe, Handshake];

function IndustryTrade({ t }: { t: DiagramText["industryTrade"] }) {
  return (
    <div>
      <p className="ed-lead ed-s" style={step(0)}>{t.lead}</p>
      <ul className="ed-tiles">
        {INDUSTRY_ICONS.map((icon, i) => (
          <Tile key={i} verb={t.verbs[i]} text={t.items[i]} icon={icon} i={i + 1} />
        ))}
      </ul>
    </div>
  );
}

/* 03 — domestic employment, jobs "to counter youth out-migration",
   minimum wages; foreign employment frameworks; remittance utilization.
   Drawn as: two places joined by two flows, people going out along the
   upper arc and remittances coming back along the lower arc. */
function LaborMigration({ t }: { t: DiagramText["laborMigration"] }) {
  return (
    <div className="ed-two-way">
      <div className="ed-side ed-s" style={step(0)}>
        <h4><span className="ed-badge" aria-hidden="true"><Home size={16} /></span> {t.home}</h4>
        <ul>
          {t.homeItems.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>

      <div className="ed-lanes">
        <div className="ed-lane is-out ed-s" style={step(1)}>
          <span className="ed-lane-label">{t.outLabel}</span>
          <span className="ed-arc" aria-hidden="true">
            <svg viewBox="0 0 200 40" preserveAspectRatio="none" focusable="false">
              <path d="M4 36 Q100 -16 196 36" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="ed-rider"><Plane size={15} /></span>
          </span>
          <span className="ed-lane-note">{t.outNote}</span>
        </div>
        <div className="ed-lane is-in ed-s" style={step(3)}>
          <span className="ed-lane-label">{t.inLabel}</span>
          <span className="ed-arc" aria-hidden="true">
            <svg viewBox="0 0 200 40" preserveAspectRatio="none" focusable="false">
              <path d="M196 4 Q100 56 4 4" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="ed-rider"><Coins size={15} /></span>
          </span>
          <span className="ed-lane-note">{t.inNote}</span>
        </div>
      </div>

      <div className="ed-side is-abroad ed-s" style={step(2)}>
        <h4><span className="ed-badge" aria-hidden="true"><Plane size={16} /></span> {t.abroad}</h4>
        <ul>
          {t.abroadItems.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
    </div>
  );
}

/* 04 — "Broadening digital financial inclusion and bringing the unbanked
   populations into the formal economy, expanding …, regulating …,
   supporting … and accelerating Nepal's transition toward a
   knowledge-based economy." */
const DIGITAL_ICONS = [Cpu, ShieldCheck, MapIcon];

function DigitalEconomy({ t }: { t: DiagramText["digitalEconomy"] }) {
  return (
    <div className="ed-digital">
      <div className="ed-move ed-s" style={step(0)}>
        <p><b className="ed-verb">{t.inclusionVerb}</b> {t.inclusion}</p>
        <div className="ed-move-row">
          <span>{t.from}</span>
          <ArrowRight size={16} aria-hidden="true" />
          <span className="is-to">{t.to}</span>
        </div>
      </div>
      <ul className="ed-tiles is-three">
        {DIGITAL_ICONS.map((icon, i) => (
          <Tile key={i} verb={t.verbs[i]} text={t.items[i]} icon={icon} i={i + 1} />
        ))}
      </ul>
      <div className="ed-move is-dark ed-s" style={step(4)}>
        <p><b className="ed-verb">{t.transitionVerb}</b> {t.transition}</p>
        <div className="ed-move-row">
          <span>{t.transitionFrom}</span>
          <ArrowRight size={16} aria-hidden="true" />
          <span className="is-to">{t.transitionTo}</span>
        </div>
      </div>
    </div>
  );
}

/* 05 — "intergovernmental fiscal transfers, revenue-sharing models,
   provincial and local resource mobilization, and the institutional
   capacities of sub-national governments under Nepal's federal structure."
   Drawn as: a three-level tree, with transfers flowing down from the
   federal level and branching to the provincial and local levels. */
function FiscalFederalism({ t }: { t: DiagramText["fiscalFederalism"] }) {
  return (
    <div className="ed-tiers">
      <div className="ed-tier is-dark ed-s" style={step(0)}>
        <Landmark size={18} aria-hidden="true" /> {t.federal}
      </div>
      <div className="ed-between ed-s" style={step(1)}>
        {t.flows.map((flow, i) => <span key={i}>{flow}</span>)}
      </div>
      <svg className="ed-wire is-branch ed-s" style={step(2)} viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M50 0 C50 16, 25 10, 25 26" vectorEffect="non-scaling-stroke" />
        <path d="M50 0 C50 16, 75 10, 75 26" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="ed-subnational ed-s" style={step(2)}>
        <p className="ed-sub-label">{t.subnational}</p>
        <div className="ed-split">
          <div className="ed-tier"><Building2 size={17} aria-hidden="true" /> {t.provincial}</div>
          <div className="ed-tier"><Home size={17} aria-hidden="true" /> {t.local}</div>
        </div>
        {/* Both items apply to provincial and local governments alike */}
        <ul className="ed-goals is-light is-stack ed-s" style={step(3)}>
          <li><span className="ed-badge" aria-hidden="true"><Wallet size={15} /></span> {t.shared[0]}</li>
          <li><span className="ed-badge" aria-hidden="true"><Blocks size={15} /></span> {t.shared[1]}</li>
        </ul>
      </div>
    </div>
  );
}

/** The original area's own diagram, by its index (0–4). */
function OriginalDiagram({ index, text }: { index: number; text: DiagramText }) {
  switch (index) {
    case 0: return <FiscalMonetary t={text.fiscalMonetary} />;
    case 1: return <IndustryTrade t={text.industryTrade} />;
    case 2: return <LaborMigration t={text.laborMigration} />;
    case 3: return <DigitalEconomy t={text.digitalEconomy} />;
    case 4: return <FiscalFederalism t={text.fiscalFederalism} />;
    default: return null;
  }
}
const DIAGRAM_COUNT = 5;

/* An area added in the admin: its focus points as tiles (no diagram when it has none) */
function GenericDiagram({ focus }: { focus: { text: string; icon: AreaIconKey }[] }) {
  if (!focus.length) return null;
  return (
    <ul className={`ed-tiles${focus.length === 3 ? " is-three" : ""}`}>
      {focus.map((f, i) => (
        <Tile key={i} verb="" text={f.text} icon={areaIcon(f.icon)} i={i} />
      ))}
    </ul>
  );
}

/**
 * The original area's own diagram (index), or, for an area added in the
 * admin, its focus points.
 */
export default function EconomicAreaDiagram({
  index,
  title,
  icon,
  focus = [],
  text,
}: {
  text: DiagramText;
  index: number | null;
  title: string;
  icon: AreaIconKey;
  focus?: { text: string; icon: AreaIconKey }[];
}) {
  const original = index !== null && index >= 0 && index < DIAGRAM_COUNT;
  const Icon = AREA_ICONS[icon];
  const caption = original ? text.captions[index] : undefined;
  return (
    <figure className="ef-figure ed">
      <figcaption className="ef-figure-head">
        <span className="ef-figure-icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.7} />
        </span>
        <span>
          {caption && <small>{caption}</small>}
          {title}
        </span>
      </figcaption>
      {original ? <OriginalDiagram index={index} text={text} /> : <GenericDiagram focus={focus} />}
    </figure>
  );
}
