import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/*
 * "Who it reaches": a small drawn page linked to labelled reader groups,
 * with the page's own sentence beside it. The drawing has no data; the
 * reader names come from the page's existing wording.
 * Styles: .ra-reach* in src/styles/pages/publications/research-articles.css.
 */

export default function ReachRow({
  readers,
  children,
}: {
  readers: { name: string; Icon: LucideIcon }[];
  children: ReactNode;
}) {
  return (
    <div className="ra-reach">
      <div className="ra-reach-art" aria-hidden="true">
        <span className="ra-reach-page">
          <i />
          <i />
          <i />
          <i />
        </span>
        <svg className="ra-reach-links" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[16.6, 50, 83.4].map((y) => (
            <path key={y} d={`M0 50 C 50 50, 50 ${y}, 100 ${y}`} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <ul>
          {readers.map(({ name, Icon }) => (
            <li key={name}>
              <span>
                <Icon size={18} strokeWidth={1.8} />
              </span>
              {name}
            </li>
          ))}
        </ul>
      </div>

      <p className="ra-reach-text">{children}</p>
    </div>
  );
}
