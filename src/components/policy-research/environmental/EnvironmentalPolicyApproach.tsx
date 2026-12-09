
"use client";

import { useState } from "react";
import type { ElementType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CloudSun,
  FileSearch,
  Lightbulb,
  Search,
  Sprout,
} from "lucide-react";

interface ResearchStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  activities: string[];
  icon: ElementType;
}

const researchStages: ResearchStage[] = [
  {
    number: "01",
    title: "Identify Environmental Challenges",
    subtitle: "Understand the context",
    description:
      "Explore environmental challenges and understand the social, economic, and institutional contexts in which they emerge.",
    activities: [
      "Identify relevant environmental concerns",
      "Understand affected communities and sectors",
      "Explore existing policy and institutional contexts",
    ],
    icon: Search,
  },
  {
    number: "02",
    title: "Gather Relevant Evidence",
    subtitle: "Build an evidence base",
    description:
      "Bring together relevant information and research materials to develop a clearer understanding of environmental issues and their wider implications.",
    activities: [
      "Review relevant research and publications",
      "Identify available environmental information",
      "Consider stakeholder perspectives",
    ],
    icon: FileSearch,
  },
  {
    number: "03",
    title: "Analyse Policy Context",
    subtitle: "Examine policy responses",
    description:
      "Consider existing policy approaches, institutional arrangements, and implementation challenges related to environmental sustainability.",
    activities: [
      "Review relevant policies and frameworks",
      "Examine institutional and implementation gaps",
      "Consider national and international perspectives",
    ],
    icon: CloudSun,
  },
  {
    number: "04",
    title: "Develop Policy Insights",
    subtitle: "Explore practical perspectives",
    description:
      "Use the available evidence and policy analysis to identify potential opportunities and develop informed policy perspectives.",
    activities: [
      "Identify potential policy options",
      "Consider environmental and development priorities",
      "Develop evidence-informed recommendations",
    ],
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Inform Sustainable Development",
    subtitle: "Connect insights with action",
    description:
      "Present research insights in accessible ways that can contribute to policy discussions, institutional learning, and sustainable development.",
    activities: [
      "Communicate research findings",
      "Support informed policy dialogue",
      "Encourage collaboration and knowledge sharing",
    ],
    icon: Sprout,
  },
];

export default function EnvironmentalPolicyApproach() {
  const [activeStage, setActiveStage] = useState(0);

  const currentStage = researchStages[activeStage];

  const goToStage = (index: number) => {
    setActiveStage(
      Math.max(0, Math.min(index, researchStages.length - 1))
    );
  };

  const ActiveIcon = currentStage.icon;

  return (
    <section
      className="environmental-approach"
      id="environmental-approach"
    >
      <div className="container">
        <motion.div
          className="environmental-approach-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <Sprout size={16} />
            OUR RESEARCH JOURNEY
          </span>

          <h2>
            From Environmental Challenges
            <span> to Informed Policy Perspectives.</span>
          </h2>

          <p>
            Explore an illustrative journey showing how environmental
            challenges can be examined through evidence, policy analysis,
            and informed perspectives.
          </p>
        </motion.div>

        <div className="environmental-approach-content">
          <div className="environmental-approach-timeline">
            <div className="environmental-approach-timeline-line">
              <motion.div
                className="environmental-approach-timeline-progress"
                animate={{
                  width: `${(activeStage / (researchStages.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.4 }}
              />
            </div>

            <div className="environmental-approach-stages">
              {researchStages.map((stage, index) => {
                const Icon = stage.icon;
                const isActive = activeStage === index;
                const isCompleted = activeStage > index;

                return (
                  <button
                    key={stage.number}
                    type="button"
                    className={`environmental-approach-stage ${
                      isActive ? "active" : ""
                    } ${isCompleted ? "completed" : ""}`}
                    onClick={() => goToStage(index)}
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`Stage ${stage.number}: ${stage.title}`}
                  >
                    <span className="environmental-approach-stage-icon">
                      {isCompleted ? (
                        <CheckCircle2 size={20} />
                      ) : (
                        <Icon size={20} />
                      )}
                    </span>

                    <span className="environmental-approach-stage-number">
                      STAGE {stage.number}
                    </span>

                    <strong>{stage.title}</strong>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="environmental-approach-detail">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.number}
                className="environmental-approach-detail-inner"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="environmental-approach-detail-top">
                  <span>0{activeStage + 1}</span>
                  <div />
                  <small>ENVIRONMENTAL RESEARCH JOURNEY</small>
                </div>

                <div className="environmental-approach-detail-icon">
                  <ActiveIcon size={30} />
                </div>

                <span className="environmental-approach-subtitle">
                  {currentStage.subtitle}
                </span>

                <h3>{currentStage.title}</h3>

                <p className="environmental-approach-description">
                  {currentStage.description}
                </p>

                <div className="environmental-approach-activities">
                  <h4>Key activities</h4>

                  {currentStage.activities.map((activity) => (
                    <div
                      key={activity}
                      className="environmental-approach-activity"
                    >
                      <CheckCircle2 size={17} />
                      <span>{activity}</span>
                    </div>
                  ))}
                </div>

                <div className="environmental-approach-navigation">
                  <button
                    type="button"
                    onClick={() => goToStage(activeStage - 1)}
                    disabled={activeStage === 0}
                    aria-label="Previous stage"
                  >
                    <ArrowLeft size={17} />
                    Previous
                  </button>

                  <span>
                    {activeStage + 1} / {researchStages.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => goToStage(activeStage + 1)}
                    disabled={activeStage === researchStages.length - 1}
                    aria-label="Next stage"
                  >
                    Next
                    <ArrowRight size={17} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="environmental-approach-note">
          The stages shown offer one way to think about policy research;
          the methods used depend on the research question and available
          evidence.
        </p>
      </div>
    </section>
  );
}
