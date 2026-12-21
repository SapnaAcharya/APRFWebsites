import type { ReactNode, SVGProps } from "react";

/*
 * APRF's own icon set for the About story, drawn in one style:
 * 24×24 grid, 1.75 rounded line, plus a soft "duotone" fill (the same
 * colour at 20%) that gives each icon a little depth. Colour comes from
 * the text colour (currentColor), so icons follow light and dark sections.
 *
 *   <EvidenceIcon size={20} />
 *
 * Lookup tables at the bottom map the official ids (pillars, values,
 * objectives, story steps) to their icon, so every place on the page
 * shows the same symbol for the same idea.
 */
export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & { size?: number };
export type AprfIcon = (props: IconProps) => ReactNode;

function Base({ size = 24, strokeWidth = 1.75, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/** The soft fill layer of a duotone icon. */
const Fill = ({ d }: { d: string }) => <path d={d} fill="currentColor" opacity=".2" stroke="none" />;

/* ---------- Story steps ---------- */
export const PillarsIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M3 9 12 4l9 5z" />
    <path d="M3 9 12 4l9 5z" />
    <path d="M6 11v6M10 11v6M14 11v6M18 11v6M4 19.5h16" />
  </Base>
);
export const CompassIcon: AprfIcon = (p) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <Fill d="M12 5.5 14.3 12H9.7z" />
    <path d="M12 5.5 14.3 12 12 18.5 9.7 12z" />
    <circle cx="12" cy="12" r=".9" fill="currentColor" />
  </Base>
);
export const TargetIcon: AprfIcon = (p) => (
  <Base {...p}>
    <circle cx="11" cy="13" r="8" />
    <Fill d="M11 8a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
    <circle cx="11" cy="13" r="5" />
    <circle cx="11" cy="13" r="1.6" fill="currentColor" />
    <path d="M11 13 19 5M16.5 4.5H19.5V7.5" />
  </Base>
);
export const RouteIcon: AprfIcon = (p) => (
  <Base {...p}>
    <path d="M5 19c0-5 13-3 14-8" strokeDasharray="2.2 2.8" />
    <circle cx="5" cy="19" r="2" fill="currentColor" />
    <Fill d="M19 2.5a3 3 0 0 1 3 3c0 2.3-3 5.5-3 5.5s-3-3.2-3-5.5a3 3 0 0 1 3-3z" />
    <path d="M19 2.5a3 3 0 0 1 3 3c0 2.3-3 5.5-3 5.5s-3-3.2-3-5.5a3 3 0 0 1 3-3z" />
  </Base>
);
export const VisionIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M2 20 9 10l4 5 3-3 6 8z" />
    <path d="M2 20 9 10l4 5 3-3 6 8z" />
    <path d="M9 10V3" />
    <path d="m9 3 5.5 1.7L9 6.5" fill="currentColor" />
  </Base>
);

/* ---------- Core pillars ---------- */
export const EvidenceIcon: AprfIcon = (p) => (
  <Base {...p}>
    <path d="M4 20v-5M8 20v-8M12 20v-4M3 20.5h11" />
    <Fill d="M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z" />
    <circle cx="15.5" cy="8.5" r="4.5" />
    <path d="m18.8 11.8 2.7 2.7" />
  </Base>
);
export const InnovationIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.2h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
    <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.2h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
    <path d="M9.5 18.5h5M10.5 21h3M12.6 6.5 10.8 10h2.6l-1.8 3.4" />
  </Base>
);
export const SustainabilityIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M20 3.5c-8.5 0-14 4.3-14 11 0 1.6.3 3 1 4 7.3 0 13-5.5 13-15z" />
    <path d="M20 3.5c-8.5 0-14 4.3-14 11 0 1.6.3 3 1 4 7.3 0 13-5.5 13-15z" />
    <path d="M7 18.5c2.8-4 6-7 9.5-9.5M3.5 21c1.2-1.1 2.3-1.9 3.5-2.5" />
  </Base>
);

/* ---------- Institutional values ---------- */
export const IntegrityIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="m12 3 7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z" />
    <path d="m12 3 7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z" />
    <path d="m8.8 12 2.2 2.2 4.2-4.4" />
  </Base>
);
export const ExcellenceIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M12 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z" />
    <circle cx="12" cy="9" r="5.5" />
    <path d="m8.6 13.4-1.6 7.6 5-2.5 5 2.5-1.6-7.6" />
    <path d="m12 6.4.8 1.6 1.8.3-1.3 1.3.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.3 1.8-.3z" fill="currentColor" strokeWidth="1" />
  </Base>
);
export const CollaborationIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M9 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
    <circle cx="9" cy="12" r="5" />
    <circle cx="15" cy="12" r="5" />
  </Base>
);
export const BalanceIcon: AprfIcon = (p) => (
  <Base {...p}>
    <path d="M12 4.5V20M8 20h8M4.5 7.5h15" />
    <circle cx="12" cy="4" r="1" fill="currentColor" />
    <path d="M5 7.5 2.5 13.5M5 7.5l2.5 6M19 7.5l-2.5 6M19 7.5l2.5 6" />
    <Fill d="M2.5 13.5a2.5 2.5 0 0 0 5 0zM16.5 13.5a2.5 2.5 0 0 0 5 0z" />
    <path d="M2.5 13.5a2.5 2.5 0 0 0 5 0zM16.5 13.5a2.5 2.5 0 0 0 5 0z" />
  </Base>
);
export const GlobeIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3c-3.2 3-3.2 15 0 18M12 3c3.2 3 3.2 15 0 18M3 12h18M4.6 7.5h14.8M4.6 16.5h14.8" />
  </Base>
);

