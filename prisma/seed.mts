/**
 * Seeds the database with the first admin account, the existing About
 * content (core pillars, institutional values, key objectives) and the
 * homepage text (hero, About preview, How APRF works, pillars, research
 * heading, vision and mission, collaboration), the site details (contact
 * details, tagline, footer) and the About pages' wording.
 *
 * Run with: npm run db:seed
 *
 * - Safe to run more than once: it only adds rows that are missing (by key)
 *   and never changes existing rows or an existing admin, so edits made in
 *   the admin dashboard are never overwritten. To restore the original
 *   wording, edit or delete the row first.
 * - All text below is copied word for word from the current static
 *   components (src/components/about/ and src/components/home/), as listed
 *   in CONTENT_INVENTORY.md. Do not invent content here. APRF should
 *   confirm the wording before it is treated as official.
 * - Homepage research-card wording below is copied from the current homepage.
 *   Other research page content remains in its existing page-specific files.
 * - No events, publications, projects or team members are seeded: add real
 *   APRF records through the admin dashboard.
 * - Text markers: *text* = accent colour, \n = line break.
 */
import { config } from "dotenv";
import { stat } from "node:fs/promises";
import { readdirSync } from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";
import { economicAreas } from "../src/components/policy-research/economic/economicAreas.ts";
import { socialAreas } from "../src/components/policy-research/social/socialAreas.ts";
import { environmentalAreas } from "../src/components/policy-research/environmental/environmentalAreas.ts";

config({ path: [".env.local", ".env"], quiet: true });

