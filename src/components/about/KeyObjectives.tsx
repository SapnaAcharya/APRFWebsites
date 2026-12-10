
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileSearch,
  TrendingUp,
  BriefcaseBusiness,
  GraduationCap,
  MessagesSquare,
  BookOpen,
  Handshake,
  ArrowUpRight,
} from "lucide-react";

export const objectives = [
  {
    id: "policy-research",
    number: "01",
    title: "Policy Research",
    description: "In-depth research for better policies.",
    detail:
      "Conducting comprehensive and innovative research projects to analyze existing policies, identify structural gaps, and recommend solutions to influence economic, social, and environmental policy decisions. The foundation also facilitates policy formulation through stakeholder engagement and actionable implementation strategies.",
    Icon: FileSearch,
    color: "blue",
  },
  {
    id: "market-research",
    number: "02",
    title: "Market Research",
    description: "Understanding markets for informed decisions.",
    detail:
      "Delivering valuable market insight to businesses and organizations by analyzing market trends, consumer behavior, and competitive dynamics to assist in strategic operational decision-making.",
    Icon: TrendingUp,
    color: "purple",
  },
  {
    id: "consulting-services",
    number: "03",
    title: "Consulting Services",
    description: "Expert guidance for policy and development.",
    detail:
      "Offering specialist consulting to government and non-government agencies. This encompasses preparing long/short term plan and policy, conducting quality research, reviewing organizational documentation, executing monitoring and evaluation systems and designing execution roadmaps/guidelines.",
    Icon: BriefcaseBusiness,
    color: "rose",
  },
  {
    id: "capacity-development",
    number: "04",
    title: "Capacity Development",
    description: "Empowering people with knowledge and skills.",
    detail:
      "Designing and hosting training programs to upgrade the knowledge and skills of individuals and organizations in thematic areas related to policy research; specifically targeting economic, environmental and social policy dynamics.",
    Icon: GraduationCap,
    color: "green",
  },
  {
    id: "policy-discourse",
    number: "05",
    title: "Policy Discourse",
    description: "Facilitating meaningful dialogue and debate.",
    detail:
      "Organizing collaborative forums including conferences, seminars, workshops and round-table discussions to unite policymakers, domain experts and public stakeholders to actively debate and resolve critical policy issues.",
    Icon: MessagesSquare,
    color: "teal",
  },
  {
    id: "research-publications",
    number: "06",
    title: "Research and Publications",
    description: "Sharing knowledge for a better tomorrow.",
    detail:
      "Producing and widely disseminating research reports, articles, policy briefs, annual report, bulletin that actively shape public and academic discourse.",
    Icon: BookOpen,
    color: "gold",
  },
  {
    id: "collaboration-partnerships",
    number: "07",
    title: "Collaboration and Partnerships",
    description: "Building strong networks for greater impact.",
    detail:
      "Working in synergy with academic institutions, government agencies, research organizations and industry experts to champion interdisciplinary policy innovation.",
    Icon: Handshake,
    color: "indigo",
  },
];

export default function KeyObjectives() {
  const [activeId, setActiveId] = useState("policy-research");

  const activeObjective =
    objectives.find((item) => item.id === activeId) || objectives[0];

  const ActiveIcon = activeObjective.Icon;

  return (
    <section className="key-objectives-section" id="objectives">
      <div className="container">
        <motion.div
          className="key-objectives-heading"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-label">Our Key Objectives</span>

          <h2 className="section-heading">
            Seven Pathways for <span>Lasting Impact</span>
          </h2>

          <p className="section-description">
            Through our key objectives, APRF advances evidence-based research
            and policy solutions.
          </p>
        </motion.div>

        <div className="objectives-experience">
          <div className="objectives-list">
            {objectives.map((objective, index) => {
              const Icon = objective.Icon;
              const isActive = activeId === objective.id;

              return (
                <motion.button
                  key={objective.id}
                  type="button"
                  className={`objective-item objective-${objective.color} ${
                    isActive ? "is-active" : ""
                  }`}
                  onClick={() => setActiveId(objective.id)}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -15 : 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  aria-pressed={isActive}
                >
                  <span className="objective-number">{objective.number}</span>

                  <span className="objective-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>

                  <span className="objective-item-text">
                    <strong>{objective.title}</strong>
                    <small>{objective.description}</small>
                  </span>

                  <ArrowUpRight
                    className="objective-arrow"
                    size={18}
                  />
                </motion.button>
              );
            })}
          </div>

          <div className="objective-detail-area">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeObjective.id}
                className={`objective-detail-card objective-${activeObjective.color}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div className="objective-detail-top">
                  <span className="objective-detail-number">
                    OBJECTIVE {activeObjective.number}
                  </span>
                  <span className="objective-detail-label">
                    Our Key Objectives
                  </span>
                </div>

                <div className="objective-detail-icon">
                  <ActiveIcon size={38} strokeWidth={1.6} />
                </div>

                <h3>{activeObjective.title}</h3>

                <p>{activeObjective.detail}</p>

                <div className="objective-detail-bottom">
                  <span>One of seven pathways for lasting impact</span>
                  <span className="objective-detail-count">
                    {activeObjective.number} / 07
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="objective-navigation-hint">
              <span className="objective-hint-line" />
              Select an objective to explore
            </div>
          </div>
        </div>

        <motion.div
          className="objectives-closing"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="objectives-closing-line" />
          <div className="objectives-closing-content">
            <span>Research Today.</span>
            <strong>A Better Tomorrow.</strong>
          </div>
          <div className="objectives-closing-line" />
        </motion.div>
      </div>
    </section>
  );
}
