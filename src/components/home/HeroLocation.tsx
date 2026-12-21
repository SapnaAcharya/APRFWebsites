import { NEPAL_VIEWBOX, PROVINCE_SHAPES } from "./nepalShapes";
import type { HomeHeroLocationSettings } from "@/lib/content/home-hero-flow";

/*
 * "Based in Kathmandu, Nepal": a small outline of Nepal (real province
 * shapes) with a glowing pin at Kathmandu. Sits in the bottom row of the hero.
 * Kathmandu (85.32°E, 27.72°N) placed with the same projection as the shapes.
 * Styles: .hl-* in src/app/home.css.
 */
const KATHMANDU = { x: 644, y: 383 };

export default function HeroLocation({ lead, place, settings }: { lead: string; place: string; settings: HomeHeroLocationSettings }) {
  if (!settings.visible) return null;

  return (
    <div className="hl" data-hl-palette={settings.palette} data-hl-motion={settings.motion}>
      {(settings.showMap || settings.showPin) && <svg
          className="hl-map"
          viewBox={`0 0 ${NEPAL_VIEWBOX.width} ${NEPAL_VIEWBOX.height}`}
          aria-hidden="true"
        >
          {settings.showMap && Object.values(PROVINCE_SHAPES).map((s, i) => (
            <path key={i} d={s.d} className="hl-land" />
          ))}
          {settings.showPin && settings.motion === "pulse" && <circle cx={KATHMANDU.x} cy={KATHMANDU.y} r="70" className="hl-ping" />}
          {settings.showPin && <circle cx={KATHMANDU.x} cy={KATHMANDU.y} r="34" className="hl-pin" />}
        </svg>}
      <span className="hl-text">
        <small>{lead}</small>
        {place}
      </span>
    </div>
  );
}
