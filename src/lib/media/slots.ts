/*
 * Places on the website where the admin can choose an image from the Media
 * library. The choice is stored in SiteContent under "image.<slot id>" with
 * the Media id as its content. No row means the default photo shipped with
 * the site is used.
 *
 * To add a place: add an entry here, read it on the page with
 * getImageSlots() (src/lib/db/queries.ts) and add the picker to its editor.
 */
export const IMAGE_SLOTS = {
  "contact.hero": {
    label: "Contact page banner",
    help: "Shown behind the heading at the top of /contact, under a green overlay. Choose a wide landscape photo.",
    defaultSrc: "/images/contact/contact-hero.opt.webp" as string | null,
  },
  "contact.path.illustration": {
    label: "Contact page: connection path illustration",
    help: "Optional artwork shown between the three contact cards and message button. The built-in animated path remains the default.",
    defaultSrc: null as string | null,
  },
  "contact.location.illustration": {
    label: "Contact page: office location illustration",
    help: "Optional artwork shown with the office location details. The interactive map and directions remain available.",
    defaultSrc: null as string | null,
  },
  "home.howWeWork": {
    label: "How APRF works background photo",
    help: "Shown faded behind the “How APRF works” steps on the homepage. Leave on “No photo” for a plain background.",
    defaultSrc: null as string | null,
  },
  "home.visionMission": {
    label: "Vision & mission background photo",
    help: "Shown faded behind the vision and mission climb on the homepage. Leave on “No photo” for the plain green background.",
    defaultSrc: null as string | null,
  },
  "home.collaborate": {
    label: "Collaborate background photo",
    help: "Shown dimmed behind the “Collaborate with APRF” section on the homepage. Choose a wide landscape photo.",
    defaultSrc: null as string | null,
  },
  "about.hero": {
    label: "About page: About APRF banner",
    help: "Laid softly over the banner at the top of the About page on the About page. Leave on “No photo” to keep it plain. Choose a wide landscape photo.",
    defaultSrc: null as string | null,
  },
  "about.intro": {
    label: "About page: Who we are",
    help: "Laid softly over the “Who we are” section on the About page. Leave on “No photo” to keep it plain. Choose a wide landscape photo.",
    defaultSrc: null as string | null,
  },
  "about.challenges": {
    label: "About page: The challenges we tackle",
    help: "Laid softly over the challenges map under “Who we are” on the About page. Leave on “No photo” to keep it plain. Choose a wide landscape photo.",
    defaultSrc: null as string | null,
  },
  "about.missionVision": {
    label: "About page: Mission & vision",
    help: "Laid softly over the mission and vision road on the About page. Leave on “No photo” to keep it plain. Choose a wide landscape photo.",
    defaultSrc: null as string | null,
  },
  "about.pillars": {
    label: "About page: Pillars: what we stand on",
    help: "Laid softly over the core pillars section on the About page. Leave on “No photo” to keep it plain. Choose a wide landscape photo.",
    defaultSrc: null as string | null,
  },
  "about.values": {
    label: "About page: Values: what guides us",
    help: "Laid softly over the institutional values section on the About page. Leave on “No photo” to keep it plain. Choose a wide landscape photo.",
    defaultSrc: null as string | null,
  },
  "about.objectives": {
    label: "About page: Objectives: what we do",
    help: "Laid softly over the key objectives section on the About page. Leave on “No photo” to keep it plain. Choose a wide landscape photo.",
    defaultSrc: null as string | null,
  },
  "about.people": {
    label: "About page: Our people",
    help: "Laid softly over the advisory board and team section on the About page. Leave on “No photo” to keep it plain. Choose a wide landscape photo.",
    defaultSrc: null as string | null,
  },
  "about.finale": {
    label: "About page: Where the road leads",
    help: "Laid softly over the closing section at the bottom of the page on the About page. Leave on “No photo” to keep it plain. Choose a wide landscape photo.",
    defaultSrc: null as string | null,
  },
  "about.banner": {
    label: "About sub-pages: background photo",
    help: "The faded photo behind the Mission, Vision and Core Pillars pages. Choose a wide landscape photo. The default is the current photo.",
    defaultSrc: "/images/hero/about/intro.opt.webp" as string | null,
  },
  "home.foundation": {
    label: "Our foundation background photo",
    help: "Shown darkened behind the core pillars tree on the homepage. Choose a wide landscape photo.",
    defaultSrc: "/images/hero/hero.webp" as string | null,
  },
  "home.hero": {
    label: "Homepage hero background",
    help: "Shown behind the main homepage heading, with a dark green overlay on top. Choose a wide landscape photo.",
    defaultSrc: "/images/hero/hero.webp",
  },
  "home.about": {
    label: "Homepage About preview image",
    help: "Shown next to the About text on the homepage, cropped to fill its frame. Its description is read out by screen readers.",
    defaultSrc: "/images/hero/about/intro.jpg",
  },
  "home.research.economic": {
    label: "Economic research card image",
    help: "Shown on the homepage Economic Policy Research card.",
    defaultSrc: "/images/research/economic-policy.webp",
  },
  "home.research.social": {
    label: "Social research card image",
    help: "Shown on the homepage Social Policy Research card.",
    defaultSrc: "/images/research/social-policy.webp",
  },
  "home.research.environmental": {
    label: "Environmental research card image",
    help: "Shown on the homepage Environmental Policy Research card.",
    defaultSrc: "/images/research/environmental-policy.webp",
  },
  "research.economic.hero": {
    label: "Economic Policy page banner",
    help: "Shown behind the heading at the top of /policy-research/economic, under a green overlay. Choose a wide landscape photo.",
    defaultSrc: "/images/policy-research/economic/economic-hero.webp",
  },
  "research.economic.stage.identify": {
    label: "Economic research: Identify illustration",
    help: "Optional replacement for the first illustration in the Economic Policy Research journey. The current illustration stays in place until you choose an image.",
    defaultSrc: null as string | null,
    defaultLabel: "Keep current illustration",
  },
  "research.social.hero": {
    label: "Social Policy page banner",
    help: "Shown behind the heading at the top of /policy-research/social, under a green overlay. Choose a wide landscape photo.",
    defaultSrc: "/images/policy-research/social/social-hero.webp",
  },
  "research.environmental.hero": {
    label: "Environmental Policy page banner",
    help: "Shown behind the heading at the top of /policy-research/environmental, under a green overlay. Choose a wide landscape photo.",
    defaultSrc: "/images/policy-research/environmental/environmental-hero.webp",
  },
  // defaults: the hero images in src/components/projects/story/projectPages.ts
  "projects.ongoing.hero": {
    label: "Ongoing Projects page banner",
    help: "Shown behind the heading at the top of /projects/ongoing, under a green overlay on the text side. Choose a wide landscape photo; a chosen photo is centred.",
    defaultSrc: "/images/hero/about/intro.jpg",
  },
  "projects.completed.hero": {
    label: "Completed Projects page banner",
    help: "Shown behind the heading at the top of /projects/completed, under a green overlay on the text side. Choose a wide landscape photo; a chosen photo is centred.",
    defaultSrc: "/images/hero/hero.webp",
  },
  // Publications banners: one photo per family of pages (HeroPhoto.tsx);
  // defaults are the files in public/images/publication/hero/
  "publications.hero.library": {
    label: "Publications banner: landing page",
    help: "Shown behind the heading at the top of /publications, under a green fade on the text side. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/library.opt.webp",
  },
  "publications.hero.research": {
    label: "Publications banner: research pages",
    help: "Shared by Research Articles, Research Journals, Research Reports and Review Papers. Shown under a green fade on the text side. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/research.opt.webp",
  },
  "publications.hero.policy": {
    label: "Publications banner: policy pages",
    help: "Shown on Policy Recommendations, and on Policy Briefs too unless Policy Briefs has its own banner below. Shown under a green fade on the text side. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/policy.opt.webp",
  },
  "publications.hero.policy-briefs": {
    label: "Policy Briefs page banner",
    help: "Shown behind the heading at the top of /publications/policy-briefs, under a green fade on the text side. Leave on the default to use the shared policy banner above. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/policy.opt.webp",
  },
  "publications.hero.research-articles": {
    label: "Research Articles page banner",
    help: "Shown behind the heading at the top of the Research Articles page. Leave on the default to use the shared research banner above. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/research.opt.webp",
  },
  "publications.hero.research-journals": {
    label: "Research Journals page banner",
    help: "Shown behind the heading at the top of the Research Journals page. Leave on the default to use the shared research banner above. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/research.opt.webp",
  },
  "publications.hero.research-reports": {
    label: "Research Reports page banner",
    help: "Shown behind the heading at the top of the Research Reports page. Leave on the default to use the shared research banner above. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/research.opt.webp",
  },
  "publications.hero.review-papers": {
    label: "Review Papers page banner",
    help: "Shown behind the heading at the top of the Review Papers page. Leave on the default to use the shared research banner above. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/research.opt.webp",
  },
  "publications.hero.policy-recommendations": {
    label: "Policy Recommendations page banner",
    help: "Shown behind the heading at the top of the Policy Recommendations page. Leave on the default to use the shared policy banner above. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/policy.opt.webp",
  },
  "publications.hero.opinions-and-views": {
    label: "Opinions and Views page banner",
    help: "Shown behind the heading at the top of the Opinions and Views page. Leave on the default to use the shared perspectives banner above. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/perspectives.opt.webp",
  },
  "publications.hero.perspective-papers": {
    label: "Perspective Papers page banner",
    help: "Shown behind the heading at the top of the Perspective Papers page. Leave on the default to use the shared perspectives banner above. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/perspectives.opt.webp",
  },
  "publications.hero.aprf-bulletin": {
    label: "APRF Bulletin page banner",
    help: "Shown behind the heading at the top of the APRF Bulletin page. Leave on the default to use the shared updates banner above. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/updates.opt.webp",
  },
  "publications.hero.study-reports": {
    label: "Study Reports and Blogs page banner",
    help: "Shown behind the heading at the top of the Study Reports and Blogs page. Leave on the default to use the shared updates banner above. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/updates.opt.webp",
  },
  "publications.researchArticles.collection": {
    label: "Research Articles: collection header image",
    help: "Shown under “Explore Our Research Articles”, above the list. Leave on “No photo” to keep the built-in drawing.",
    defaultSrc: null as string | null,
  },
  "publications.policyBriefs.collection": {
    label: "Policy Briefs: collection header image",
    help: "Shown under “Explore Our Policy Briefs”, above the list. Leave on “No photo” to keep the built-in drawing.",
    defaultSrc: null as string | null,
  },
  "publications.policyBriefs.card1": {
    label: "Policy Briefs: “About” card 1 image",
    help: "Shown on the first card under “About Policy Briefs”. Leave on “No photo” to keep the built-in drawing. A landscape photo works best.",
    defaultSrc: null as string | null,
  },
  "publications.policyBriefs.card2": {
    label: "Policy Briefs: “About” card 2 image",
    help: "Shown on the second card under “About Policy Briefs”. Leave on “No photo” to keep the built-in drawing. A landscape photo works best.",
    defaultSrc: null as string | null,
  },
  "publications.policyBriefs.card3": {
    label: "Policy Briefs: “About” card 3 image",
    help: "Shown on the third card under “About Policy Briefs”. Leave on “No photo” to keep the built-in drawing. A landscape photo works best.",
    defaultSrc: null as string | null,
  },
  "publications.hero.perspectives": {
    label: "Publications banner: perspectives pages",
    help: "Shared by Opinions and Views and Perspective Papers. Shown under a green fade on the text side. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/perspectives.opt.webp",
  },
  "publications.hero.updates": {
    label: "Publications banner: updates pages",
    help: "Shared by APRF Bulletin and Study Reports and Blogs. Shown under a green fade on the text side. Choose a wide landscape photo.",
    defaultSrc: "/images/publication/hero/updates.opt.webp",
  },
  "events.upcoming.hero": {
    label: "Upcoming Events page banner",
    help: "Shown behind the heading at the top of /events/upcoming, under a green fade on the text side. Choose a wide landscape photo.",
    defaultSrc: "/images/events/upcoming-events-hero.opt.webp",
  },
  "events.past.hero": {
    label: "Past Events page banner",
    help: "Shown behind the heading at the top of /events/past, under a green fade on the text side. Choose a wide landscape photo.",
    defaultSrc: "/images/events/past-events-hero.opt.webp",
  },
} as const;

