/*
 * Short wording on the About overview page that is not part of the
 * "about.*" SiteContent rows (Admin → About content): buttons, scroll
 * cues, diagram captions and link texts. Every default below is the
 * wording the page already used, copied word for word. Edits are saved
 * as SiteContent rows under "page.about.*" (Admin → Page wording → About);
 * with no row, the default here is shown.
 *
 * Drawing labels inside the pictures (APRF, Nepal, VISION, ...) stay in
 * code with the drawings.
 */

export const ABOUT_TEXT_PREFIX = "page.about";

export const aboutText = {
  hero: {
    researchButton: "Explore our research",
    missionButton: "Our mission",
    clauses: [
      { lead: "APRF stands on", term: "core pillars," },
      { lead: "guided by", term: "its values," },
      { lead: "delivering", term: "key objectives," },
      { lead: "toward", term: "its vision." },
    ],
    missionVisionButton: "Our mission and vision",
    storyButton: "Explore the story",
    partnerButton: "Partner with us",
    cueStart: "Scroll to read our story",
    cueBuilding: "Keep scrolling to build APRF",
    cueDone: "Scroll on to explore each part",
    buildingCaption:
      "Built on *core pillars*, guided by *our values*, delivering *key objectives*, on the road to our *vision*.",
  },
  intro: {
    leftBank: "Rigorous empirical analysis",
    rightBank: "Real-world application",
    bridgeSentence: "APRF bridges rigorous empirical analysis and real-world application.",
    zones: [
      { label: "What drives us", items: ["Evidence", "Innovation", "Sustainability"] },
      { label: "How we work", items: ["Applied research", "Expert consulting", "Policy dialogues"] },
      { label: "Who we empower", items: ["Decision-makers", "Community leaders", "Institutions"] },
    ],
    readMore: "Read our full introduction",
  },
  mission: {
    startCaption: "Setting out from our mission",
    endCaption: "Arriving at our vision",
    link: "leads to",
  },
  values: {
    hint: "Pick a value on the compass to explore it.",
  },
  objectives: {
    hint: "Point to an objective",
    readMore: "Read the full description of each objective",
  },
  people: {
    boardLink: "View the Advisory Board",
    guides: "guides",
    teamDomains: ["Economic", "Social", "Environmental"],
    teamLink: "Meet the Team of Experts",
    delivers: "delivers",
  },
  story: {
    step: "Step",
    // in the order of the story: mission, vision, pillars, values, objectives
    steps: [
      { name: "Mission", role: "Our path" },
      { name: "Vision", role: "Where it leads" },
      { name: "Pillars", role: "What we stand on" },
      { name: "Values", role: "What guides us" },
      { name: "Objectives", role: "What we do" },
    ],
  },
  pillarsPage: {
    tagline: "RESEARCH · POLICY · IMPACT",
    sloganLine1: "Better Policy.",
    sloganLine2: "Better Future.",
    learnMore: "Learn More",
    numberLabel: "CORE PILLAR",
    close: "Close",
  },
  valuesPage: {
    tagline: "Research · Policy · Impact",
    numberLabel: "VALUE",
    commitments: "Our Commitments",
    hint: "Select any value to explore its guiding principle",
  },
  objectivesPage: {
    numberLabel: "OBJECTIVE",
    hint: "Select an objective to explore",
    sloganLine1: "Research Today.",
    sloganLine2: "A Better Tomorrow.",
  },
  team: {
    label: "About APRF",
    title: "Team of Experts",
    description: "Meet APRF's multidisciplinary research and policy experts.",
    empty: "Profiles will be added here when APRF confirms the information.",
    expertise: "Expertise",
  },
  advisory: {
    label: "About APRF",
    title: "Advisory Board",
    description: "Meet the people who provide strategic guidance to APRF.",
    empty: "Profiles will be added here when APRF confirms the information.",
    expertise: "Expertise",
  },
};

export type AboutText = typeof aboutText;
