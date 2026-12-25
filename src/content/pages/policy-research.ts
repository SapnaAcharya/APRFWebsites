import { researchStages } from "@/components/policy-research/economic/researchStages";
import { socialResearchStages } from "@/components/policy-research/social/socialResearchStages";
import { environmentalResearchStages } from "@/components/policy-research/environmental/environmentalResearchStages";

/*
 * Default wording for the Policy Research pages (copied word for word from
 * the components and their data files). Admins edit it in Admin → Page
 * wording → Policy Research; saved edits are stored as SiteContent
 * "page.research.<page>.<path>" and replace these.
 *
 * Not here: the research areas themselves (titles, descriptions, focus
 * points, order), which are edited in Admin → Research areas. Diagram
 * labels, icons and drawings stay in code.
 * Text markers: *text* = accent colour; {count} / {Count} = the number of
 * research areas of that domain as a word ("five" / "Five").
 */
export const POLICY_RESEARCH_TEXT_PREFIX = "page.research";

export const policyResearchText = {
  hub: {
    hero: {
      breadcrumb: "Policy Research",
      label: "POLICY RESEARCH",
      heading: "Policy Research *Domains*",
      description:
        "APRF transforms empirical analysis into real-world solutions for sustainable development. Working across the interconnected economic, social, and environmental dimensions, we equip policymakers and institutions in Nepal and globally with actionable evidence to design resilient, forward-looking public policies. Discover our core thematic areas where we generate data-driven insights to foster inclusive growth, social equity, and climate resilience in Nepal and beyond.",
    },
    glance: {
      label: "POLICY RESEARCH AT A GLANCE",
      heading: "Three domains, *one research programme.*",
      root: "Policy Research",
      countLabel: "research areas",
      linkText: "Explore domain",
    },
    list: {
      label: "POLICY RESEARCH DOMAIN",
      countLabel: "research areas",
      buttonPrefix: "Explore",
      topicLink: "View research area",
    },
  },

  economic: {
    hero: {
      breadcrumb: "Economic Policy",
      title: "Economic Policy Research",
      label: "Policy Research Domains",
      subtitle: "Building the economic foundations for sustainable development in Nepal.",
      primaryAction: "Explore Economic Research",
      secondaryAction: "Connect With APRF",
    },
    overview: {
      label: "OUR RESEARCH PERSPECTIVE",
      heading: "Understanding the Forces Behind *Economic Development*",
      step1: "Economic policies influence",
      goalLead: "contributing to",
      goal: "National progress",
      // the four items of the "Economic policies influence" graphic, by stable id
      // (order, hidden items, descriptions and pictures: src/lib/influence-graphic.ts)
      influenceItems: {
        resources: "How resources are managed",
        industries: "How industries grow",
        employment: "How employment opportunities develop",
        innovation: "How innovation contributes",
      },
      intro:
        "Economic policies influence how resources are managed, industries grow, employment opportunities develop and innovation contributes to national progress. Understanding these connections is important for informed economic decision-making and sustainable development.",
      step2Number: "2",
      step2: "Interconnected policy decisions",
      // the six nodes of the "Interconnected policy decisions" graphic, by stable id
      // (order, hidden nodes, descriptions and icons: src/lib/forces-graphic.ts)
      forceItems: {
        finance: "Public finance",
        industry: "Industrial development",
        trade: "Trade",
        labour: "Labour markets",
        technology: "Technological change",
        government: "Relationships between levels of government",
      },
      centreLead: "all contribute to",
      centre: "The wider economic environment",
      eyebrow: "THE BIGGER PICTURE",
      bigHeading: "Connecting economic policy with Nepal's development priorities.",
      bigText1:
        "Economic development is shaped by interconnected policy decisions. Public finance, industrial development, trade, labour markets, technological change and relationships between levels of government all contribute to the wider economic environment.",
      bigText2:
        "APRF's economic policy research domain is organised around these areas to provide a structured perspective on the policies and institutions influencing economic development.",
      step3: "Organised into {count} focus areas",
    },
    areas: {
      label: "OUR ECONOMIC RESEARCH DOMAINS",
      heading: "{Count} Focus Areas. *One Connected Economy.*",
      description:
        "Economic policy involves interconnected decisions across public finance, industries, employment, technology and government institutions. APRF's economic policy research domain is organised around {count} focus areas.",
      eyebrow: "Focus area",
      // labels inside the five focus-area diagrams (phrases from each area's official description)
      diagrams: {
        captions: [
          "From tracking to aims",
          "Formulating strategies",
          "Employment at home and abroad",
          "Digital economy and innovation",
          "Under Nepal's federal structure",
        ],
        fiscalMonetary: {
          tracking: "Tracking",
          stability: "Macroeconomic stability",
          analyzing: "by analyzing",
          fiscal: "Fiscal",
          fiscalItems: ["Federal budget allocations", "Public debt sustainability", "Revenue mobilization", "Tax reforms"],
          monetary: "Monetary",
          monetaryItems: ["Central bank directives"],
          to: "to",
          aims: ["Stabilize inflation", "Stimulate inclusive economic growth in Nepal"],
        },
        industryTrade: {
          lead: "Formulating strategies to",
          verbs: ["Boost", "Develop", "Address", "Enhance", "Attract", "Maximize"],
          items: [
            "domestic manufacturing",
            "Special Economic Zones (SEZs)",
            "Nepal's massive trade deficit",
            "the ease of doing business",
            "Foreign Direct Investment (FDI)",
            "preferential trade agreements",
          ],
        },
        laborMigration: {
          home: "In Nepal",
          homeItems: ["Domestic employment landscape", "Creating domestic jobs", "Minimum wage structures"],
          outLabel: "Youth out-migration",
          outNote: "domestic jobs created to counter it",
          inLabel: "Remittances",
          inNote: "strategies for effective utilization",
          abroad: "Foreign employment",
          abroadItems: ["Regulating foreign employment frameworks"],
        },
        digitalEconomy: {
          inclusionVerb: "Broadening",
          inclusion: "digital financial inclusion",
          from: "Unbanked populations",
          to: "Formal economy",
          verbs: ["Expanding", "Regulating", "Supporting"],
          items: ["IT services as a major export driver", "e-commerce and artificial intelligence (AI)", "the Digital Nepal Framework"],
          transitionVerb: "Accelerating",
          transition: "Nepal's transition",
          transitionFrom: "Nepal",
          transitionTo: "Knowledge-based economy",
        },
        fiscalFederalism: {
          federal: "Federal government",
          flows: ["Intergovernmental fiscal transfers", "Revenue-sharing models"],
          subnational: "Sub-national governments",
          provincial: "Provincial",
          local: "Local",
          shared: ["Provincial and local resource mobilization", "Institutional capacities"],
        },
      },
    },
    approach: {
      label: "RESEARCH IN ACTION",
      heading: "From Economic Questions to *Policy Insights*",
      description:
        "Explore an illustrative research journey showing how economic policy questions can be examined through evidence, analysis and informed policy perspectives.",
      start: "Economic questions",
      finish: "Policy insights",
      stageLabel: "Research stage",
      listTitle: "Key considerations",
      outcomeLabel: "Expected contribution",
      stages: researchStages.map(({ title, subtitle, description, activities, outcome }) => ({
        title,
        subtitle,
        description,
        activities,
        outcome,
      })),
      noteLabel: "NOTE",
      note: "The stages shown offer one way to think about policy research; the methods used depend on the research question and available evidence.",
    },
    closing: {
      label: "CONTINUE THE CONVERSATION",
      heading: "Research that informs *economic policy.*",
      description: "Connect with APRF or explore our other policy research areas.",
      primaryAction: "Contact APRF",
      secondaryAction: "Explore other research areas",
    },
  },

  social: {
    hero: {
      breadcrumb: "Social Policy",
      title: "Social Policy Research",
      label: "Policy Research Domains",
      subtitle: "Building stronger social foundations across education, healthcare, and water and sanitation.",
      primaryAction: "Explore Social Research",
      secondaryAction: "Connect With APRF",
    },
    overview: {
      label: "UNDERSTANDING SOCIAL DEVELOPMENT",
      heading: "Building Stronger Foundations for *Society.*",
      step1: "Social policies influence",
      // the graphic's items by stable id (order, hiding, pictures: src/lib/influence-graphic.ts)
      influenceItems: {
        access: "How people access essential services",
        opportunity: "How people develop opportunities",
        participate: "How people participate in society",
      },
      goalLead: "supporting",
      goal: "Inclusive development",
      intro:
        "Social policies influence how people access essential services, develop opportunities, and participate in society. Understanding these policies is important for addressing social challenges and supporting inclusive development.",
      step2: "{Count} interconnected areas",
      areasText:
        "Through its social policy research domain, APRF focuses on {count} interconnected areas: education, healthcare, and water and sanitation.",
      step3: "Explore Research Areas",
    },
    areas: {
      label: "OUR SOCIAL POLICY FOCUS",
      heading: "Investing in People. *Strengthening Social Systems.*",
      description:
        "Explore the {count} key areas of social policy research that address essential foundations of human development and inclusive opportunities.",
      eyebrow: "Research area",
      focusTitle: "Key areas of focus",
    },
    approach: {
      label: "OUR RESEARCH APPROACH",
      heading: "From Social Challenges to *Informed Policy Perspectives.*",
      description:
        "Explore an illustrative journey showing how social development challenges can be examined through evidence, policy analysis and stakeholder engagement.",
      start: "Social challenges",
      finish: "Informed policy perspectives",
      stageLabel: "Research stage",
      listTitle: "Areas of consideration",
      stages: socialResearchStages.map(({ title, description, details, focus }) => ({
        title,
        description,
        details,
        focus,
      })),
      note: "The stages shown offer one way to think about policy research; the methods used depend on the research question and available evidence.",
    },
  },

  environmental: {
    hero: {
      breadcrumb: "Environmental Policy",
      title: "Environmental Policy Research",
      label: "Policy Research Domains",
      subtitle: "Building a sustainable future through climate action, a green economy, and cleaner environments.",
      primaryAction: "Explore Environmental Research",
      secondaryAction: "Connect With APRF",
    },
    overview: {
      label: "UNDERSTANDING ENVIRONMENTAL SUSTAINABILITY",
      heading: "Shaping a Sustainable Future Through *Better Policies.*",
      step1: "Environmental policies play a role in",
      // the graphic's items by stable id (order, hiding, pictures: src/lib/influence-graphic.ts)
      influenceItems: {
        challenges: "Addressing environmental challenges",
        resources: "Managing natural resources",
        sustainability: "Supporting sustainable development",
      },
      goalLead: "shaping",
      goal: "A sustainable future",
      intro:
        "Environmental policies play an important role in addressing environmental challenges, managing natural resources, and supporting sustainable development.",
      step2: "{Count} interconnected areas",
      areasText:
        "Through its Environmental Policy Research domain, APRF focuses on {count} interconnected areas: climate action, green economy, and pollution control and waste management.",
      step3: "Explore Research Areas",
    },
    areas: {
      label: "OUR ENVIRONMENTAL RESEARCH DOMAINS",
      heading: "Exploring the Policies That Shape *Our Environment.*",
      description:
        "Explore APRF's {count} environmental policy research areas and discover the policy themes connected to each domain.",
      eyebrow: "Research area",
      focusTitle: "Key areas of focus",
    },
    approach: {
      label: "OUR RESEARCH JOURNEY",
      heading: "From Environmental Challenges *to Informed Policy Perspectives.*",
      description:
        "Explore an illustrative journey showing how environmental challenges can be examined through evidence, policy analysis, and informed perspectives.",
      start: "Environmental challenges",
      finish: "Informed policy perspectives",
      stageLabel: "Research stage",
      listTitle: "Key activities",
      stages: environmentalResearchStages.map(({ title, subtitle, description, activities }) => ({
        title,
        subtitle,
        description,
        activities,
      })),
      note: "The stages shown offer one way to think about policy research; the methods used depend on the research question and available evidence.",
    },
  },
};

export type PolicyResearchText = typeof policyResearchText;
