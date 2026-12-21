import type { CSSProperties, ReactNode } from "react";

/**
 * Lays an optional photo (chosen in Admin → About Us → Section photos) softly
 * over a section. No photo chosen: the children are shown untouched.
 */
export default function SectionPhoto({ src, children }: { src?: string; children: ReactNode }) {
  if (!src) return <>{children}</>;
  return (
    <div className="ab-photo" style={{ "--ab-bg": `url(${JSON.stringify(src)})` } as CSSProperties}>
      {children}
    </div>
  );
}
