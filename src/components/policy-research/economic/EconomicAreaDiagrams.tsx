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

/*
 * One static diagram per economic focus area, drawn from the structure of
 * that area's official description (economicAreas.ts). Rules:
 * - Every label is a phrase from the description (verbs kept as written).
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
        <b className="ed-verb">{verb}</b> {text}
      </span>
    </li>
  );
}

/* 01 — "Tracking macroeconomic stability by analyzing … to stabilize
   inflation and stimulate inclusive economic growth in Nepal."
   Drawn as: a stability pulse being tracked, two policy levers (fiscal and
   monetary) whose lines merge, then fork to the two aims. */
function FiscalMonetary() {
  return (
    <div className="ed-flow">
      <div className="ed-band is-dark ed-pulse-band ed-s" style={step(0)}>
        <span>
          <small>Tracking</small>
          Macroeconomic stability
        </span>
        <svg className="ed-pulse" viewBox="0 0 120 30" aria-hidden="true" focusable="false">
          <path d="M0 15 H34 L41 6 L49 24 L56 9 L62 15 H120" />
          <path className="ed-pulse-trace" d="M0 15 H34 L41 6 L49 24 L56 9 L62 15 H120" />
        </svg>
      </div>
      <p className="ed-link ed-s" style={step(1)}><ArrowDown size={16} aria-hidden="true" /> by analyzing</p>
      <div className="ed-split">
        <div className="ed-group ed-lever ed-s" style={step(2)}>
          <h4><span className="ed-badge" aria-hidden="true"><Landmark size={16} /></span> Fiscal</h4>
          <ul>
            <li>Federal budget allocations</li>
            <li>Public debt sustainability</li>
            <li>Revenue mobilization</li>
            <li>Tax reforms</li>
          </ul>
        </div>
        <div className="ed-group ed-lever ed-s" style={step(3)}>
          <h4><span className="ed-badge" aria-hidden="true"><Banknote size={16} /></span> Monetary</h4>
          <ul>
            <li>Central bank directives</li>
          </ul>
        </div>
      </div>
      <svg className="ed-wire ed-s" style={step(4)} viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M25 0 C25 16, 50 10, 50 26" vectorEffect="non-scaling-stroke" />
        <path d="M75 0 C75 16, 50 10, 50 26" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="ed-link ed-to ed-s" style={step(4)}><ArrowDown size={16} aria-hidden="true" /> to</p>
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
          <span>Stabilize inflation</span>
        </li>
        <li className="ed-s" style={step(6)}>
          <svg className="ed-trend" viewBox="0 0 48 30" aria-hidden="true" focusable="false">
            <path className="ed-trend-line" d="M4 25 L15 18 L23 21 L33 11 L43 5" />
            <path d="M36 5 H43 V12" />
          </svg>
          <span>Stimulate inclusive economic growth in Nepal</span>
        </li>
      </ul>
    </div>
  );
}

/* 02 — "Formulating strategies to boost …, developing …, addressing …,
   enhancing …, attracting … and maximizing …" */
function IndustryTrade() {
  return (
    <div>
      <p className="ed-lead ed-s" style={step(0)}>Formulating strategies to</p>
      <ul className="ed-tiles">
        <Tile verb="Boost" text="domestic manufacturing" icon={Factory} i={1} />
        <Tile verb="Develop" text="Special Economic Zones (SEZs)" icon={Building2} i={2} />
        <Tile verb="Address" text="Nepal's massive trade deficit" icon={Scale} i={3} />
        <Tile verb="Enhance" text="the ease of doing business" icon={BriefcaseBusiness} i={4} />
        <Tile verb="Attract" text="Foreign Direct Investment (FDI)" icon={Globe} i={5} />
        <Tile verb="Maximize" text="preferential trade agreements" icon={Handshake} i={6} />
      </ul>
    </div>
  );
}

/* 03 — domestic employment, jobs "to counter youth out-migration",
   minimum wages; foreign employment frameworks; remittance utilization.
   Drawn as: two places joined by two flows, people going out along the
   upper arc and remittances coming back along the lower arc. */