export type ImageSlotId = keyof typeof IMAGE_SLOTS;

export const IMAGE_SLOT_PREFIX = "image.";

export const slotContentKey = (slot: ImageSlotId) => `${IMAGE_SLOT_PREFIX}${slot}`;

export function isImageSlotId(value: unknown): value is ImageSlotId {
  return typeof value === "string" && Object.hasOwn(IMAGE_SLOTS, value);
}

/*
 * Animation of an image place. The admin picks one ready-made preset (the
 * motion itself is written in code, so every choice is tested and on-brand);
 * only the choice is stored, in SiteContent "animation.image.<slot id>". No
 * row means the slot's default (the first preset it lists below). Only the
 * places listed in SLOT_ANIMATIONS can be animated.
 */
export const IMAGE_ANIMATIONS = {
  none: { label: "No animation", help: "The image stays still." },
  fade: { label: "Fade in", help: "Fades in once, when the image first appears." },
  rise: { label: "Rise in", help: "Fades in while rising a little, once, when the image first appears." },
  zoom: { label: "Slow zoom", help: "Zooms in very slowly." },
  float: { label: "Gentle float", help: "Drifts up and down slowly, all the time." },
} as const;

export type ImageAnimationId = keyof typeof IMAGE_ANIMATIONS;

export const ANIMATION_PREFIX = "animation.image.";

