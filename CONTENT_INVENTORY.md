# APRF website content inventory

This is the first-pass inventory of content currently present in the site. It maps content to its source files and existing Prisma models before any content is moved into the database. It does not change the website or database.

## Homepage

| Section | Content currently in the site | Main source | Existing database fit |
|---|---|---|---|
| Hero | Eyebrow, headline, description, two button labels/links, hero image | `src/app/page.tsx`, `src/components/home/HeroFlow.tsx` | `SiteContent` can hold text; image path can be stored with it or in `Media` |
| About preview | Heading, introductory content, image, image caption, link label | `src/app/page.tsx`, `src/components/home/AboutGlance.tsx` | `SiteContent`; image metadata via `Media` |
| How APRF works | Four step titles: Applied research; High-level expert consulting; Collaborative policy dialogues; Impactful policies | `src/components/home/HowWeWork.tsx` | No dedicated model; `SiteContent` or a repeatable step model |
| Foundation pillars | Evidence, Innovation, Sustainability and their descriptions | `src/components/home/PillarsScroll.tsx` | `CorePillar` exists and is seeded, but the homepage currently hard-codes its own list |
| Research domains | Economic, Social, Environmental domain titles, descriptions, topics, images and links | `src/components/home/ResearchDomains.tsx` | `ResearchDomain` and `ResearchArea` are now used for homepage cards; color, icon, and destination remain code presentation |
| Vision and mission | Official statements and supporting labels | `src/components/home/VisionMission.tsx` | `SiteContent` |
| Collaboration | Closing statements and introductory text | `src/components/home/CtaStory.tsx` | `SiteContent`; collaboration choices/illustrations are currently part of the component behavior |

The homepage currently does not display featured project, publication, or event records. Those can be added later using the existing content models, with a rule for which records to feature.

### Homepage wording captured from the current source

This is a transcription of the editable-looking copy found in the homepage components. Confirm the wording with APRF before seeding it as official content.

| Key/section | Current content |
|---|---|
| `home.hero.eyebrow` | APEX POLICY RESEARCH FOUNDATION |
| `home.hero.heading` | Building Evidence for a Sustainable Nepal. |
| `home.hero.description` | Advancing informed policy, meaningful innovation and sustainable development through independent research and evidence-based insights. |
| `home.hero.primaryAction` | Explore Our Research → `/policy-research` |
| `home.hero.secondaryAction` | Discover APRF → `/about` |
| `home.about.label` | ABOUT APRF |
| `home.about.heading` | Research that connects knowledge with action. |
| `home.about.imageAlt` | APRF research and policy dialogue |
| `home.about.imageCaption` | NEPAL — Research for a better tomorrow. |
| `home.about.body` | The Apex Policy Research Foundation (APRF) is an independent, research-driven think tank committed to resolving the most pressing economic, social, and environmental challenges facing the world. By bridging the critical gap between rigorous empirical analysis and real-world application, we empower decision-makers, community leaders, and institutions in Nepal and beyond with the evidence-based research and actionable insights to shape innovative policies.\n\nOur work is driven by a core commitment to evidence, innovation, and sustainability. APRF adopts an interdisciplinary approach that combines applied research, high-level expert consulting, and collaborative policy dialogues to formulate impactful policies. |
| `home.about.link` | Learn more about APRF → `/about` |
| `home.howWeWork.heading` | How APRF works |
| `home.howWeWork.caption` | An interdisciplinary approach |
| `home.howWeWork.steps` | Applied research; High-level expert consulting; Collaborative policy dialogues; Impactful policies |
| `home.foundation.heading` | What guides our work? |
| `home.foundation.pillars` | Evidence — “The roots” — Conducting rigorous, applied research to inform public policy and drive actionable solutions.\n\nInnovation — “Trunk & branches” — Cultivating forward-thinking approaches to solve traditional and emerging policy bottlenecks.\n\nSustainability — “The canopy” — Advancing long-term impact by prioritizing policies that balance economic growth with environmental resilience and social well-being. |
| `home.research.heading` | Three Areas. One Shared Purpose. |
| `home.research.introduction` | Explore the interconnected research domains through which APRF examines policy challenges, generates insights, and contributes to development discussions. |
| `home.research.domains` | Economic Policy Research — Exploring economic challenges, opportunities, and policy choices that influence Nepal's development. Topics: Fiscal & Monetary Policy; Industrial, Investment & Trade Policy; Labor, Employment & Migration Policy; Digital Economy & Innovation Policy; Fiscal Federalism.\n\nSocial Policy Research — Examining social challenges and policy priorities that contribute to inclusive and equitable development. Topics: Education Policy; Healthcare Policy; Water and Sanitation Policy.\n\nEnvironmental Policy Research — Exploring environmental challenges and sustainable approaches for Nepal's long-term development. Topics: Climate Action; Green Economy; Pollution Control and Waste Management. |
| `home.vision` | To be the premier center for evidence-based policy innovation, driving sustainable impact both in Nepal and globally. |
| `home.mission` | Fostering sustainable development in Nepal and beyond through evidence-based, innovative policy research. |
| `home.collaborate.statements` | Better evidence.; Better policies.; A better future. |
| `home.collaborate.introduction` | Join the conversation and contribute to research and ideas shaping sustainable development. |