function LaborMigration() {
  return (
    <div className="ed-two-way">
      <div className="ed-side ed-s" style={step(0)}>
        <h4><span className="ed-badge" aria-hidden="true"><Home size={16} /></span> In Nepal</h4>
        <ul>
          <li>Domestic employment landscape</li>
          <li>Creating domestic jobs</li>
          <li>Minimum wage structures</li>
        </ul>
      </div>

      <div className="ed-lanes">
        <div className="ed-lane is-out ed-s" style={step(1)}>
          <span className="ed-lane-label">Youth out-migration</span>
          <span className="ed-arc" aria-hidden="true">
            <svg viewBox="0 0 200 40" preserveAspectRatio="none" focusable="false">
              <path d="M4 36 Q100 -16 196 36" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="ed-rider"><Plane size={15} /></span>
          </span>
          <span className="ed-lane-note">domestic jobs created to counter it</span>
        </div>
        <div className="ed-lane is-in ed-s" style={step(3)}>
          <span className="ed-lane-label">Remittances</span>
          <span className="ed-arc" aria-hidden="true">
            <svg viewBox="0 0 200 40" preserveAspectRatio="none" focusable="false">
              <path d="M196 4 Q100 56 4 4" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="ed-rider"><Coins size={15} /></span>
          </span>
          <span className="ed-lane-note">strategies for effective utilization</span>
        </div>
      </div>

      <div className="ed-side is-abroad ed-s" style={step(2)}>
        <h4><span className="ed-badge" aria-hidden="true"><Plane size={16} /></span> Foreign employment</h4>
        <ul>
          <li>Regulating foreign employment frameworks</li>
        </ul>
      </div>
    </div>
  );
}

/* 04 — "Broadening digital financial inclusion and bringing the unbanked
   populations into the formal economy, expanding …, regulating …,
   supporting … and accelerating Nepal's transition toward a
   knowledge-based economy." */
function DigitalEconomy() {
  return (
    <div className="ed-digital">
      <div className="ed-move ed-s" style={step(0)}>
        <p><b className="ed-verb">Broadening</b> digital financial inclusion</p>
        <div className="ed-move-row">
          <span>Unbanked populations</span>
          <ArrowRight size={16} aria-hidden="true" />
          <span className="is-to">Formal economy</span>
        </div>
      </div>
      <ul className="ed-tiles is-three">
        <Tile verb="Expanding" text="IT services as a major export driver" icon={Cpu} i={1} />
        <Tile verb="Regulating" text="e-commerce and artificial intelligence (AI)" icon={ShieldCheck} i={2} />
        <Tile verb="Supporting" text="the Digital Nepal Framework" icon={MapIcon} i={3} />
      </ul>
      <div className="ed-move is-dark ed-s" style={step(4)}>
        <p><b className="ed-verb">Accelerating</b> Nepal&apos;s transition</p>
        <div className="ed-move-row">
          <span>Nepal</span>
          <ArrowRight size={16} aria-hidden="true" />
          <span className="is-to">Knowledge-based economy</span>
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
function FiscalFederalism() {
  return (
    <div className="ed-tiers">
      <div className="ed-tier is-dark ed-s" style={step(0)}>
        <Landmark size={18} aria-hidden="true" /> Federal government
      </div>
      <div className="ed-between ed-s" style={step(1)}>
        <span>Intergovernmental fiscal transfers</span>
        <span>Revenue-sharing models</span>
      </div>
      <svg className="ed-wire is-branch ed-s" style={step(2)} viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M50 0 C50 16, 25 10, 25 26" vectorEffect="non-scaling-stroke" />
        <path d="M50 0 C50 16, 75 10, 75 26" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="ed-subnational ed-s" style={step(2)}>
        <p className="ed-sub-label">Sub-national governments</p>
        <div className="ed-split">
          <div className="ed-tier"><Building2 size={17} aria-hidden="true" /> Provincial</div>
          <div className="ed-tier"><Home size={17} aria-hidden="true" /> Local</div>
        </div>
        {/* Both items apply to provincial and local governments alike */}
        <ul className="ed-goals is-light is-stack ed-s" style={step(3)}>
          <li><span className="ed-badge" aria-hidden="true"><Wallet size={15} /></span> Provincial and local resource mobilization</li>
          <li><span className="ed-badge" aria-hidden="true"><Blocks size={15} /></span> Institutional capacities</li>
        </ul>
      </div>
    </div>
  );
}

const DIAGRAMS = [FiscalMonetary, IndustryTrade, LaborMigration, DigitalEconomy, FiscalFederalism];
const CAPTIONS = [
  "From tracking to aims",
  "Formulating strategies",
  "Employment at home and abroad",
  "Digital economy and innovation",
  "Under Nepal's federal structure",
];

export default function EconomicAreaDiagram({ index, title, icon: Icon }: { index: number; title: string; icon: LucideIcon }) {
  const Diagram = DIAGRAMS[index];
  return (
    <figure className="ef-figure ed">
      <figcaption className="ef-figure-head">
        <span className="ef-figure-icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.7} />
        </span>
        <span>
          <small>{CAPTIONS[index]}</small>
          {title}
        </span>
      </figcaption>
      <Diagram />
    </figure>
  );
}