export const animationContentKey = (slot: ImageSlotId) => `${ANIMATION_PREFIX}${slot}`;

export function isImageAnimationId(value: unknown): value is ImageAnimationId {
  return typeof value === "string" && Object.hasOwn(IMAGE_ANIMATIONS, value);
}

/** What a page banner offers: it stays still unless the admin picks a motion. */
const BANNER_ANIMATIONS = ["none", "fade", "zoom"] as const satisfies readonly ImageAnimationId[];

/** The places whose image can be animated, with the presets each offers. The first is its default. */
export const SLOT_ANIMATIONS: Partial<Record<ImageSlotId, readonly ImageAnimationId[]>> = {
  // the About photo: still today, so "none" first keeps the page as it is
  "home.about": ["none", "fade", "rise", "zoom", "float"],
  // the hero photo already zooms slowly and drifts with scrolling; "none" holds it still
  "home.hero": ["zoom", "none"],
  // Page banners: still today, so "none" first keeps every page as it is.
  "contact.hero": BANNER_ANIMATIONS,
  "events.upcoming.hero": BANNER_ANIMATIONS,
  "events.past.hero": BANNER_ANIMATIONS,
  "publications.hero.library": BANNER_ANIMATIONS,
  "publications.hero.research": BANNER_ANIMATIONS,
  "publications.hero.policy": BANNER_ANIMATIONS,
  "publications.hero.policy-briefs": BANNER_ANIMATIONS,
  "publications.hero.research-articles": BANNER_ANIMATIONS,
  "publications.hero.research-journals": BANNER_ANIMATIONS,
  "publications.hero.research-reports": BANNER_ANIMATIONS,
  "publications.hero.review-papers": BANNER_ANIMATIONS,
  "publications.hero.policy-recommendations": BANNER_ANIMATIONS,
  "publications.hero.opinions-and-views": BANNER_ANIMATIONS,
  "publications.hero.perspective-papers": BANNER_ANIMATIONS,
  "publications.hero.aprf-bulletin": BANNER_ANIMATIONS,
  "publications.hero.study-reports": BANNER_ANIMATIONS,
  "publications.hero.perspectives": BANNER_ANIMATIONS,
  "publications.hero.updates": BANNER_ANIMATIONS,
  "research.economic.hero": BANNER_ANIMATIONS,
  "research.social.hero": BANNER_ANIMATIONS,
  "research.environmental.hero": BANNER_ANIMATIONS,
  "projects.ongoing.hero": BANNER_ANIMATIONS,
  "projects.completed.hero": BANNER_ANIMATIONS,
};

/** The presets a place offers, or null when its image cannot be animated. */
export const animationsFor = (slot: ImageSlotId): readonly ImageAnimationId[] | null => SLOT_ANIMATIONS[slot] ?? null;

/** The value for data-img-anim: undefined (no attribute) when the image stays still. */
export const animAttr = (animation?: ImageAnimationId | string | null) => (animation && animation !== "none" ? animation : undefined);

export const defaultAnimation = (slot: ImageSlotId): ImageAnimationId => SLOT_ANIMATIONS[slot]?.[0] ?? "none";

/** An image ready to show: a chosen upload, or the default (customised: false). */
export type SlotImage = {
  src: string;
  alt: string | null;
  width: number | null;
  height: number | null;
  customised: boolean;
  /** how the image is animated (the admin's choice, or the place's default) */
  animation: ImageAnimationId;
};
