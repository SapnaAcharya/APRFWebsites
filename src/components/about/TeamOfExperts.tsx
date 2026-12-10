
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ComponentType } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChartNoAxesCombined,
  GraduationCap,
  Leaf,
  Users,
} from "lucide-react";

// ============================================
// TYPES
// ============================================

type ResearchDomain =
  | "Economic Policy"
  | "Social Policy"
  | "Environmental Policy";

interface Expert {
  id: number;
  name: string;
  designation: string;
  image: string;
  domain: ResearchDomain;
  category: string;
}

interface Domain {
  title: ResearchDomain;
  description: string;
  Icon: ComponentType<{ size?: number; strokeWidth?: number }>;
}

// ============================================
// RESEARCH DOMAINS
// ============================================

const domains: Domain[] = [
  {
    title: "Economic Policy",
    description:
      "Research perspectives on fiscal policy, investment, employment, trade, and the digital economy.",
    Icon: ChartNoAxesCombined,
  },
  {
    title: "Social Policy",
    description:
      "Research perspectives on education, healthcare, water, and sanitation.",
    Icon: Users,
  },
  {
    title: "Environmental Policy",
    description:
      "Research perspectives on climate action, the green economy, and pollution management.",
    Icon: Leaf,
  },
];

// ============================================
// PLACEHOLDER EXPERT PROFILES
// Replace with verified information later.
// ============================================

/* APRF's official profile lists no experts yet. Until it does, the page
   shows no names, portraits or designations (all of the data below is
   placeholder). Set to true once real profiles replace it. */
const PROFILES_PUBLISHED = false as boolean;

/* where each research domain continues while profiles are not published */
const DOMAIN_PAGES: Record<string, string> = {
  "Economic Policy": "/policy-research/economic",
  "Social Policy": "/policy-research/social",
  "Environmental Policy": "/policy-research/environmental",
};

const experts: Expert[] = [
  {
    id: 1,
    name: "Expert Profile 01",
    designation: "Research Expert",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&auto=format&fit=crop&q=85",
    domain: "Economic Policy",
    category: "Economic Research",
  },
  {
    id: 2,
    name: "Expert Profile 02",
    designation: "Policy Specialist",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&auto=format&fit=crop&q=85",
    domain: "Economic Policy",
    category: "Economic Research",
  },
  {
    id: 3,
    name: "Expert Profile 03",
    designation: "Research Expert",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&auto=format&fit=crop&q=85",
    domain: "Social Policy",
    category: "Social Research",
  },
  {
    id: 4,
    name: "Expert Profile 04",
    designation: "Policy Specialist",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=700&auto=format&fit=crop&q=85",
    domain: "Social Policy",
    category: "Social Research",
  },
  {
    id: 5,
    name: "Expert Profile 05",
    designation: "Research Expert",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700&auto=format&fit=crop&q=85",
    domain: "Environmental Policy",
    category: "Environmental Research",
  },
  {
    id: 6,
    name: "Expert Profile 06",
    designation: "Policy Specialist",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&auto=format&fit=crop&q=85",
    domain: "Environmental Policy",
    category: "Environmental Research",
  },
];

// ============================================
// MAIN COMPONENT
// ============================================

