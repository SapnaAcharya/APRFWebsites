
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Database,
  ChartNoAxesCombined,
  Lightbulb,
  Sprout,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const researchSteps = [
  {
    number: "01",
    title: "Identify Challenges",
    shortTitle: "Identify",
    description:
      "Understand the emerging challenges, development priorities, and policy questions that affect communities and institutions.",
    detail:
      "Research begins by identifying important questions and understanding the economic, social, and environmental context behind them.",
    activities: [
      "Recognizing development challenges",
      "Understanding research priorities",
      "Defining relevant policy questions",
    ],
    Icon: Search,
  },
  {
    number: "02",
    title: "Collect Evidence",
    shortTitle: "Investigate",
    description:
      "Gather relevant information and examine evidence to develop a clearer understanding of the issues.",
    detail:
      "Evidence collection helps establish a foundation for research through information gathering, data examination, and different perspectives.",
    activities: [
      "Gathering relevant information",
      "Examining available data",
      "Understanding stakeholder perspectives",
    ],
    Icon: Database,
  },
  {
    number: "03",
    title: "Analyze Policies",
    shortTitle: "Analyze",
    description:
      "Examine existing policies, institutional conditions, and possible approaches to address identified challenges.",
    detail:
      "Policy analysis provides a structured way to understand existing approaches, assess challenges, and explore possible policy alternatives.",
    activities: [
      "Reviewing existing policies",
      "Examining policy gaps",
      "Evaluating possible approaches",
    ],
    Icon: ChartNoAxesCombined,
  },
  {
    number: "04",
    title: "Develop Recommendations",
    shortTitle: "Recommend",
    description:
      "Translate research findings into meaningful insights and potential recommendations for policy discussions.",
    detail:
      "Research findings can inform recommendations that contribute to policy dialogue, decision-making, and practical discussions.",
    activities: [
      "Interpreting research findings",
      "Identifying potential solutions",
      "Preparing policy recommendations",
    ],
    Icon: Lightbulb,
  },
  {
    number: "05",
    title: "Inform Development",
    shortTitle: "Impact",
    description:
      "Contribute research insights to informed discussions and long-term development priorities.",
    detail:
      "The ultimate purpose of this illustrative journey is to connect research knowledge with policy discussions and sustainable development.",
    activities: [
      "Supporting informed dialogue",
      "Sharing research insights",
      "Contributing to development discussions",
    ],
    Icon: Sprout,
  },
];

export default function ResearchApproach() {
  const [activeStep, setActiveStep] = useState(0);

  const selectedStep = researchSteps[activeStep];
  const ActiveIcon = selectedStep.Icon;

  return (
    <section className="research-approach" id="research-approach">
      <div className="research-approach-container">

        {/* Section Heading */}
        <motion.div
          className="research-approach-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="research-approach-label">
            <span />
            OUR RESEARCH APPROACH
          </div>

          <div className="research-approach-heading-grid">
            <h2>
              From Research
              <br />
              <span>to Meaningful Impact.</span>
            </h2>

            <p>
              Explore an illustrative journey showing how
              research questions, evidence, and policy insights
              can contribute to informed development discussions.
            </p>
          </div>
        </motion.div>

        {/* Research Journey */}
        <div className="research-journey">

          <div className="research-journey-track">
            <div className="research-journey-progress" />

            {researchSteps.map((step, index) => {
              const Icon = step.Icon;
              const isActive = activeStep === index;
              const isCompleted = index < activeStep;

              return (
                <button
                  key={step.number}
                  type="button"
                  className={`research-journey-step ${
                    isActive ? "active" : ""
                  } ${isCompleted ? "completed" : ""}`}
                  onClick={() => setActiveStep(index)}
                  aria-pressed={isActive}
                  aria-label={`View stage ${step.number}: ${step.title}`}
                >
                  <span className="research-journey-icon">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>

                  <span className="research-journey-number">
                    {step.number}
                  </span>

                  <span className="research-journey-title">
                    {step.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Step Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedStep.number}
              className="research-approach-detail"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <div className="research-approach-detail-left">
                <div className="research-approach-detail-icon">
                  <ActiveIcon size={34} strokeWidth={1.5} />
                </div>

                <span className="research-approach-detail-number">
                  STAGE {selectedStep.number}
                </span>

                <h3>{selectedStep.title}</h3>

                <p>{selectedStep.description}</p>
              </div>

              <div className="research-approach-detail-right">
                <span className="research-approach-detail-label">
                  WHAT THIS STAGE INVOLVES
                </span>

                <p>{selectedStep.detail}</p>

                <ul>
                  {selectedStep.activities.map((activity) => (
                    <li key={activity}>
                      <CheckCircle2 size={17} />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="research-approach-navigation">
            <span>
              Stage {activeStep + 1} of {researchSteps.length}
            </span>

            <div className="research-approach-navigation-actions">
              <button
                type="button"
                onClick={() =>
                  setActiveStep((current) => Math.max(0, current - 1))
                }
                disabled={activeStep === 0}
              >
                Previous
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveStep((current) =>
                    Math.min(researchSteps.length - 1, current + 1)
                  )
                }
                disabled={activeStep === researchSteps.length - 1}
              >
                Next Stage
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Closing Statement */}
        <motion.div
          className="research-approach-statement"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span>THE BIGGER PICTURE</span>
            <h3>
              Research creates understanding.
              <br />
              Evidence informs better decisions.
            </h3>
          </div>

          <ArrowUpRight size={30} strokeWidth={1.4} />
        </motion.div>

      </div>
    </section>
  );
}
