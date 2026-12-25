import { families, publicationTypes } from "@/components/publications/graphics/publicationTypes";

/*
 * Default wording for the Publications pages (copied word for word from the
 * components). Admins edit it in Admin → Page wording → Publications; saved
 * edits are stored as SiteContent "page.publications.<page>.<path>" and
 * replace these.
 * Text markers: *text* = accent colour, a new line = line break.
 * Icons, links, drawings and the publication records stay in code.
 */
export const PUBLICATIONS_TEXT_PREFIX = "page.publications";

/** Category titles and descriptions, keyed by slug (also used by the library map). */
const typeText = Object.fromEntries(
  publicationTypes.map(({ slug, title, description }) => [slug, { title, description }]),
) as Record<string, { title: string; description: string }>;

/** Family names, keyed by family id (pending APRF approval). */
const familyText = Object.fromEntries(families.map(({ id, name }) => [id, name])) as Record<string, string>;

export const publicationsText = {
  overview: {
    hero: {
      label: "RESEARCH AND KNOWLEDGE",
      heading: "Ideas, Evidence. *Knowledge for Progress.*",
      description:
        "APRF produces evidence-based analysis across economic, social, and environmental domains to tackle pressing policy challenges in Nepal and beyond. Browse our collection of policy briefs, research papers, reports, articles, blogs, among others, designed for policymakers, researchers, business leaders, development partners, and the general public.",
      primaryAction: "Explore Publications",
      secondaryAction: "Contact APRF",
      side: ["RESEARCH", "INSIGHTS", "KNOWLEDGE"],
    },
    intro: {
      label: "ABOUT OUR PUBLICATIONS",
      heading: "Research Knowledge. *Shared for Better Decisions.*",
      paragraphs: [
        "Publications provide a platform for presenting research, analysis, policy perspectives, and knowledge resources developed across APRF's areas of interest.",
        "This library brings together different publication formats so readers can explore research and policy-related materials through clearly organized categories.",
      ],
      themes: [
        {
          title: "Research and Evidence",
          description:
            "Present research-based knowledge and documented analysis on relevant policy and development issues.",
        },
        {
          title: "Ideas and Perspectives",
          description:
            "Share perspectives, emerging ideas, and discussions that contribute to policy understanding.",
        },
        {
          title: "Policy Insights",
          description:
            "Make research findings and policy-oriented knowledge accessible to relevant audiences.",
        },
      ],
    },
    map: {
      label: "HOW THE LIBRARY WORKS",
      heading: "From research *to readers.*",
      domainsTitle: "Research domains",
      familiesTitle: "Publication families",
      readersTitle: "Readers",
      readers: ["Policymakers", "Institutions", "Practitioners", "Interested readers"],
      steps: ["Pick a publication type", "Search or filter by research area", "Read or download"],
    },
    categories: {
      label: "EXPLORE THE LIBRARY",
      heading: "Our Publication *Categories*",
      description: "Explore different forms of research and knowledge through the publication categories of APRF.",
      cardAction: "Explore Category",
      families: familyText,
      types: typeText,
    },
  },

  researchArticles: {
    hero: {
      breadcrumb: "Research Articles",
      label: "APRF RESEARCH & KNOWLEDGE",
      heading: "Research Articles. *Ideas Into Understanding.*",
      description:
        "Explore research-based discussions, analytical perspectives, and scholarly contributions addressing important policy and development issues.",
      primaryAction: "Explore Articles",
      secondaryAction: "Contact APRF",
      bottom: ["APEX POLICY RESEARCH FOUNDATION", "RESEARCH · ANALYSIS · PERSPECTIVES"],
    },
    intro: {
      label: "ABOUT RESEARCH ARTICLES",
      heading: "Exploring Ideas. *Advancing Knowledge.*",
      description:
        "Research articles provide an opportunity to examine issues through structured inquiry, analysis, and evidence. They contribute to knowledge sharing and encourage informed discussion around policy and development challenges.",
      domainsLead: "Research articles address issues connected to economic, social, and environmental development.",
      partsCaption: "Sections a research article may contain",
      parts: [
        {
          title: "Research question",
          description:
            "May frame a question or issue connected to economic, social, or environmental development.",
        },
        {
          title: "Approach and data",
          description: "May describe the structured inquiry: the sources, information, and methods used.",
        },
        {
          title: "Evidence and analysis",
          description:
            "May present research-based evidence and analysis to help readers understand a complex issue.",
        },
        {
          title: "Findings",
          description: "May bring analysis together as findings or insights for discussion.",
        },
      ],
      note: "Illustration only. APRF has not set one required format: an article may include some, all, or different sections, in any order.",
      readers: ["Readers", "Researchers", "Institutions"],
      reach:
        "*Sharing knowledge.* Research articles make discussions and scholarly contributions accessible to readers, researchers, and institutions.",
    },
    library: {
      label: "RESEARCH COLLECTION",
      heading: "Discover Research *Articles*",
      description:
        "A dedicated space for research articles, analytical discussions, and scholarly contributions.",
      searchLabel: "Search research articles",
      emptyLabel: "ARTICLE ARCHIVE",
      emptyTitle: "Research Articles Coming Soon",
      emptyText:
        "Research articles will be featured here as verified publications become available. Visit this collection again to explore future research and analytical contributions.",
      contactAction: "Contact APRF",
      footer: ["APRF PUBLICATIONS", "Research Articles"],
    },
  },

  researchJournals: {
    hero: {
      breadcrumb: "Research Journals",
      label: "APRF RESEARCH & KNOWLEDGE",
      heading: "Research Journals. *Knowledge Beyond Boundaries.*",
      description:
        "Discover scholarly research and academic perspectives that contribute to understanding policy, society, the economy, and sustainable development.",
      primaryAction: "Explore Journal Collection",
      secondaryAction: "Contact APRF",
      side: ["ACADEMIC", "RESEARCH", "KNOWLEDGE"],
      bottom: ["APEX POLICY RESEARCH FOUNDATION", "RESEARCH · SCHOLARSHIP · KNOWLEDGE"],
    },
    intro: {
      label: "ABOUT RESEARCH JOURNALS",
      heading: "Advancing Scholarship. *Connecting Knowledge.*",
      description:
        "Research journals provide a platform for sharing scholarly contributions, examining emerging ideas, and engaging with research across different fields. They help make academic knowledge accessible to researchers, institutions, and interested readers.",
      domainsLead:
        "Research journals connect academic thinking with economic, social, and environmental development questions.",
      partsCaption: "What research journals offer",
      parts: [
        {
          title: "Research Contributions",
          description:
            "A space for presenting scholarly work, research discussions, and contributions to knowledge across relevant disciplines.",
        },
        {
          title: "Academic Perspectives",
          description:
            "Connecting academic thinking with important economic, social, environmental, and development-related questions.",
        },
        {
          title: "Knowledge and Innovation",
          description:
            "Encouraging the exchange of ideas and research perspectives that can inform wider policy and development discussions.",
        },
      ],
      readers: ["Researchers", "Institutions", "Interested readers"],
      reach:
        "Research journals help make academic knowledge accessible to researchers, institutions, and interested readers.",
    },
    library: {
      label: "JOURNAL COLLECTION",
      heading: "Explore Research *Journals*",
      description: "A dedicated space for scholarly publications and research-based contributions.",
      collectionLabel: "Research Journal Collection",
      searchLabel: "Search research journals",
      emptyLabel: "JOURNAL ARCHIVE",
      emptyTitle: "Research Journals Coming Soon",
      emptyText:
        "Journal information and verified publications will be featured here as materials become available. Please revisit this collection for future academic and research resources.",
      contactAction: "Contact APRF",
      footer: ["APRF PUBLICATIONS", "Research Journals"],
    },
  },

  researchReports: {
    hero: {
      breadcrumb: "Research Reports",
      label: "APRF RESEARCH & KNOWLEDGE",
      heading: "Research Reports. *Evidence for Better Understanding.*",
      description:
        "Explore comprehensive research documents, analytical perspectives, and knowledge resources addressing important policy and development issues.",
      primaryAction: "Explore Reports",
      secondaryAction: "Contact APRF",
      side: ["RESEARCH", "DOCUMENTATION", "INSIGHTS"],
      bottom: ["APEX POLICY RESEARCH FOUNDATION", "RESEARCH · EVIDENCE · KNOWLEDGE"],
    },
    intro: {
      label: "ABOUT RESEARCH REPORTS",
      heading: "Comprehensive Research. *Meaningful Insights.*",
      description:
        "Research reports present detailed examinations of topics, research questions, and development challenges. They provide a structured way to communicate research findings, supporting evidence, and analytical perspectives.",
      domainsLead:
        "Research reports examine questions and challenges across different areas of policy and development.",
      partsCaption: "What research reports offer",
      parts: [
        {
          title: "In-Depth Research",
          description:
            "Comprehensive examination of relevant questions and challenges across different areas of policy and development.",
        },
        {
          title: "Analysis and Evidence",
          description:
            "Organized research findings, analysis, and supporting evidence to help readers understand complex issues.",
        },
        {
          title: "Knowledge Resources",
          description:
            "Structured research documents that make information and perspectives accessible to institutions, researchers, and interested readers.",
        },
      ],
      readers: ["Institutions", "Researchers", "Interested readers"],
      reach:
        "Research reports make information and perspectives accessible to institutions, researchers, and interested readers.",
    },
    library: {
      label: "RESEARCH DOCUMENT COLLECTION",
      heading: "Explore Research *Reports*",
      description: "Browse this collection for detailed research documents, reports, and analytical resources.",
      collectionLabel: "Research Report Collection",
      searchLabel: "Search research reports",
      emptyLabel: "RESEARCH REPORT ARCHIVE",
      emptyTitle: "Research Reports Coming Soon",
      emptyText:
        "Verified research reports and their accompanying documents will be featured here as they become available. Please revisit this collection for future research resources.",
      contactAction: "Contact APRF",
      footer: ["APRF PUBLICATIONS", "Research Reports"],
    },
  },

  reviewPapers: {
    hero: {
      breadcrumb: "Review Papers",
      label: "APRF PUBLICATIONS",
      heading: "Understanding Research.\n*Connecting Knowledge.*",
      description:
        "Exploring existing research, bringing evidence together, and developing a broader understanding of important policy issues.",
      primaryAction: "Explore Review Papers",
      secondaryAction: "Discover More",
      bottom: ["Research Publications", "Evidence · Knowledge · Understanding"],
    },
    intro: {
      label: "ABOUT REVIEW PAPERS",
      heading: "Looking Beyond Individual Studies to Understand the Bigger Picture.",
      description:
        "Review papers examine and synthesize existing research on a particular topic. They help readers understand what is already known, how different studies relate to one another, and which questions may deserve further attention.",
      parts: [
        {
          icon: "search",
          title: "Explore Existing Research",
          description:
            "Examine relevant studies, publications, and available evidence surrounding a particular subject.",
        },
        {
          icon: "layers",
          title: "Connect Different Findings",
          description:
            "Bring together insights from multiple sources to understand common themes, differences, and emerging patterns.",
        },
        {
          icon: "lightbulb",
          title: "Develop Broader Insights",
          description:
            "Identify what existing knowledge tells us and where further investigation may be valuable.",
        },
      ],
      note: "These descriptions explain the general purpose of review papers. They do not represent a formal APRF review methodology.",
    },
    domains: {
      label: "AREAS OF INTEREST",
      heading: "Reviewing Knowledge Across Policy Domains.",
      description:
        "Review papers can help connect existing knowledge across economic, social, and environmental policy issues.",
    },
    process: {
      label: "UNDERSTANDING THE PROCESS",
      heading: "From Existing Literature to Meaningful Insights.",
      description:
        "Explore an illustrative sequence showing how existing research may be examined and brought together in a review paper.",
      stages: [
        {
          title: "Define the Research Question",
          description: "Establish the topic, scope, and central question that the review aims to explore.",
        },
        {
          title: "Explore Existing Literature",
          description: "Identify relevant publications, studies, reports, and other available sources.",
        },
        {
          title: "Compare Research Findings",
          description: "Examine similarities, differences, and relationships across the selected sources.",
        },
        {
          title: "Synthesize Key Insights",
          description: "Organize the findings into themes and develop an overall understanding.",
        },
        {
          title: "Present Conclusions",
          description:
            "Communicate the overall insights, limitations, and possible areas for further research.",
        },
      ],
      outputLabel: "Review paper",
      note: "Illustrative explanation only. Actual review methods and paper structures depend on the research question and selected approach.",
    },
    library: {
      label: "PUBLICATION COLLECTION",
      heading: "Review Paper Library.",
      description: "Explore review papers and research syntheses as verified publications become available.",
      searchLabel: "Search review papers",
      emptyLabel: "APRF PUBLICATIONS",
      emptyTitle: "Review Papers Coming Soon",
      emptyText:
        "Review papers will be featured here as publication materials become available. Please check back for future updates.",
      footer: ["APRF PUBLICATIONS", "Review Papers"],
    },
  },

  policyBriefs: {
    hero: {
      breadcrumb: "Policy Briefs",
      label: "APRF KNOWLEDGE RESOURCES",
      heading: "Policy Briefs for *Informed Decisions.*",
      description:
        "Concise research insights and policy perspectives designed to support informed discussion and decision-making.",
      primaryAction: "Explore Policy Briefs",
      secondaryAction: "Contact APRF",
      side: ["RESEARCH", "INSIGHT", "POLICY"],
      bottom: ["APEX POLICY RESEARCH FOUNDATION", "KNOWLEDGE FOR BETTER POLICY"],
    },
    intro: {
      label: "ABOUT POLICY BRIEFS",
      heading: "Research Made Accessible. *Insights Made Relevant.*",
      description:
        "Policy briefs communicate research findings and policy issues in a focused, accessible format. They help readers engage with evidence, understand key considerations, and explore relevant policy perspectives.",
      cards: [
        {
          title: "Research-Based Insights",
          description:
            "Presenting research and evidence in a concise format to help readers understand important policy issues.",
        },
        {
          title: "Policy Perspectives",
          description:
            "Highlighting relevant perspectives and considerations around economic, social, and environmental policy.",
        },
        {
          title: "Informed Decisions",
          description:
            "Making research knowledge more accessible to policymakers, institutions, practitioners, and interested readers.",
        },
      ],
    },
    library: {
      label: "PUBLICATION COLLECTION",
      heading: "Explore Our *Policy Briefs*",
      description: "Browse this collection for concise research insights and policy perspectives from APRF.",
      searchLabel: "Search policy briefs",
      emptyLabel: "PUBLICATION ARCHIVE",
      emptyTitle: "Policy Briefs Coming Soon",
      emptyText:
        "APRF policy briefs will be featured here as verified publications become available. Please check back for future research insights and policy resources.",
      contactAction: "Get in Touch",
      footer: ["APRF PUBLICATIONS", "Policy Briefs"],
    },
  },

  policyRecommendations: {
    hero: {
      breadcrumb: "Policy Recommendations",
      label: "APRF POLICY RECOMMENDATIONS",
      heading: "From Research to *Recommendations.*\nFrom Ideas to Action.",
      description:
        "Exploring evidence-based policy perspectives and practical recommendations for addressing economic, social, and environmental development challenges.",
      primaryAction: "Explore Recommendations",
      secondaryAction: "Contact APRF",
      bottom: ["RESEARCH EVIDENCE", "POLICY PERSPECTIVES", "INFORMED ACTION"],
    },
    intro: {
      label: "RESEARCH INTO ACTION",
      heading: "Evidence Is the Beginning. *Action Is the Goal.*",
      lead: "Better policy decisions begin with a clear understanding of the challenges and the evidence surrounding them.",
      paragraphs: [
        "Policy recommendations communicate possible responses to important development challenges. They connect research insights with practical considerations for policymakers, institutions, and other stakeholders.",
        "Across economic, social, and environmental policy areas, research-based perspectives can contribute to informed discussions and better understanding of potential policy directions.",
      ],
      linkText: "Explore Research Domains",
      processLabel: "THE CONNECTION",
      processHeading: "From Understanding Challenges to Informing Decisions",
      steps: [
        {
          title: "Understand the Challenge",
          description: "Identify important economic, social, and environmental policy challenges.",
        },
        {
          title: "Examine the Evidence",
          description: "Explore available research, information, and relevant policy perspectives.",
        },
        {
          title: "Inform Policy Action",
          description: "Present practical considerations that can support informed decision-making.",
        },
      ],
      processNote:
        "An illustrative explanation of how research can inform policy discussions, not a formally approved APRF methodology.",
    },
    domains: {
      label: "EXPLORE POLICY AREAS",
      heading: "Three Domains. *Connected Development.*",
      description:
        "Explore APRF's three policy research domains and discover the key areas connected with each field.",
    },
    framework: {
      label: "FROM EVIDENCE TO ACTION",
      heading: "How Policy Ideas Become *Actionable Insights*",
      description:
        "Explore an illustrative journey showing how research and policy analysis can inform practical policy options.",
      steps: [
        {
          title: "Policy Challenge",
          short: "Identify the issue",
          description:
            "Begin by defining a policy challenge, understanding who it affects, and examining the wider context in which it occurs.",
          question: "What is the problem, and why does it matter?",
        },
        {
          title: "Research Evidence",
          short: "Understand the evidence",
          description:
            "Explore relevant research, available data, existing studies, and contextual information that can help explain the challenge.",
          question: "What does the available evidence tell us?",
        },
        {
          title: "Policy Analysis",
          short: "Examine possible responses",
          description:
            "Consider the underlying causes, potential policy options, relevant stakeholders, and practical constraints.",
          question: "What options could address the challenge?",
        },
        {
          title: "Recommendations",
          short: "Identify possible actions",
          description:
            "Translate research insights and policy analysis into clear, relevant, and evidence-informed policy options.",
          question: "What actions could decision-makers consider?",
        },
        {
          title: "Implementation Considerations",
          short: "Consider the way forward",
          description:
            "Consider institutional responsibilities, resources, coordination, and other factors that may influence implementation.",
          question: "What would be needed to put an option into practice?",
        },
      ],
      note: "This is an illustrative policy-development framework intended to explain the relationship between research, analysis, and policy action. It is not a statement of APRF's formally approved methodology.",
    },
    library: {
      label: "PUBLICATION COLLECTION",
      heading: "Explore Policy *Recommendations*",
      description: "Browse evidence-informed perspectives and practical policy options from APRF.",
      collectionLabel: "Policy Recommendation Library",
      searchLabel: "Search policy recommendations",
      emptyLabel: "RECOMMENDATION ARCHIVE",
      emptyTitle: "Policy Recommendations Coming Soon",
      emptyText:
        "Verified policy recommendations will be added here as they become available. Please check back for future research and policy resources.",
      contactAction: "Contact APRF",
      footer: ["APRF PUBLICATIONS", "Policy Recommendations"],
    },
  },

  opinionsAndViews: {
    hero: {
      breadcrumb: "Opinions and Views",
      label: "OPINIONS & VIEWS",
      heading: "Ideas That Inspire.\n*Perspectives That Matter.*",
      description:
        "Exploring ideas, sharing perspectives, and encouraging meaningful conversations on the policy issues shaping our society and future.",
      primaryAction: "Explore Perspectives",
      secondaryAction: "Discover More",
      bottom: ["IDEAS", "DISCUSSION", "POLICY PERSPECTIVES"],
    },
    intro: {
      label: "THE POWER OF PERSPECTIVES",
      heading: "Understanding Issues Through *Different Perspectives*",
      description:
        "Opinions and views provide space to examine policy questions, discuss emerging developments, and consider different ways of understanding complex challenges.",
      parts: [
        {
          icon: "message-circle",
          title: "Encourage Dialogue",
          description:
            "Create space for thoughtful discussion on emerging policy questions and important development issues.",
        },
        {
          icon: "lightbulb",
          title: "Explore New Ideas",
          description:
            "Present different perspectives that can broaden understanding and encourage fresh thinking.",
        },
        {
          icon: "globe",
          title: "Connect Perspectives",
          description:
            "Explore how local, national, and global developments influence policy conversations.",
        },
      ],
      note: "This section is intended as a platform for opinion pieces and perspectives. Individual contributions will be presented with their verified authorship and publication details.",
    },
    featured: {
      label: "EDITORIAL SPOTLIGHT",
      heading: "Featured *Perspectives*",
      description:
        "A space for selected opinions, commentary, and perspectives on important policy and development issues.",
      emptyLabel: "FEATURED CONTRIBUTIONS",
      emptyTitle: "New Perspectives Coming Soon",
      emptyText:
        "Featured opinion pieces and expert perspectives will appear here as verified contributions become available.",
      linkText: "Explore the Opinion Library",
    },
    domains: {
      label: "EXPLORE AREAS OF DISCUSSION",
      heading: "Perspectives Across *Policy Domains*",
      description:
        "Explore the policy research areas that provide context for future opinion pieces and institutional discussions.",
    },
    library: {
      label: "OPINION & COMMENTARY COLLECTION",
      heading: "Explore the *Opinion Library*",
      description: "Discover perspectives and commentary across APRF's areas of policy research.",
      searchLabel: "Search opinions, topics or authors",
      emptyLabel: "EDITORIAL LIBRARY",
      emptyTitle: "Opinions and Views Coming Soon",
      emptyText:
        "Opinion articles, expert commentary, and policy perspectives will be published here as verified contributions become available.",
      footer: ["APRF PUBLICATIONS", "Economic · Social · Environmental"],
    },
  },

  perspectivePapers: {
    hero: {
      breadcrumb: "Perspective Papers",
      label: "PERSPECTIVE PAPERS",
      heading: "Exploring Ideas.\n*Understanding Perspectives.*",
      description:
        "Examining important policy questions through analytical perspectives, critical thinking, and broader development considerations.",
      primaryAction: "Explore Papers",
      secondaryAction: "Discover More",
      bottom: ["ANALYSIS", "POLICY THINKING", "DEVELOPMENT PERSPECTIVES"],
    },
    intro: {
      label: "ABOUT PERSPECTIVE PAPERS",
      heading: "Looking Beyond the *Surface of Policy Issues*",
      description:
        "Perspective papers provide an opportunity to examine policy questions through analytical viewpoints, contextual understanding, and critical discussion. They can help readers consider different dimensions of an issue and its potential implications.",
      parts: [
        {
          icon: "search",
          title: "Examine Complex Issues",
          description:
            "Explore important policy questions by examining their context, contributing factors, and wider development implications.",
        },
        {
          icon: "scale",
          title: "Consider Different Viewpoints",
          description:
            "Present and examine different perspectives to support a more comprehensive understanding of policy challenges.",
        },
        {
          icon: "lightbulb",
          title: "Develop New Insights",
          description:
            "Explore ideas and analytical viewpoints that can contribute to informed policy discussions and further research.",
        },
      ],
      note: "The description above explains the intended role of this publication category. Individual papers and their editorial formats will be presented according to their verified publication information.",
    },
    domains: {
      label: "THEMATIC PERSPECTIVES",
      heading: "Three Domains. *Multiple Dimensions.*",
      description:
        "Perspective papers can explore policy questions across interconnected areas of economic, social, and environmental development.",
    },
    structure: {
      label: "UNDERSTANDING THE PUBLICATION",
      heading: "Inside a *Perspective Paper*",
      description:
        "Explore an illustrative structure showing how a perspective paper may develop an issue from its context to wider policy implications.",
      stages: [
        {
          title: "Issue and Context",
          short: "Introduce the policy question",
          description:
            "Establish the policy issue and explain the broader economic, social, environmental, or institutional context in which it arises.",
          question: "What issue are we examining?",
        },
        {
          title: "Background and Evidence",
          short: "Explore relevant information",
          description:
            "Consider relevant research, available information, historical context, and existing knowledge related to the subject.",
          question: "What information helps us understand this issue?",
        },
        {
          title: "Analytical Perspectives",
          short: "Examine different viewpoints",
          description:
            "Explore different interpretations, contributing factors, stakeholder perspectives, and possible implications.",
          question: "How can this issue be understood from different viewpoints?",
        },
        {
          title: "Discussion and Insights",
          short: "Develop an informed discussion",
          description:
            "Bring together the perspectives and analysis to develop a clearer understanding of the policy question.",
          question: "What insights emerge from the discussion?",
        },
        {
          title: "Conclusions and Implications",
          short: "Consider the wider implications",
          description:
            "Summarize the central arguments and discuss relevant implications, questions, or areas for further consideration.",
          question: "What should readers take away from the analysis?",
        },
      ],
      note: "This is a proposed explanatory structure only. The organization and content of actual perspective papers may vary according to their subject and author.",
    },
    library: {
      label: "PERSPECTIVE PAPER COLLECTION",
      heading: "Explore the *Paper Library*",
      description: "Discover analytical perspectives and publications addressing important policy and development questions.",
      searchLabel: "Search papers, topics or authors",
      emptyLabel: "PUBLICATION COLLECTION",
      emptyTitle: "Perspective Papers Coming Soon",
      emptyText: "APRF perspective papers will be featured here as verified publications become available.",
      footer: ["APRF PUBLICATIONS", "Economic · Social · Environmental"],
    },
  },

  aprfBulletin: {
    hero: {
      breadcrumb: "APRF Bulletin",
      label: "APRF PUBLICATIONS",
      heading: "Insights, Updates & *Institutional Highlights.*",
      description:
        "Discover institutional updates, research highlights, activities, and perspectives from the Apex Policy Research Foundation.",
      primaryAction: "Explore Bulletin",
      secondaryAction: "View Archive",
      bottom: ["RESEARCH", "KNOWLEDGE", "INSTITUTIONAL UPDATES"],
    },
    intro: {
      label: "ABOUT THE BULLETIN",
      heading: "Keeping Knowledge Moving. *Sharing What Matters.*",
      paragraphs: [
        "The APRF Bulletin is envisioned as a platform for sharing institutional updates, research highlights, policy perspectives, and activities connected with the Foundation's work.",
        "Through accessible and periodic updates, the bulletin can help readers follow developments in research, policy discussions, and sustainable development.",
      ],
      domainsLead:
        "The bulletin can share perspectives and insights on economic, social, and environmental development.",
      parts: [
        {
          icon: "book-open",
          title: "Research Highlights",
          description: "Share accessible updates about research activities and emerging policy discussions.",
        },
        {
          icon: "lightbulb",
          title: "Ideas and Perspectives",
          description: "Present perspectives and insights on economic, social, and environmental development.",
        },
        {
          icon: "network",
          title: "Institutional Activities",
          description: "Keep readers informed about organizational developments, events, and collaborations.",
        },
      ],
    },
    latest: {
      label: "FEATURED EDITION",
      heading: "Latest *Bulletin.*",
      description: "Explore the latest updates and highlights from APRF.",
      editionLabel: "LATEST EDITION",
      documentLabel: "INSTITUTIONAL BULLETIN",
      emptyLabel: "PUBLICATION UPDATE",
      emptyTitle: "Bulletin Editions Coming Soon",
      emptyText:
        "APRF bulletin editions and related publication materials will be featured here when they become available.",
      linkText: "Explore All Publications",
    },
    archive: {
      label: "EXPLORE PAST EDITIONS",
      heading: "Bulletin *Archive.*",
      description: "Browse previous bulletin editions and institutional publications.",
      searchLabel: "Search bulletin editions",
      emptyLabel: "BULLETIN ARCHIVE",
      emptyTitle: "Bulletin Archive Coming Soon",
      emptyText: "Previous bulletin editions will be organized here for convenient access and reference.",
      features: ["Year-wise organization", "Digital editions"],
      noEarlierTitle: "No Earlier Editions Yet",
      noEarlierText: "Earlier bulletin editions will be listed here as new editions are published.",
      footer: ["APRF PUBLICATIONS", "APRF Bulletin"],
    },
    highlights: {
      label: "FROM THE FOUNDATION",
      heading: "Institutional *Highlights.*",
      description: "Updates, activities, and developments from the Foundation.",
      emptyTitle: "Updates and Highlights Coming Soon",
      emptyText:
        "Verified institutional news, events, announcements, and research-related highlights will appear here.",
      metaLabel: "Institutional Updates",
    },
  },

  studyReports: {
    hero: {
      breadcrumb: "Study Reports and Blogs",
      label: "APRF PUBLICATIONS",
      heading: "Research That Informs.\n*Ideas That Connect.*",
      description:
        "Explore research studies, analytical reports, and accessible discussions on the policy issues shaping development.",
      primaryAction: "Explore Publications",
      secondaryAction: "Discover More",
      bottom: ["Study Reports and Blogs", "Research · Analysis · Perspectives"],
    },
    intro: {
      label: "ABOUT THIS COLLECTION",
      heading: "Making Research Accessible. Connecting Ideas to Understanding.",
      description:
        "Study reports and blogs provide different ways to communicate research and policy-related knowledge. While reports offer structured and detailed analysis, blogs provide a more accessible space for explaining issues, sharing ideas, and encouraging discussion.",
      parts: [
        {
          icon: "file-search",
          title: "Research and Analysis",
          description:
            "Study reports can present detailed investigations, assessments, and analysis of specific development and policy issues.",
        },
        {
          icon: "book-open-text",
          title: "Knowledge and Evidence",
          description:
            "Research-based publications can organize relevant information and communicate findings in a structured format.",
        },
        {
          icon: "messages-square",
          title: "Ideas and Discussions",
          description:
            "Blogs can make complex policy topics easier to understand through accessible explanations and informed discussion.",
        },
      ],
      note: "This section describes the general purpose of study reports and blogs. It does not represent a claim about currently available APRF publications.",
    },
    formats: {
      label: "PUBLICATION FORMATS",
      heading: "Two Formats. One Shared Purpose.",
      description:
        "Different ways of communicating research, evidence, and ideas to readers, researchers, and policy stakeholders.",
      cards: [
        {
          label: "DETAILED RESEARCH",
          title: "Study Reports",
          description:
            "A structured format for presenting research studies, assessments, and detailed examinations of development and policy-related subjects.",
          features: [
            "Research background and context",
            "Study objectives and scope",
            "Analysis and discussion",
            "Findings and conclusions",
          ],
        },
        {
          label: "ACCESSIBLE DISCUSSION",
          title: "Blogs",
          description:
            "A more accessible format for communicating ideas, explaining policy developments, and discussing issues relevant to research and society.",
          features: [
            "Explanations of policy issues",
            "Research-related insights",
            "Commentary and discussion",
            "Accessible knowledge sharing",
          ],
        },
      ],
      cardAction: "Explore Collection",
      note: "The listed elements are illustrative examples of possible content formats, not confirmed templates or existing APRF publication requirements.",
    },
    domains: {
      label: "RESEARCH THEMES",
      heading: "Exploring the Issues That Shape Development.",
      description:
        "Study reports and blogs can address interconnected challenges across economic, social, and environmental development.",
    },
    library: {
      label: "PUBLICATION COLLECTION",
      heading: "Explore Reports and Ideas.",
      description:
        "Discover research studies, detailed reports, and accessible discussions as publication materials become available.",
      searchLabel: "Search reports and blogs",
      emptyLabel: "APRF PUBLICATIONS",
      emptyTitle: "Publications Coming Soon",
      emptyText: "Study reports and blog articles will be featured here as verified publication materials become available.",
      footer: ["APRF PUBLICATIONS", "Study Reports and Blogs"],
    },
  },

  blogs: {
    hero: {
      breadcrumb: "Blogs",
      label: "APRF PUBLICATIONS",
      heading: "Ideas in Plain Language.\n*Policy Made Clear.*",
      description:
        "Read accessible explanations, research-related insights, and commentary on the policy and development issues APRF works on.",
      primaryAction: "Explore Blogs",
      secondaryAction: "Contact APRF",
      side: ["IDEAS", "INSIGHT", "DISCUSSION"],
      bottom: ["APEX POLICY RESEARCH FOUNDATION", "ACCESSIBLE · INFORMED · OPEN"],
    },
    intro: {
      label: "ABOUT BLOGS",
      heading: "Making Complex Topics *Easier to Understand*",
      description:
        "Blogs provide a more accessible space for explaining policy issues, sharing ideas, and encouraging discussion. They complement APRF's research publications by presenting knowledge in a clear, readable form.",
      parts: [
        {
          title: "Ideas and Discussion",
          description: "Share ideas and commentary that encourage informed discussion on policy and development questions.",
        },
        {
          title: "Accessible Explanations",
          description: "Make complex policy topics easier to understand through clear, readable explanations.",
        },
        {
          title: "Research-Related Insights",
          description: "Connect research and evidence to the wider conversations that matter to readers.",
        },
      ],
      note: "This section describes the general purpose of blogs. Individual posts will be presented with their verified authorship and publication details.",
    },
    library: {
      label: "BLOG COLLECTION",
      heading: "Explore Our *Blogs*",
      description: "Browse this collection for blog posts, commentary, and accessible discussions from APRF.",
      searchLabel: "Search blogs",
      emptyLabel: "BLOG ARCHIVE",
      emptyTitle: "Blogs Coming Soon",
      emptyText:
        "APRF blog posts will be featured here as verified publications become available. Please check back for future insights and discussions.",
      contactAction: "Contact APRF",
      footer: ["APRF PUBLICATIONS", "Blogs"],
    },
  },
};

export type PublicationsText = typeof publicationsText;
export type PublicationPageId = keyof PublicationsText;

/** Hero wording shared by the category pages. */
export type PublicationHeroText = {
  breadcrumb: string;
  label: string;
  heading: string;
  description: string;
  primaryAction: string;
  secondaryAction: string;
  side?: string[];
  bottom: string[];
};

/** "Three domains" strip wording (DomainStrip). */
export type DomainStripText = { label: string; heading: string; description: string };
