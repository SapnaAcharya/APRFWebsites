/*
 * Research-domain icons, drawn on the same 64 x 64 grid and line style as the
 * hero and Vision & Mission icons, so the whole homepage uses one icon family.
 * Same props as lucide icons (size, strokeWidth) so they drop in directly.
 */
type Props = { size?: number; strokeWidth?: number };

function Frame({ size = 24, strokeWidth = 3, children }: Props & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/** Economic: rising bars with a trend arrow. */
export function EconomicIcon(p: Props) {
  return (
    <Frame {...p}>
      <path d="M10 54 H54" />
      <path d="M16 54 V42 M28 54 V34 M40 54 V26 M52 54 V18" />
      <path d="M12 32 L26 20 L36 26 L52 10 M44 10 H52 V18" />
    </Frame>
  );
}

/** Social: three people, a community. */
export function SocialIcon(p: Props) {
  return (
    <Frame {...p}>
      <circle cx="32" cy="20" r="7" />
      <path d="M18 50 C 18 39 24 33 32 33 C 40 33 46 39 46 50" />
      <circle cx="14" cy="27" r="5" />
      <path d="M5 49 C 5 41 9 37 14 37 C 16 37 18 37.6 19.6 38.8" />
      <circle cx="50" cy="27" r="5" />
      <path d="M59 49 C 59 41 55 37 50 37 C 48 37 46 37.6 44.4 38.8" />
    </Frame>
  );
}

/** Environmental: a seedling (same as the hero's "Impact" icon). */
export function EnvironmentalIcon(p: Props) {
  return (
    <Frame {...p}>
      <path d="M16 54 H48 M32 54 V28" />
      <path d="M32 40 C 22 40 15 34 15 24 C 25 24 32 30 32 40 Z" />
      <path d="M32 32 C 32 21 39 13 51 13 C 51 25 43 32 32 32 Z" />
    </Frame>
  );
}
