/*
 * Search-engine and sharing details of each public page, as written in code.
 * Admin → Search and sharing can replace the title and description of any
 * page and add a share image (PageSeo table); an empty field uses the
 * default here. Titles are written without "| APRF": the site adds that to
 * every title (title template in src/app/layout.tsx), except the homepage,
 * whose title is used as it is.
 *
 * The defaults are the titles and descriptions the pages already had.
 * Pages that had no description use the site's description.
 */

export type PageSeoDefault = { path: string; name: string; title: string; description?: string };

export const SITE_DESCRIPTION =
  "Apex Policy Research Foundation — Evidence, Innovation and Sustainability for informed policy and sustainable development.";

export const PAGE_SEO_DEFAULTS: PageSeoDefault[] = [
  { path: "/", name: "Homepage", title: "APRF | Apex Policy Research Foundation", description: SITE_DESCRIPTION },
  { path: "/about", name: "About", title: "About APRF", description: "Learn about APRF's mission, vision, core pillars, institutional values, and objectives." },
  { path: "/about/vision", name: "About: Vision", title: "Our Vision" },
  { path: "/about/mission", name: "About: Mission", title: "Our Mission" },
  { path: "/about/core-pillars", name: "About: Core Pillars", title: "Core Pillars" },
  { path: "/about/values", name: "About: Institutional Values", title: "Institutional Values" },
  { path: "/about/objectives", name: "About: Key Objectives", title: "Key Objectives" },
  { path: "/about/advisory-board", name: "About: Advisory Board", title: "Advisory Board" },
  { path: "/about/team", name: "About: Team of Experts", title: "Team of Experts", description: "Explore the multidisciplinary expertise and research perspectives of Apex Policy Research Foundation." },
  { path: "/policy-research", name: "Policy Research", title: "Policy Research Domains", description: "Explore APRF's Economic, Social and Environmental Policy Research domains and their research areas." },
  { path: "/policy-research/economic", name: "Economic Policy Research", title: "Economic Policy Research", description: "Explore APRF's economic policy research and its {count} focus areas." },
  { path: "/policy-research/social", name: "Social Policy Research", title: "Social Policy Research", description: "Explore APRF's social policy research areas, including education, healthcare, water and sanitation." },
  { path: "/policy-research/environmental", name: "Environmental Policy Research", title: "Environmental Policy Research", description: "Explore APRF's environmental policy research areas, including climate action, green economy, and pollution control and waste management." },
  { path: "/projects", name: "Projects", title: "Projects", description: "Explore the projects and initiatives of Apex Policy Research Foundation." },
  { path: "/projects/ongoing", name: "Ongoing Projects", title: "Ongoing Projects", description: "Explore ongoing research projects and initiatives of Apex Policy Research Foundation." },
  { path: "/projects/completed", name: "Completed Projects", title: "Completed Projects", description: "Explore completed research projects and initiatives of Apex Policy Research Foundation." },
  { path: "/publications", name: "Publications", title: "Publications", description: "Explore research publications, policy briefs, reports, and knowledge resources from Apex Policy Research Foundation." },
  { path: "/publications/research-articles", name: "Research Articles", title: "Research Articles", description: "Explore research articles, analytical perspectives, and scholarly contributions from Apex Policy Research Foundation." },
  { path: "/publications/research-journals", name: "Research Journals", title: "Research Journals", description: "Explore research journals and scholarly knowledge resources from Apex Policy Research Foundation." },
  { path: "/publications/research-reports", name: "Research Reports", title: "Research Reports", description: "Explore research reports from Apex Policy Research Foundation." },
  { path: "/publications/review-papers", name: "Review Papers", title: "Review Papers", description: "Explore research reviews and knowledge synthesis across economic, social, and environmental policy domains." },
  { path: "/publications/policy-briefs", name: "Policy Briefs", title: "Policy Briefs", description: "Explore policy briefs and research insights from Apex Policy Research Foundation." },
  { path: "/publications/policy-recommendations", name: "Policy Recommendations", title: "Policy Recommendations", description: "Explore policy perspectives and recommendations across economic, social, and environmental development." },
  { path: "/publications/opinions-and-views", name: "Opinions and Views", title: "Opinions and Views", description: "Explore opinions, perspectives, and commentary on economic, social, and environmental policy." },
  { path: "/publications/perspectives", name: "Perspective Papers", title: "Perspective Papers", description: "Explore analytical perspectives and policy discussions across economic, social, and environmental development." },
  { path: "/publications/aprf-bulletin", name: "APRF Bulletin", title: "APRF Bulletin", description: "Explore institutional updates, research highlights, and publications from Apex Policy Research Foundation." },
  { path: "/publications/study-reports-and-blogs", name: "Study Reports and Blogs", title: "Study Reports and Blogs", description: "Explore study reports, research analysis, and accessible discussions across economic, social, and environmental policy domains." },
  { path: "/publications/blogs", name: "Blogs", title: "Blogs", description: "Read blog articles from Apex Policy Research Foundation." },
  { path: "/events/upcoming", name: "Upcoming Events", title: "Upcoming Events", description: "Discover upcoming events, activities, and participation opportunities at APRF." },
  { path: "/events/past", name: "Past Events", title: "Past Events", description: "Explore the archive of completed APRF events, activities, and event documentation." },
  { path: "/contact", name: "Contact", title: "Contact Us", description: "Connect with APRF for research inquiries, policy dialogue, and institutional collaboration." },
];

export const PAGE_SEO_PATHS = new Set(PAGE_SEO_DEFAULTS.map((p) => p.path));