// Use Turso when TURSO_* are set (same rule as src/app/lib/prisma.ts), else the local file.
const unquote = (v?: string) => (v ?? "").trim().replace(/^["']+|["']+$/g, "").trim();
const tursoUrl = unquote(process.env.TURSO_DATABASE_URL);
const tursoToken = unquote(process.env.TURSO_AUTH_TOKEN);
const prisma =
  tursoUrl && tursoToken
    ? new PrismaClient({ adapter: new PrismaLibSQL({ url: tursoUrl, authToken: tursoToken }) })
    : new PrismaClient();
console.log(tursoUrl && tursoToken ? `Seeding Turso: ${tursoUrl}` : "Seeding local database");

const pillars = [
  {
    key: "evidence",
    title: "Evidence",
    subtitle: "Building policy on credible research.",
    description:
      "Conducting rigorous, applied research to inform public policy and drive actionable solutions.",
    detail:
      "APRF places credible evidence at the foundation of policy development. Through rigorous research, careful analysis and reliable information, we aim to support informed public policy decisions and practical solutions.",
    homeTagline: "The roots",
    color: "blue",
    focusPoints: ["Rigorous research", "Applied analysis", "Informed public policy"],
  },
  {
    key: "innovation",
    title: "Innovation",
    subtitle: "Turning ideas into impactful solutions.",
    description:
      "Cultivating forward-thinking approaches to solve traditional and emerging policy bottlenecks.",
    detail:
      "APRF encourages forward-thinking ideas and innovative approaches to address complex policy challenges. We seek to connect research insights with practical solutions that respond to emerging development needs.",
    homeTagline: "Trunk & branches",
    color: "pink",
    focusPoints: ["Forward-thinking ideas", "New approaches", "Practical solutions"],
  },
  {
    key: "sustainability",
    title: "Sustainability",
    subtitle: "Creating lasting positive change.",
    description:
      "Advancing long-term impact by prioritizing policies that balance economic growth with environmental resilience and social well-being.",
    detail:
      "APRF supports a development approach that considers long-term economic, social and environmental well-being. Our focus is on ideas and policies that can contribute to lasting positive change.",
    homeTagline: "The canopy",
    color: "green",
    focusPoints: ["Long-term development", "Social well-being", "Environmental balance"],
  },
];

const values = [
  {
    key: "integrity",
    title: "Integrity",
    subtitle: "Trust and Transparency",
    description:
      "We champion institutional trust through transparent methodologies, verified sources, and completely independent analysis.",
    commitments: [
      "Transparent research processes",
      "Evidence-based recommendations",
      "Independent and unbiased analysis",
    ],
    color: "blue",
  },
  {
    key: "excellence",
    title: "Excellence",
    subtitle: "High-quality research and analysis",
    description:
      "We persistently pursue the highest quality in our research, analysis, and outputs, setting a benchmark for policy transformation and institutional impact.",
    color: "purple",
  },
  {
    key: "collaboration",
    title: "Collaboration",
    subtitle: "Working together for greater impact",
    description:
      "We believe the best policies are co-created, actively uniting diverse experts, policymakers, and communities to build shared solutions.",
    color: "rose",
  },
  {
    key: "non-partisanship",
    title: "Non-Partisanship",
    subtitle: "Evidence over politics",
    description:
      "We maintain absolute independence. Our work relies entirely on rigorous evidence and objective analysis to deliver trusted insights.",
    color: "teal",
  },
  {
    key: "global-perspective",
    title: "Global Perspective",
    subtitle: "Local solutions, global insights",
    description:
      "We ground our research deeply in Nepal's unique realities while drawing on international benchmarks to adapt the world's best policy practices.",
    color: "green",
  },
];

const objectives = [
  {
    key: "policy-research",
    title: "Policy Research",
    description: "In-depth research for better policies.",
    detail:
      "Conducting comprehensive and innovative research projects to analyze existing policies, identify structural gaps, and recommend solutions to influence economic, social, and environmental policy decisions. The foundation also facilitates policy formulation through stakeholder engagement and actionable implementation strategies.",
    color: "blue",
  },
  {
    key: "market-research",
    title: "Market Research",
    description: "Understanding markets for informed decisions.",
    detail:
      "Delivering valuable market insight to businesses and organizations by analyzing market trends, consumer behavior, and competitive dynamics to assist in strategic operational decision-making.",
    color: "purple",
  },
  {
    key: "consulting-services",
    title: "Consulting Services",
    description: "Expert guidance for policy and development.",
    detail:
      "Offering specialist consulting to government and non-government agencies. This encompasses preparing long/short term plan and policy, conducting quality research, reviewing organizational documentation, executing monitoring and evaluation systems and designing execution roadmaps/guidelines.",
    color: "rose",
  },
  {
    key: "capacity-development",
    title: "Capacity Development",
    description: "Empowering people with knowledge and skills.",
    detail:
      "Designing and hosting training programs to upgrade the knowledge and skills of individuals and organizations in thematic areas related to policy research; specifically targeting economic, environmental and social policy dynamics.",
    color: "green",
  },
  {
    key: "policy-discourse",
    title: "Policy Discourse",
    description: "Facilitating meaningful dialogue and debate.",
    detail:
      "Organizing collaborative forums including conferences, seminars, workshops and round-table discussions to unite policymakers, domain experts and public stakeholders to actively debate and resolve critical policy issues.",
    color: "teal",
  },
  {
    key: "research-publications",
    title: "Research and Publications",
    description: "Sharing knowledge for a better tomorrow.",
    detail:
      "Producing and widely disseminating research reports, articles, policy briefs, annual report, bulletin that actively shape public and academic discourse.",
    color: "gold",
  },
  {
    key: "collaboration-partnerships",
    title: "Collaboration and Partnerships",
    description: "Building strong networks for greater impact.",
    detail:
      "Working in synergy with academic institutions, government agencies, research organizations and industry experts to champion interdisciplinary policy innovation.",
    color: "indigo",
  },
];

// Homepage text blocks. Button and link targets stay in code; only the
// wording is stored here.
const homeContent: { key: string; title: string; content: string }[] = [
  // Hero
  { key: "home.hero.eyebrow", title: "Hero: eyebrow", content: "APEX POLICY RESEARCH FOUNDATION" },
  { key: "home.hero.heading", title: "Hero: heading", content: "Building Evidence for a\n*Sustainable* Nepal." },
  {
    key: "home.hero.description",
    title: "Hero: description",
    content:
      "Advancing informed policy, meaningful innovation and sustainable development through independent research and evidence-based insights.",
  },
  { key: "home.hero.primaryAction", title: "Hero: main button (goes to Policy Research)", content: "Explore Our Research" },
  { key: "home.hero.secondaryAction", title: "Hero: second button (goes to About)", content: "Discover APRF" },

  // About preview
  { key: "home.about.label", title: "About preview: label", content: "ABOUT APRF" },
  { key: "home.about.heading", title: "About preview: heading", content: "Research that connects\n*knowledge with action.*" },
  {
    key: "home.about.body",
    title: "About preview: full statement (paragraphs separated by a blank line)",
    content:
      "The Apex Policy Research Foundation (APRF) is an independent, research-driven think tank committed to resolving the most pressing economic, social, and environmental challenges facing the world. By bridging the critical gap between rigorous empirical analysis and real-world application, we empower decision-makers, community leaders, and institutions in Nepal and beyond with the evidence-based research and actionable insights to shape innovative policies.\n\nOur work is driven by a core commitment to evidence, innovation, and sustainability. APRF adopts an interdisciplinary approach that combines applied research, high-level expert consulting, and collaborative policy dialogues to formulate impactful policies.",
  },
  { key: "home.about.imageAlt", title: "About preview: image description (for screen readers)", content: "APRF research and policy dialogue" },
  { key: "home.about.imageCaptionLabel", title: "About preview: image caption label", content: "NEPAL" },
  { key: "home.about.imageCaption", title: "About preview: image caption", content: "Research for a better tomorrow." },
  { key: "home.about.link", title: "About preview: link (goes to About)", content: "Learn more about APRF" },

  // How APRF works (the steps themselves are in the HomeStep table)
  { key: "home.howWeWork.heading", title: "How APRF works: heading", content: "How APRF works" },
  { key: "home.howWeWork.caption", title: "How APRF works: caption", content: "An interdisciplinary approach" },

  // Foundation pillars (the pillars themselves are in the CorePillar table)
  { key: "home.foundation.label", title: "Pillars: label", content: "OUR FOUNDATION" },
  { key: "home.foundation.heading", title: "Pillars: heading", content: "What guides *our work?*" },

  // Research domains section heading (domains are not seeded yet)
  { key: "home.research.label", title: "Research domains: label", content: "OUR RESEARCH DOMAINS" },
  { key: "home.research.heading", title: "Research domains: heading", content: "Three Areas. *One Shared Purpose.*" },
  {
    key: "home.research.introduction",
    title: "Research domains: introduction",
    content:
      "Explore the interconnected research domains through which APRF examines policy challenges, generates insights, and contributes to development discussions.",
  },

  // Vision and mission (official statements, keep word for word)
  { key: "home.visionMission.label", title: "Vision & mission: label", content: "VISION & MISSION" },
  { key: "home.visionMission.heading", title: "Vision & mission: heading", content: "From mission *to vision.*" },
  {
    key: "home.visionMission.missionSteps",
    title: "Mission climb: milestones (one per line)",
    content: JSON.stringify(["Evidence-based", "Innovative policy research", "Sustainable development", "Nepal & beyond"]),
  },
  {
    key: "home.visionMission.visionTags",
    title: "Vision summit: tags (one per line)",
    content: JSON.stringify(["Premier center", "Evidence-based policy innovation", "Sustainable impact", "Nepal & globally"]),
  },
  {
    key: "home.vision",
    title: "Vision (official statement)",
    content:
      "To be the premier center for evidence-based policy innovation, driving sustainable impact both in Nepal and globally.",
  },
  {
    key: "home.mission",
    title: "Mission (official statement)",
    content:
      "Fostering sustainable development in Nepal and beyond through evidence-based, innovative policy research.",
  },

  // Collaboration
  { key: "home.collaborate.label", title: "Collaborate: label", content: "COLLABORATE WITH APRF" },
  {
    key: "home.collaborate.statements",
    title: "Collaborate: closing statements (one per line)",
    content: JSON.stringify(["Better evidence.", "Better policies.", "*A better future.*"]),
  },
  {
    key: "home.collaborate.introduction",
    title: "Collaborate: introduction",
    content:
      "APRF welcomes collaborations with researchers, institutions, fellows, and interns who share our commitment to evidence-based policymaking. Pursue opportunities for research partnerships, visiting fellowships, internships, and careers contributing to sustainable development in Nepal and beyond.",
  },
];

// Homepage "How APRF works" steps. key matches the step icon in code.
const homeSteps = [
  { key: "research", title: "Applied research" },
  { key: "consulting", title: "High-level expert consulting" },
  { key: "dialogue", title: "Collaborative policy dialogues" },
  { key: "policy", title: "Impactful policies" },
];

// Homepage research card copy and topics, copied from
// src/components/home/ResearchDomains.tsx. The domain order and image paths
// match the current homepage.
const researchDomains = [
  {
    slug: "economic",
    title: "Economic Policy Research",
    description:
      "Exploring economic challenges, opportunities, and policy choices that influence Nepal's development.",
    image: "/images/research/economic-policy.webp",
    // [title, artKey]: artKey links an area to its illustrations
    // (src/components/policy-research/areaRegistry.ts)
    areas: [
      ["Fiscal & Monetary Policy", "fiscal-monetary"],
      ["Industrial, Investment & Trade Policy", "industry-trade"],
      ["Labor, Employment & Migration Policy", "labor-migration"],
      ["Digital Economy & Innovation Policy", "digital-economy"],
      ["Fiscal Federalism", "fiscal-federalism"],
    ],
  },
  {
    slug: "social",
    title: "Social Policy Research",
    description:
      "Examining social challenges and policy priorities that contribute to inclusive and equitable development.",
    image: "/images/research/social-policy.webp",
    areas: [
      ["Education Policy", "education"],
      ["Healthcare Policy", "healthcare"],
      ["Water and Sanitation Policy", "water-sanitation"],
    ],
  },
  {
    slug: "environmental",
    title: "Environmental Policy Research",
    description:
      "Exploring environmental challenges and sustainable approaches for Nepal's long-term development.",
    image: "/images/research/environmental-policy.webp",
    areas: [
      ["Climate Action", "climate-action"],
      ["Green Economy", "green-economy"],
      ["Pollution Control and Waste Management", "pollution-waste"],
    ],
  },
];

// Approved page copy copied from the three Policy Research area data files.
// The seed only fills empty fields, so an admin's saved wording is preserved.
const researchAreaDefaults = {
  economic: economicAreas.map((area) => ({ description: area.description, summary: null, focus: [] as string[] })),
  social: socialAreas.map((area) => ({ description: area.description, summary: null, focus: area.focus.map((point) => point.text) })),
  environmental: environmentalAreas.map((area) => ({ description: area.expandedDescription, summary: area.shortDescription, focus: area.focus.map((point) => point.text) })),
};

// Existing homepage photos are registered in the gallery as built-in assets,
// so admins can choose them without uploading duplicate copies.
const builtInHomepageImages = [
  { path: "/images/hero/hero.webp", altText: "Terraced hillsides and a village below the Himalaya at dawn" },
  { path: "/images/hero/about/intro.jpg", altText: "Terraced river valley in the Nepal hills at sunrise" },
  { path: "/images/research/economic-policy.webp", altText: "Kathmandu city below the snow-capped Himalaya" },
  { path: "/images/research/social-policy.webp", altText: "Schoolgirls in uniform writing in their notebooks in a classroom" },
  { path: "/images/research/environmental-policy.webp", altText: "A clear mountain river running through a forested gorge" },
  // the photos used as page banners (each page's default picture)
  { path: "/images/contact/contact-hero.opt.webp", altText: "A team working together around a table with laptops" },
  { path: "/images/events/upcoming-events-hero.opt.webp", altText: "A microphone in front of an audience at a conference" },
  { path: "/images/events/past-events-hero.opt.webp", altText: "A microphone in front of an audience at a conference" },
  { path: "/images/publication/hero/library.opt.webp", altText: "Kathmandu city below the snow-capped Himalaya" },
  { path: "/images/publication/hero/research.opt.webp", altText: "Schoolgirls in uniform writing in their notebooks in a classroom" },
  { path: "/images/publication/hero/policy.opt.webp", altText: "Terraced hillsides and a river valley in the Nepal hills at sunrise" },
  { path: "/images/publication/hero/perspectives.opt.webp", altText: "A clear mountain river running through a forested gorge" },
  { path: "/images/publication/hero/updates.opt.webp", altText: "Green hills and a valley town with the Himalaya in the distance" },
  { path: "/images/policy-research/economic/economic-hero.webp", altText: "Kathmandu city below the snow-capped Himalaya" },
  { path: "/images/policy-research/social/social-hero.webp", altText: "Schoolgirls in uniform writing in their notebooks in a classroom" },
  { path: "/images/policy-research/environmental/environmental-hero.webp", altText: "A clear mountain river running through a forested gorge" },
  // the site's drawn icons, exported as files (public/images/illustrations)
  ...["", "screens"].flatMap((sub) =>
    readdirSync(path.join(process.cwd(), "public", "images", "illustrations", sub))
      .filter((f) => /\.(svg|webp)$/.test(f))
      .sort()
      .map((f) => ({
        path: `/images/illustrations/${sub ? sub + "/" : ""}${f}`,
        altText: `APRF ${f.replace(/\.(svg|webp)$/, "").replace(/-/g, " ")} ${sub ? "illustration" : "icon"}`,
      })),
  ),
];

// Contact details and organisation wording shown on every page (top bar,
// footer, contact page). From src/components/layout/ and ContactInformation.tsx.
const siteContent: { key: string; title: string; content: string }[] = [
  { key: "site.contact.address", title: "Address", content: "Shantinagar, Kathmandu, Nepal" },
  { key: "site.contact.phone", title: "Phone", content: "+977 – 1 – 4516444" },
  { key: "site.contact.email", title: "Email", content: "info@aprfnepal.org" },
  { key: "site.contact.website", title: "Website", content: "www.aprfnepal.org" },
  { key: "site.brand.name", title: "Organisation name (footer)", content: "Apex Policy Research Foundation" },
  { key: "site.brand.tagline", title: "Tagline (top bar and footer)", content: "Evidence. Innovation. Sustainability." },
  { key: "site.brand.description", title: "Short description (footer)", content: "Advancing research, informed policy and sustainable development." },
  { key: "site.brand.copyright", title: "Copyright line (footer)", content: "© 2026 Apex Policy Research Foundation. All rights reserved." },
];

// About page wording (src/components/about-story/) and the older About
// sub-pages (src/components/about/). The vision and mission statements are
// not repeated here: every page uses home.vision and home.mission.
const aboutContent: { key: string; title: string; content: string }[] = [
  // /about banner
  { key: "about.hero.label", title: "Label", content: "About APRF" },
  { key: "about.hero.heading", title: "Heading", content: "Bridging research *and real-world policy.*" },
  {
    key: "about.hero.introduction",
    title: "Introduction",
    content:
      "The Apex Policy Research Foundation (APRF) is an independent, research-driven think tank committed to resolving the most pressing economic, social, and environmental challenges facing the world.",
  },
  { key: "about.hero.summaryLabel", title: "Label above the summary sentence", content: "APRF at a glance" },

  // Who we are
  { key: "about.intro.label", title: "Label", content: "Who we are" },
  { key: "about.intro.heading", title: "Heading", content: "The bridge between *research and policy.*" },
  { key: "about.intro.badges", title: "Badges", content: JSON.stringify(["Independent", "Research-driven", "Interdisciplinary"]) },
  {
    key: "about.intro.fullText",
    title: "Full introduction (Read more)",
    content:
      "The Apex Policy Research Foundation (APRF) is an independent, research-driven think tank committed to resolving the most pressing economic, social, and environmental challenges facing the world. By bridging the critical gap between rigorous empirical analysis and real-world application, we empower decision-makers, community leaders, and institutions in Nepal and beyond with the evidence-based research and actionable insights to shape innovative policies.\n\n" +
      "Our work is driven by a core commitment to evidence, innovation, and sustainability. APRF adopts an interdisciplinary approach that combines applied research, high-level expert consulting, and collaborative policy dialogues to formulate impactful policies.",
  },
  { key: "about.intro.challengesLabel", title: "Challenges: label", content: "The challenges we tackle" },
  { key: "about.intro.challengesHeading", title: "Challenges: heading", content: "Where the challenges *meet.*" },
  {
    key: "about.intro.challengesQuote",
    title: "Challenges: quoted line",
    content: "Resolving the most pressing economic, social, and environmental challenges facing the world.",
  },

  // Mission and vision road
  { key: "about.missionRoad.heading", title: "Heading", content: "The road to *our vision.*" },
  { key: "about.missionRoad.introduction", title: "Introduction", content: "Our mission is the path we walk every day; our vision is where it leads." },
  { key: "about.missionRoad.missionLabel", title: "Label above the mission", content: "Our mission · where the road begins" },
  { key: "about.missionRoad.visionLabel", title: "Label above the vision", content: "Our vision · where the road leads" },

  // Pillars, values, objectives sections
  { key: "about.pillars.heading", title: "Heading", content: "Research for a *better tomorrow.*" },
  { key: "about.pillars.introduction", title: "Introduction", content: "Guided by three interconnected pillars that drive our mission." },
  { key: "about.values.heading", title: "Heading", content: "The principles *that guide us.*" },
  {
    key: "about.values.introduction",
    title: "Introduction",
    content: "Five core values shape our institutional identity, guide our work, and strengthen our commitment to meaningful impact.",
  },
  { key: "about.objectives.heading", title: "Heading", content: "Seven pathways *for lasting impact.*" },
  {
    key: "about.objectives.introduction",
    title: "Introduction",
    content: "Through our key objectives, APRF advances evidence-based research and policy solutions.",
  },
  { key: "about.objectives.hubTitle", title: "Centre of the diagram", content: "APRF’s objectives" },

  // Our people
  { key: "about.people.label", title: "Label", content: "Our people" },
  { key: "about.people.heading", title: "Heading", content: "The people behind *APRF's work.*" },
  {
    key: "about.people.introduction",
    title: "Introduction",
    content:
      "Strategic guidance from our Advisory Board and interdisciplinary expertise from our Team of Experts shape everything APRF delivers.",
  },
  { key: "about.people.boardLabel", title: "Advisory Board card: label", content: "Governance" },
  { key: "about.people.boardTitle", title: "Advisory Board card: title", content: "Advisory Board" },
  { key: "about.people.boardText", title: "Advisory Board card: text", content: "Strategic guidance to strengthen APRF's mission and impact." },
  { key: "about.people.teamLabel", title: "Team card: label", content: "Research team" },
  { key: "about.people.teamTitle", title: "Team card: title", content: "Team of Experts" },
  { key: "about.people.teamText", title: "Team card: text", content: "Interdisciplinary expertise to support informed policy development." },
  { key: "about.people.resultLabel", title: "Result card: label", content: "The result" },
  { key: "about.people.resultTitle", title: "Result card: title", content: "APRF's work" },
  { key: "about.people.resultText", title: "Result card: text", content: "Evidence-based research and policy solutions in Nepal and beyond." },

  // Closing
  { key: "about.finale.label", title: "Label", content: "Where the road leads" },
  { key: "about.finale.heading", title: "Heading", content: "Join us on the road to *our vision.*" },
  { key: "about.finale.lead", title: "Line under the heading", content: "Choose where to go next." },
  { key: "about.finale.researchTitle", title: "Research link: title", content: "Explore our research" },
  { key: "about.finale.researchText", title: "Research link: text", content: "Economic, social and environmental policy." },
  { key: "about.finale.publicationsTitle", title: "Publications link: title", content: "Read our publications" },
  { key: "about.finale.publicationsText", title: "Publications link: text", content: "Reports, briefs, articles and more." },
  { key: "about.finale.contactTitle", title: "Partner link: title", content: "Partner with us" },
  { key: "about.finale.contactText", title: "Partner link: text", content: "Collaborate on research and policy." },

  // /about/vision
  { key: "about.visionPage.eyebrow", title: "Label", content: "OUR PURPOSE" },
  { key: "about.visionPage.heading", title: "Heading", content: "Our *Vision*" },
  { key: "about.visionPage.introduction", title: "Introduction", content: "A clear direction for research, policy innovation and sustainable development." },
  { key: "about.visionPage.cardLabel", title: "Label above the vision", content: "THE VISION OF APRF" },
  {
    key: "about.visionPage.supporting",
    title: "Text under the vision",
    content: "Research, knowledge and innovative policy thinking can help shape a more informed and sustainable future.",
  },
  { key: "about.visionPage.visualLabel", title: "Picture: label", content: "NEPAL & BEYOND" },
  { key: "about.visionPage.visualCaption", title: "Picture: caption", content: "Local insight. Global perspective." },
  { key: "about.visionPage.visualTag", title: "Picture: tag", content: "Sustainable impact" },
  { key: "about.visionPage.impactLabel", title: "Aspirations: label", content: "OUR ASPIRATION" },
  { key: "about.visionPage.impactHeading", title: "Aspirations: heading", content: "A vision for lasting impact" },
  { key: "about.visionPage.impact1Title", title: "Aspiration 1: title", content: "Informed Policies" },
  { key: "about.visionPage.impact1Text", title: "Aspiration 1: text", content: "Better decisions for a more prosperous Nepal." },
  { key: "about.visionPage.impact2Title", title: "Aspiration 2: title", content: "Empowered Communities" },
  { key: "about.visionPage.impact2Text", title: "Aspiration 2: text", content: "Inclusive growth and improved social well-being." },
  { key: "about.visionPage.impact3Title", title: "Aspiration 3: title", content: "Sustainable Planet" },
  { key: "about.visionPage.impact3Text", title: "Aspiration 3: text", content: "A greener and more resilient future." },

  // /about/mission (the three commitments also label the About road)
  { key: "about.missionPage.eyebrow", title: "Label", content: "OUR COMMITMENT" },
  { key: "about.missionPage.heading", title: "Heading", content: "Our *Mission*" },
  {
    key: "about.missionPage.introduction",
    title: "Introduction",
    content: "Turning research and knowledge into meaningful contributions to policy and development.",
  },
  { key: "about.missionPage.cardLabel", title: "Label above the mission", content: "THE MISSION OF APRF" },
  {
    key: "about.missionPage.supporting",
    title: "Text under the mission",
    content:
      "Our mission brings together credible research and innovative thinking to contribute to sustainable development and informed policy.",
  },
  { key: "about.missionPage.link", title: "Link to the commitments", content: "Explore our approach" },
  { key: "about.missionPage.visualLabel", title: "Picture: label", content: "APRF · RESEARCH · POLICY · IMPACT" },
  { key: "about.missionPage.visualCaption", title: "Picture: caption", content: "Ideas into meaningful action." },
  { key: "about.missionPage.principlesLabel", title: "Commitments: label", content: "HOW WE PURSUE OUR MISSION" },
  { key: "about.missionPage.principlesHeading", title: "Commitments: heading", content: "Three connected commitments" },
  { key: "about.missionPage.principle1Title", title: "Commitment 1: title", content: "Evidence-Based Research" },
  {
    key: "about.missionPage.principle1Text",
    title: "Commitment 1: text",
    content: "Using research, credible evidence and analysis to understand development challenges.",
  },
  { key: "about.missionPage.principle2Title", title: "Commitment 2: title", content: "Innovative Policy Research" },
  {
    key: "about.missionPage.principle2Text",
    title: "Commitment 2: text",
    content: "Exploring fresh ideas and practical approaches to address policy challenges.",
  },
  { key: "about.missionPage.principle3Title", title: "Commitment 3: title", content: "Sustainable Development" },
  { key: "about.missionPage.principle3Text", title: "Commitment 3: text", content: "Contributing to lasting development in Nepal and beyond." },
  { key: "about.missionPage.closing", title: "Closing line", content: "RESEARCH TODAY. A BETTER TOMORROW." },

  // /about/core-pillars, /about/values, /about/objectives
  { key: "about.pillarsPage.eyebrow", title: "Label", content: "OUR CORE PILLARS" },
  { key: "about.pillarsPage.heading", title: "Heading", content: "Research for a *Better Tomorrow*" },
  { key: "about.pillarsPage.introduction", title: "Introduction", content: "Guided by three interconnected pillars that drive our mission." },
  { key: "about.pillarsPage.focusLabel", title: "Pillar details: focus heading", content: "Our focus" },
  { key: "about.pillarsPage.closing", title: "Closing line", content: "Together, for Evidence-Based Policies and a Sustainable Future" },
  { key: "about.valuesPage.label", title: "Label", content: "Our Institutional Values" },
  { key: "about.valuesPage.heading", title: "Heading", content: "The principles that *guide us*" },
  {
    key: "about.valuesPage.introduction",
    title: "Introduction",
    content: "Five core values shape our institutional identity, guide our work, and strengthen our commitment to meaningful impact.",
  },
  { key: "about.valuesPage.detailLabel", title: "Value details: label", content: "Our Value" },
  { key: "about.valuesPage.hint", title: "Hint under the values", content: "Explore our five institutional values" },
  { key: "about.valuesPage.closingTitle", title: "Closing: title", content: "Five values. One shared commitment." },
  {
    key: "about.valuesPage.closing",
    title: "Closing: text",
    content: "Guiding our research with responsibility, independence, and a commitment to lasting impact.",
  },
  { key: "about.objectivesPage.label", title: "Label", content: "Our Key Objectives" },
  { key: "about.objectivesPage.heading", title: "Heading", content: "Seven Pathways for *Lasting Impact*" },
  {
    key: "about.objectivesPage.introduction",
    title: "Introduction",
    content: "Through our key objectives, APRF advances evidence-based research and policy solutions.",
  },
  { key: "about.objectivesPage.detailLabel", title: "Objective details: label", content: "Our Key Objectives" },
  { key: "about.objectivesPage.detailFooter", title: "Objective details: footer", content: "One of seven pathways for lasting impact" },
];

async function seedPages() {
  for (const item of [...siteContent, ...aboutContent]) {
    await prisma.siteContent.upsert({ where: { key: item.key }, update: {}, create: item });
  }
  console.log(`Site details: ${siteContent.length} text blocks. About pages: ${aboutContent.length} text blocks.`);
}

async function seedHome() {
  for (const item of homeContent) {
    await prisma.siteContent.upsert({ where: { key: item.key }, update: {}, create: item });
  }

  for (const [i, s] of homeSteps.entries()) {
    const data = { ...s, sortOrder: i + 1 };
    await prisma.homeStep.upsert({ where: { key: s.key }, update: {}, create: data });
  }

  console.log(`Homepage content: ${homeContent.length} text blocks, ${homeSteps.length} steps.`);
}

function slugifyResearchArea(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function seedResearchDomains() {
  for (const [domainIndex, item] of researchDomains.entries()) {
    const domain = await prisma.researchDomain.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        slug: item.slug,
        title: item.title,
        description: item.description,
        image: item.image,
        sortOrder: domainIndex + 1,
      },
    });

    for (const [areaIndex, [title, artKey]] of item.areas.entries()) {
      const slug = `${item.slug}-${slugifyResearchArea(title)}`;
      const defaults = researchAreaDefaults[item.slug as keyof typeof researchAreaDefaults][areaIndex];
      if (!defaults) continue;
      const existing = await prisma.researchArea.findUnique({ where: { slug }, select: { id: true, description: true, summary: true, focus: true, artKey: true } });
      const approvedCopy = {
        description: defaults.description,
        summary: defaults.summary,
        focus: JSON.stringify(defaults.focus),
      };
      if (existing) {
        await prisma.researchArea.update({
          where: { id: existing.id },
          data: {
            ...(existing.description === null ? { description: approvedCopy.description } : {}),
            ...(existing.summary === null && approvedCopy.summary !== null ? { summary: approvedCopy.summary } : {}),
            ...(existing.focus === null ? { focus: approvedCopy.focus } : {}),
            ...(existing.artKey === null ? { artKey } : {}),
          },
        });
      } else {
        await prisma.researchArea.create({ data: {
          slug,
          title,
          artKey,
          ...approvedCopy,
          domainId: domain.id,
          sortOrder: areaIndex + 1,
        } });
      }
    }
  }

  const areaCount = researchDomains.reduce((count, item) => count + item.areas.length, 0);
  console.log(`Research content: ${researchDomains.length} domains and ${areaCount} approved area records checked/backfilled.`);
}

