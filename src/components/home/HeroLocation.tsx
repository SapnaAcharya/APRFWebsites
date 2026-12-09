import { NEPAL_VIEWBOX, PROVINCE_SHAPES } from "./nepalShapes";

/*
 * "Based in Kathmandu, Nepal": a small outline of Nepal (real province
 * shapes) with a glowing pin at Kathmandu. Sits in the bottom row of the hero.
 * Kathmandu (85.32°E, 27.72°N) placed with the same projection as the shapes.
 * Styles: .hl-* in src/app/home.css.
 */
const KATHMANDU = { x: 644, y: 383 };

export default function HeroLocation() {
  return (
    <div className="hl">
      <svg
        className="hl-map"
        viewBox={`0 0 ${NEPAL_VIEWBOX.width} ${NEPAL_VIEWBOX.height}`}
        aria-hidden="true"
      >
        {Object.values(PROVINCE_SHAPES).map((s, i) => (
          <path key={i} d={s.d} className="hl-land" />
        ))}
        <circle cx={KATHMANDU.x} cy={KATHMANDU.y} r="70" className="hl-ping" />
        <circle cx={KATHMANDU.x} cy={KATHMANDU.y} r="34" className="hl-pin" />
      </svg>
      <span className="hl-text">
        <small>Based in</small>
        Kathmandu, Nepal
      </span>
    </div>
  );
}
