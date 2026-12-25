/*
 * Homepage wording that sits in its graphics and small labels (copied word
 * for word from the components). The main homepage text (hero heading,
 * section headings, About text, vision and mission, collaboration text) is
 * stored as SiteContent "home.*"; this is the rest, plus where the buttons
 * go. Both are edited in Admin → Homepage, in each section's card. Saved
 * edits are stored as SiteContent
 * "page.home.<path>" and replace these.
 * Lists keep their length: each item is one place in a drawing.
 * Text markers: *text* = bold or accent.
 */
export const HOME_TEXT_PREFIX = "page.home";

/*
 * The mission milestones on the climb and the vision tags at the summit are
 * lists of any length (Admin → Homepage → Vision and mission, one per line;
 * stored as SiteContent "home.visionMission.missionSteps" / ".visionTags").
 * These are the wording used until an admin changes them.
 */
export const DEFAULT_MISSION_STEPS = ["Evidence-based", "Innovative policy research", "Sustainable development", "Nepal & beyond"];
export const DEFAULT_VISION_TAGS = ["Premier center", "Evidence-based policy innovation", "Sustainable impact", "Nepal & globally"];

export const homeText = {
  chapters: {
    navLabel: "Homepage sections",
    /* In page order: overview, about, research, vision & mission, collaborate */
    labels: ["Overview", "About", "Research", "Vision & Mission", "Collaborate"],
  },
  hero: {
    // Legacy editable wording is retained so existing saved edits seed the
    // new illustration settings when they are first opened or saved.
    flowTitle: "From evidence to impact",
    flowDescription: "Research: Uncovering Ground Realities, Policy: Shaping Actionable Solutions and Impact: Creating Measurable Change.",
    flow: [
      { title: "Research", caption: "Uncovering Ground Realities" },
      { title: "Policy", caption: "Shaping Actionable Solutions" },
      { title: "Impact", caption: "Creating Measurable Change" },
    ],
    locationLead: "Based in",
    location: "Kathmandu, Nepal",
    scrollCue: "Scroll to explore",
    /* where the two hero buttons go: a page (/about), a section (#collaborate),
       a web address (https://…) or mailto:… */
    primaryButtonGoesTo: "/policy-research",
    secondaryButtonGoesTo: "/about",
  },
  about: {
    imageIndex: "APRF / 01",
    readMoreGoesTo: "/about",
    lead: "An *independent, research-driven think tank*.",
    diagramDescription:
      "Economic, social and environmental challenges flow into APRF, which turns rigorous analysis into real-world application for decision-makers, community leaders and institutions in Nepal and beyond.",
    challengesHeading: "CHALLENGES",
    challengesTitle: "Challenges",
    challenges: ["Economic", "Social", "Environmental"],
    hub: "APRF",
    hubCaption: "analysis → application",
    empowerHeading: "WE EMPOWER",
    empowerTitle: "We empower",
    empower: ["Decision-makers", "Community leaders", "Institutions"],
    where: "in Nepal and beyond",
    readMore: "Read the full statement",
  },
  research: {
    cardLink: "Explore Research",
    diagramDescription:
      "Economic, social and environmental policy research, joined by one shared purpose: a sustainable future for Nepal",
    domains: ["Economic", "Social", "Environmental"],
    sharedPurpose: "Shared purpose",
    sharedGoal: "A sustainable future for Nepal",
    closing: "Connecting research, policy, and development perspectives for a sustainable future.",
  },
  visionMission: {
    missionKicker: "OUR MISSION · THE PATH",
    visionKicker: "OUR VISION · THE DESTINATION",
    readStatement: "Read the statement",
    missionLink: "Read our mission",
    visionLink: "Read our vision",
    progressMission: "Mission",
    progressVision: "Vision",
  },
  collaborate: {
    question: "How would you like to work with APRF?",
    you: "You",
    hub: "APRF",
    ways: [
      {
        label: "Commission research",
        text: "Work with APRF on applied research that brings evidence to your policy question.",
        outcome: "Evidence",
        cta: "Discuss a research project",
        goesTo: "/contact",
      },
      {
        label: "Policy consulting",
        text: "Draw on APRF's high-level expert consulting for a policy challenge you face.",
        outcome: "Expert advice",
        cta: "Request consulting",
        goesTo: "/contact",
      },
      {
        label: "Join a dialogue",
        text: "Take part in APRF's collaborative policy dialogues and share your perspective.",
        outcome: "Shared ideas",
        cta: "Join the conversation",
        goesTo: "/contact",
      },
      {
        label: "Partner with us",
        text: "Build a lasting partnership towards impactful, sustainable policy.",
        outcome: "Lasting impact",
        cta: "Become a partner",
        goesTo: "/contact",
      },
    ],
  },
};

export type HomeText = typeof homeText;