async function seedBuiltInHomepageImages() {
  for (const image of builtInHomepageImages) {
    const relativePath = image.path.replace(/^\//, "").replaceAll("/", path.sep);
    const fileStats = await stat(path.join(process.cwd(), "public", relativePath));
    const extension = path.extname(image.path).toLowerCase();
    const mimeType = extension === ".webp" ? "image/webp" : extension === ".svg" ? "image/svg+xml" : "image/jpeg";
    const originalName = path.basename(image.path);

    await prisma.media.upsert({
      where: { path: image.path },
      update: {},
      create: {
        source: "BUILT_IN",
        fileName: `builtin-${originalName}`,
        originalName,
        path: image.path,
        mimeType,
        size: fileStats.size,
        altText: image.altText,
      },
    });
  }

  console.log(`Media gallery: ${builtInHomepageImages.length} built-in homepage images.`);
}

async function seedAdmin() {
  const name = process.env.ADMIN_NAME?.trim() || "Administrator";
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.warn("Skipped admin: set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local to create one.");
    return;
  }
  if (password.length < 12) {
    throw new Error("ADMIN_PASSWORD must be at least 12 characters.");
  }

  const existing = await prisma.admin.findUnique({ where: { email } });
  if (existing) {
    console.log("Initial admin account already exists; left unchanged.");
    return;
  }

  await prisma.admin.create({
    data: {
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: "SUPER_ADMIN",
    },
  });
  console.log("Created initial admin account.");
}

