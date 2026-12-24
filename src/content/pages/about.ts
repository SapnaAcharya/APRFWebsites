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
    /* the official About Us description, shown under the heading */
    description:
      "APRF is an independent, non-partisan think tank committed to bridging empirical research and actionable policymaking across economic, social, and environmental domains. Driven by evidence, innovation, and integrity, we equip policymakers, development practitioners, businesses, and community leaders with context-specific solutions to advance sustainable development in Nepal and beyond. Learn more about who we are, what we do, our vision and mission, guiding principles, core values, advisory board, team of experts, and leadership shaping result-oriented public policy.",
    zones: [
      { label: "What drives us", items: ["Evidence", "Innovation", "Sustainability"] },
      { label: "How we work", items: ["Applied research", "Expert consulting", "Policy dialogues"] },
      { label: "Who we empower", items: ["Decision-makers", "Community leaders", "Institutions"] },
    ],
    readMore: "Read our full introduction",
  },
  /* The Executive Director's message (official text). Shown on the About page
     right after "Who we are"; *text* in the heading = accent colour. */
  message: {
    heading: "MESSAGE FROM THE *EXECUTIVE DIRECTOR*",
    /* the large quote above the letter (a sentence of the message itself;
       shown or hidden in Admin → About Us → Executive Director's message) */
    quote:
      "We believe effective policies must be grounded in robust analysis, shaped by forward-thinking innovation, and measured by their long-term public value.",
    paragraphs: [
      "Welcome to the Apex Policy Research Foundation (APRF).",
      "APRF was established in 2024 in response to a growing need to bridge academic research and real-world policymaking. To advance this mission, we joined a group of economists, social scientists, and environmental experts who shared a common conviction that complex development challenges require an integrated approach to policy design. Registered as an independent think tank in Kathmandu, Nepal, we set out to shift public discourse away from ideological assumptions and toward verifiable empirical evidence.",
      "Today, rapid economic shifts, profound social changes, and urgent environmental pressures call for credible, actionable insights. We believe effective policies must be grounded in robust analysis, shaped by forward-thinking innovation, and measured by their long-term public value. While our research is anchored in Nepal’s realities, we connect global trends with local contexts to drive meaningful transformation both at home and abroad.",
      "On behalf of our team, we invite policymakers, scholars, business leaders, development partners, and community changemakers to collaborate with us. Through inclusive dialogue and informed decision-making, we can build public policy frameworks for a more sustainable, equitable, and prosperous future.",
    ],
    name: "KP PRASAI",
    role: "Executive Director",
    organisation: "Apex Policy Research Foundation",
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
