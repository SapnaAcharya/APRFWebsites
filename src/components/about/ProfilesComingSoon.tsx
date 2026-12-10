import Link from "next/link";
import { ArrowRight, UserRound } from "lucide-react";

/*
 * Shown on /about/advisory-board and /about/team until APRF confirms the
 * real people. APRF's official profile names these groups but lists no
 * members yet, so these pages show no names, portraits or designations
 * until then (see PROFILES_PUBLISHED in AdvisoryBoard.tsx / TeamOfExperts.tsx).
 * Styles: .profiles-* in src/app/globals.css.
 */

export function ProfilesComingSoon({
  id,
  label,
  title,
  text,
}: {
  id: string;
  label: string;
  title: string;
  text: string;
}) {
  return (
    <section className="profiles-soon-section" id={id}>
      <div className="container">
        <div className="profiles-soon-card">
          <span className="profiles-soon-icon" aria-hidden="true">
            <UserRound size={26} />
          </span>
          <span className="section-label">{label}</span>
          <h2>{title}</h2>
          <p>{text}</p>
          <Link href="/contact" className="profiles-soon-link">
            Contact APRF <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Hero picture without real people: a round table of anonymous seats. */
export function ProfilesHeroArt({ caption }: { caption: string }) {
  const seats = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
    return { x: +(300 + Math.cos(a) * 170).toFixed(1), y: +(215 + Math.sin(a) * 82).toFixed(1) };
  });
  return (
    <div className="profiles-hero-art" role="img" aria-label={caption}>
      <svg viewBox="0 0 600 420" aria-hidden="true">
        <ellipse cx="300" cy="236" rx="150" ry="60" className="profiles-art-table-side" />
        <ellipse cx="300" cy="222" rx="150" ry="60" className="profiles-art-table" />
        <circle cx="300" cy="222" r="26" className="profiles-art-mark" />
        <text x="300" y="222" dy="0.35em" textAnchor="middle" className="profiles-art-mark-text">APRF</text>
        {seats.map((s, i) => (
          <g key={i} className={`profiles-art-seat${i % 2 ? " is-alt" : ""}`}>
            <circle cx={s.x} cy={s.y - 26} r="13" />
            <path d={`M${s.x - 20} ${s.y + 8} Q${s.x - 20} ${s.y - 12} ${s.x} ${s.y - 12} Q${s.x + 20} ${s.y - 12} ${s.x + 20} ${s.y + 8} Z`} />
          </g>
        ))}
      </svg>
    </div>
  );
}