/* ---------- Key objectives ---------- */
export const PolicyResearchIcon: AprfIcon = (p) => (
  <Base {...p}>
    <path d="M12 21H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h8l5 5v3.5" />
    <path d="M14 3v5h5M8 9h3M8 12.5h5M8 16h2.5" />
    <Fill d="M16.5 13.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
    <circle cx="16.5" cy="16.5" r="3" />
    <path d="m18.7 18.7 2.3 2.3" />
  </Base>
);
export const MarketResearchIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="m7 15 4-4 3 3 6-7v13H7z" />
    <path d="M3 3v18h18" />
    <path d="m7 15 4-4 3 3 6-7M16 7h4v4" />
  </Base>
);
export const ConsultingIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
    <rect x="4" y="8" width="16" height="12" rx="2" />
    <path d="M9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13.5h16M11 13.5v1.5h2v-1.5" />
  </Base>
);
export const CapacityIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="m2 9 10-5 10 5-10 5z" />
    <path d="m2 9 10-5 10 5-10 5z" />
    <path d="M6 11v4.5c0 1.5 2.7 3 6 3s6-1.5 6-3V11M22 9v5" />
  </Base>
);
export const DiscourseIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M4 4h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H8l-3 3v-3H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
    <path d="M4 4h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H8l-3 3v-3H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
    <path d="M17 8.5h3a1 1 0 0 1 1 1V16a1 1 0 0 1-1 1h-1v3l-3-3h-5a1 1 0 0 1-1-1v-1.5" />
  </Base>
);
export const PublicationsIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2z" />
    <path d="M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2zM12 6.5v14" />
    <path d="M15 9h3M15 12h3" />
  </Base>
);
export const NetworkIcon: AprfIcon = (p) => (
  <Base {...p}>
    <path d="M10.8 7.3 6.4 15.6M13.2 7.3l4.4 8.3M7.6 18h8.8" />
    <Fill d="M12 2.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM5 15.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM19 15.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />
    <circle cx="12" cy="5" r="2.5" />
    <circle cx="5" cy="18" r="2.5" />
    <circle cx="19" cy="18" r="2.5" />
  </Base>
);

/* ---------- People and places (intro) ---------- */
export const DecisionMakerIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M9 3.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
    <circle cx="9" cy="7" r="3.5" />
    <path d="M3 20c0-3.5 2.7-6 6-6 1.6 0 3 .5 4 1.5M15.5 16l2 2 4-4.5" />
  </Base>
);
export const CommunityIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M12 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
    <circle cx="12" cy="7" r="3" />
    <path d="M7 20c0-3 2.2-5.5 5-5.5s5 2.5 5 5.5" />
    <circle cx="5" cy="9.5" r="2.2" />
    <circle cx="19" cy="9.5" r="2.2" />
    <path d="M1.5 18.5c0-2.4 1.5-4.3 3.5-4.3M22.5 18.5c0-2.4-1.5-4.3-3.5-4.3" />
  </Base>
);
export const InstitutionIcon: AprfIcon = (p) => (
  <Base {...p}>
    <Fill d="M6 10a6 6 0 0 1 12 0z" />
    <path d="M6 10a6 6 0 0 1 12 0M12 2.5V4M4 10h16M6.5 13v5M10 13v5M14 13v5M17.5 13v5M3.5 20.5h17" />
  </Base>
);

/* ---------- Lookups by official id ---------- */
export const PILLAR_ICONS: Record<string, AprfIcon> = {
  evidence: EvidenceIcon,
  innovation: InnovationIcon,
  sustainability: SustainabilityIcon,
};

export const VALUE_ICONS: Record<string, AprfIcon> = {
  integrity: IntegrityIcon,
  excellence: ExcellenceIcon,
  collaboration: CollaborationIcon,
  "non-partisanship": BalanceIcon,
  "global-perspective": GlobeIcon,
};

export const OBJECTIVE_ICONS: Record<string, AprfIcon> = {
  "policy-research": PolicyResearchIcon,
  "market-research": MarketResearchIcon,
  "consulting-services": ConsultingIcon,
  "capacity-development": CapacityIcon,
  "policy-discourse": DiscourseIcon,
  "research-publications": PublicationsIcon,
  "collaboration-partnerships": NetworkIcon,
};

/* Icon by an item's key, e.g. <PillarIcon id="evidence" size={20} />.
   An item added in the admin with a new key still gets a default icon
   instead of breaking the page. */
export function PillarIcon({ id, ...props }: IconProps & { id: string }) {
  const Icon = PILLAR_ICONS[id] ?? EvidenceIcon;
  return <Icon {...props} />;
}

export function ValueIcon({ id, ...props }: IconProps & { id: string }) {
  const Icon = VALUE_ICONS[id] ?? IntegrityIcon;
  return <Icon {...props} />;
}