## Other public page groups

| Page group | Content to inventory for later editing | Existing Prisma model(s) | Current source pattern |
|---|---|---|---|
| About | Intro, vision, mission, pillars, values, objectives, advisory board profiles, expert profiles | `SiteContent`, `CorePillar`, `InstitutionalValue`, `Objective`, `TeamMember` | Page copy and profile lists are in About components; the seed script contains pillars, values and objectives |
| Research / Policy Research | Domain and area titles, descriptions, images, and explanatory copy | `ResearchDomain`, `ResearchArea`, `SiteContent` | Domain/area content is in research and policy-research components and data files |
| Projects | Project records (title, description, status, dates, image); optionally editable page introductions | `Project`, `SiteContent` | Project records have a model; page narratives and workflow descriptions are in components and `projectPages.ts` |
| Publications | Publication records (title, summary, author, type/category, cover, file, date); optionally editable introductions | `Publication`, `SiteContent` | Listing data is in `src/data/publications.ts`; sample records are separate in `src/data/samplePublications.ts`; page copy is in publication components |
| Events | Event records (title, description, date, location, image, registration link); optionally editable introductions | `Event`, `SiteContent` | Event records have a model; page copy and empty-state messages are in event components |
| Contact | Contact details and any editable page text; submitted messages for staff review | `ContactMessage`, `SiteContent` | Contact details and form behavior are in contact components; the message model exists |
| Shared navigation/footer | Organization contact details, social links, and any menu labels staff must change | No dedicated model identified | `Navbar.tsx` and `Footer.tsx`; route structure and navigation behavior can remain in code |

## Keep in code unless staff need to change it

Page layout, colors, typography, animation timing, SVG/diagram geometry, icons, navigation behavior, and decorative artwork are presentation and interaction logic. They do not need to be database content. Store image/file paths and alt text as content only when staff need to replace those assets.

## Existing database coverage

- Models already cover administrator accounts/sessions, uploaded media metadata, editable text blocks, pillars, values, objectives, people, research domains/areas, projects, publications, events, and contact messages.
- The seed script currently seeds About content, homepage copy/steps, the homepage research cards and their topics, built-in homepage image records, site details, and optionally an initial administrator. Projects, publications, events, and team members are not seeded without real APRF records.
- The homepage reads its text, steps, pillars, research cards, and image choices from Prisma. Research pages outside the homepage, plus project/publication/event records, still need their public-page and admin editing connections.

## Record collection status and content cautions

| Content type | What exists in the local site now | Collection decision |
|---|---|---|
| Homepage copy | Hard-coded copy; transcribed above | Collect and confirm with APRF before seeding |
| About pillars, values, objectives | Static components plus records in `prisma/seed.mts` | Existing seed data is available to compare; confirm it matches the currently approved site copy before using it as the canonical source |
| Research domains/areas | Several lists in homepage, research, and policy-research components | The current homepage-card wording is now seeded for the homepage; reconcile it with the other research page wording before connecting those pages |
| Publications | `src/data/publications.ts` has an empty real-record list; preview samples are opt-in from `src/data/samplePublications.ts` | Do not seed preview samples as real APRF publications. Collect approved publication records from APRF |
| Advisory board and expert profiles | Placeholder records exist, but both profile pages have `PROFILES_PUBLISHED = false` | Do not collect placeholder names or stock portraits as APRF records. Add only verified profiles when supplied |
| Projects and events | Prisma models exist; no approved project/event records are seeded | Collect real records from APRF before creating database entries |
| Contact messages | Form content exists; messages are visitor submissions, not starting content | Do not seed. Save new submissions through the contact flow |

### Research source files to reconcile

- Homepage domain cards: `src/components/home/ResearchDomains.tsx`
- Research page domain cards: `src/components/research/ResearchDomains.tsx`
- Policy domain hub: `src/components/policy-research/domains/PolicyDomainsList.tsx`
- Economic areas: `src/components/policy-research/economic/economicAreas.ts`
- Social areas: `src/components/policy-research/social/socialAreas.ts`
- Environmental areas: `src/components/policy-research/environmental/environmentalAreas.ts`

The site currently has more than one version of some research copy. Treat the inventory as a record of what is in the code, not as confirmation that every phrase is official. The homepage version is seeded for the homepage; approve a canonical version before reusing it on the other research pages.

## Suggested collection format for the next pass

For each content item, record: **page/section**, **current wording or data**, **source file**, **editable by staff?**, **image/file**, and **proposed database model/key**. Verify official wording and real APRF records before seeding them; keep sample or placeholder data clearly marked.