export default function TeamOfExperts() {
  const router = useRouter();
  const [activeDomain, setActiveDomain] = useState<
    ResearchDomain | "All"
  >("All");

  const [selectedExpert, setSelectedExpert] = useState<Expert>(
    experts[0]
  );

  const filteredExperts =
    activeDomain === "All"
      ? experts
      : experts.filter(
          (expert) => expert.domain === activeDomain
        );

  return (
    <main className="experts-page">

      {/* ======================================
          HERO
      ====================================== */}

      <section className="experts-hero">
        <div className="container experts-hero-inner">

          <motion.div
            className="experts-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              Our Team of Experts
            </span>

            <h1>
              Expertise Behind
              <span> Evidence-Based Policy</span>
            </h1>

            <p>
              Bringing together diverse knowledge, research
              perspectives, and interdisciplinary expertise
              to support informed policy development and
              sustainable progress.
            </p>

            <a
              href="#experts"
              className="experts-hero-button"
            >
              Explore Our Experts
              <ArrowRight size={17} />
            </a>
          </motion.div>

          <motion.div
            className="experts-hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {PROFILES_PUBLISHED ? (
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1100&auto=format&fit=crop&q=85"
                alt="Placeholder image of a research team collaborating"
                width={1100}
                height={700}
                unoptimized
              />
            ) : (
              <ProfilesHeroArt caption="An illustration of a team of experts working together" />
            )}

            <div className="experts-hero-caption">
              <GraduationCap size={22} />

              <div>
                <strong>Knowledge for Progress</strong>
                <span>
                  Research, expertise and collaboration
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ======================================
          INTRODUCTION
      ====================================== */}

      <section className="experts-intro-section">
        <div className="container experts-intro-grid">

          <div>
            <span className="section-label">
              Multidisciplinary Expertise
            </span>

            <h2 className="section-heading">
              Different perspectives.
              <span> Shared purpose.</span>
            </h2>
          </div>

          <div className="experts-intro-text">
            <p>
              Addressing complex policy challenges requires
              knowledge from different disciplines and
              professional perspectives.
            </p>

            <p>
              APRF brings together research and specialist
              expertise to support evidence-based analysis,
              policy dialogue, and sustainable development.
            </p>
          </div>

        </div>
      </section>

      {PROFILES_PUBLISHED ? (
        <>
      {/* ======================================
          EXPERT PROFILES
      ====================================== */}

      <section
        className="experts-profiles-section"
        id="experts"
      >
        <div className="container">

          <div className="experts-section-heading">
            <span className="section-label">
              Our Professionals
            </span>

            <h2 className="section-heading">
              Meet Our <span>Experts</span>
            </h2>

            <p className="section-description">
              Explore the different areas of research and
              professional expertise represented in this
              illustrative profile layout.
            </p>
          </div>

          {/* PLACEHOLDER NOTICE */}

          <div className="experts-placeholder-notice">
            <BookOpen size={19} />

            <p>
              <strong>Design preview:</strong> All names,
              portraits, designations, and research-domain
              assignments below are temporary placeholders.
              They must be replaced with verified APRF
              information before publication.
            </p>
          </div>

          {/* FILTERS */}

          <div className="experts-filters">
            <button
              type="button"
              className={
                activeDomain === "All" ? "active" : ""
              }
              onClick={() => setActiveDomain("All")}
            >
              All Experts
            </button>

            {domains.map((domain) => (
              <button
                type="button"
                key={domain.title}
                className={
                  activeDomain === domain.title
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setActiveDomain(domain.title)
                }
              >
                {domain.title}
              </button>
            ))}
          </div>

          {/* PROFILE GRID */}

          <motion.div
            layout
            className="experts-grid"
          >
            {filteredExperts.map((expert) => (
              <motion.button
                layout
                type="button"
                key={expert.id}
                className={`expert-card ${
                  selectedExpert.id === expert.id
                    ? "is-selected"
                    : ""
                }`}
                onClick={() => setSelectedExpert(expert)}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                aria-pressed={
                  selectedExpert.id === expert.id
                }
              >
                <div className="expert-card-image">
                  <Image
                    src={expert.image}
                    alt="Placeholder expert portrait"
                    width={600}
                    height={600}
                    unoptimized
                  />

                  <span className="expert-card-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <div className="expert-card-content">
                  <span className="expert-card-category">
                    {expert.category}
                  </span>

                  <h3>{expert.name}</h3>

                  <p>{expert.designation}</p>

                  <span className="expert-card-link">
                    View profile
                    <ArrowRight size={15} />
                  </span>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* SELECTED PROFILE */}

          <div className="expert-detail-area">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedExpert.id}
                className="expert-detail-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >

                <div className="expert-detail-image">
                  <Image
                    src={selectedExpert.image}
                    alt="Placeholder expert profile"
                    width={600}
                    height={600}
                    unoptimized
                  />
                </div>

                <div className="expert-detail-content">
                  <span className="section-label">
                    {selectedExpert.domain}
                  </span>

                  <h3>{selectedExpert.name}</h3>

                  <span className="expert-detail-designation">
                    {selectedExpert.designation}
                  </span>

                  <p>
                    This section is reserved for the expert&apos;s
                    verified professional biography,
                    academic qualifications, research
                    experience, and contributions to policy
                    development.
                  </p>

                  <div className="expert-detail-meta">
                    <span>
                      <GraduationCap size={18} />
                      Qualifications: To be updated
                    </span>

                    <span>
                      <BookOpen size={18} />
                      Publications: To be updated
                    </span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

        </>
      ) : (
        <ProfilesComingSoon
          id="experts"
          label="Our Professionals"
          title="Expert profiles coming soon"
          text="APRF will introduce the members of its Team of Experts here once their profiles are confirmed."
        />
      )}

      {/* ======================================
          RESEARCH DOMAINS
      ====================================== */}

      <section className="experts-domains-section">
        <div className="container">

          <div className="experts-section-heading">
            <span className="section-label">
              Research Specializations
            </span>

            <h2 className="section-heading">
              Expertise Across
              <span> Research Domains</span>
            </h2>

            <p className="section-description">
              APRF&apos;s research framework addresses
              interconnected economic, social, and
              environmental policy challenges.
            </p>
          </div>

          <div className="experts-domains-grid">
            {domains.map((domain, index) => {
              const Icon = domain.Icon;

              return (
                <motion.button
                  type="button"
                  key={domain.title}
                  className="expert-domain-card"
                  onClick={() => {
                    if (!PROFILES_PUBLISHED) {
                      router.push(DOMAIN_PAGES[domain.title]);
                      return;
                    }
                    setActiveDomain(domain.title);
                    document
                      .getElementById("experts")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      });
                  }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                >
                  <div className="expert-domain-icon">
                    <Icon size={28} strokeWidth={1.7} />
                  </div>

                  <h3>{domain.title}</h3>

                  <p>{domain.description}</p>

                  <span>
                    Explore area
                    <ArrowUpRight size={16} />
                  </span>
                </motion.button>
              );
            })}
          </div>

        </div>
      </section>

      {/* ======================================
          CLOSING
      ====================================== */}

      <section className="experts-closing-section">
        <div className="container">
          <span>Knowledge. Collaboration.</span>

          <h2>Creating Meaningful Impact.</h2>

          <p>
            Advancing research and supporting better policy
            outcomes through interdisciplinary perspectives.
          </p>

          <a href="/contact">
            Connect with APRF
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

    </main>
  );
}
import Image from "next/image";
import { ProfilesComingSoon, ProfilesHeroArt } from "./ProfilesComingSoon";