async function seedAbout() {
  for (const [i, p] of pillars.entries()) {
    const data = { ...p, focusPoints: JSON.stringify(p.focusPoints), sortOrder: i + 1 };
    await prisma.corePillar.upsert({ where: { key: p.key }, update: {}, create: data });
    // Rows seeded before homeTagline existed: fill it only while it is empty.
    await prisma.corePillar.updateMany({
      where: { key: p.key, homeTagline: null },
      data: { homeTagline: p.homeTagline },
    });
  }

  for (const [i, v] of values.entries()) {
    const data = {
      ...v,
      commitments: "commitments" in v ? JSON.stringify(v.commitments) : null,
      sortOrder: i + 1,
    };
    await prisma.institutionalValue.upsert({ where: { key: v.key }, update: {}, create: data });
  }

  for (const [i, o] of objectives.entries()) {
    const data = { ...o, sortOrder: i + 1 };
    await prisma.objective.upsert({ where: { key: o.key }, update: {}, create: data });
  }

  console.log(
    `About content: ${pillars.length} pillars, ${values.length} values, ${objectives.length} objectives.`,
  );
}

async function main() {
  await seedAdmin();
  await seedAbout();
  await seedHome();
  await seedResearchDomains();
  await seedBuiltInHomepageImages();
  await seedPages();
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
