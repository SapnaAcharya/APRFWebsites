
"use client";

import { useState } from "react";
import {
  Search,
  FileSearch,
  BookOpen,
  Lightbulb,
  Users,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface ResearchStage {
  number: string;
  title: string;
  description: string;
  details: string;
  focus: string[];
  icon: React.ElementType;
}

const researchStages: ResearchStage[] = [
  {
    number: "01",
    title: "Identify Social Development Challenges",
    description:
      "Understand the social issues and development challenges affecting people and communities.",
    details:
      "Explore challenges and policy questions across education, healthcare, water and sanitation. Consider the needs of different communities and the factors that influence access to essential services.",
    focus: [
      "Education access and quality",
      "Healthcare accessibility",
      "Water and sanitation services",
    ],
    icon: Search,
  },
  {
    number: "02",
    title: "Gather Relevant Evidence",
    description:
      "Collect relevant information to understand existing conditions and policy gaps.",
    details:
      "Bring together relevant research, reports, available data and stakeholder perspectives to build a clearer understanding of social development issues.",
    focus: [
      "Review existing research and reports",
      "Examine available social indicators",
      "Consider community perspectives",
    ],
    icon: FileSearch,
  },
  {
    number: "03",
    title: "Analyse the Policy Context",
    description:
      "Examine existing policies, institutional arrangements and implementation challenges.",
    details:
      "Assess how policies address social development needs, identify potential gaps and examine the roles of institutions involved in delivering essential services.",
    focus: [
      "Review policy frameworks",
      "Understand institutional responsibilities",
      "Identify implementation gaps",
    ],
    icon: BookOpen,
  },
  {
    number: "04",
    title: "Develop Policy Insights",
    description:
      "Translate research and analysis into practical policy perspectives.",
    details:
      "Develop evidence-informed insights that can contribute to discussions about improving social services, strengthening institutions and addressing inequalities.",
    focus: [
      "Identify potential policy responses",
      "Consider inclusive development",
      "Develop practical recommendations",
    ],
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Inform Inclusive Development",
    description:
      "Support informed dialogue and decision-making for stronger social systems.",
    details:
      "Present research insights in accessible formats and encourage constructive engagement among policymakers, institutions, researchers and communities.",
    focus: [
      "Support policy discussions",
      "Encourage stakeholder engagement",
      "Promote inclusive development perspectives",
    ],
    icon: Users,
  },
];

export default function SocialPolicyApproach() {
  const [activeStage, setActiveStage] = useState(0);

  const currentStage = researchStages[activeStage];
  const ActiveIcon = currentStage.icon;
  const progress = ((activeStage + 1) / researchStages.length) * 100;

  const goToPrevious = () => {
    setActiveStage((previous) =>
      previous === 0 ? researchStages.length - 1 : previous - 1
    );
  };

  const goToNext = () => {
    setActiveStage((previous) =>
      previous === researchStages.length - 1 ? 0 : previous + 1
    );
  };

  return (
    <section className="social-approach" id="social-research-approach">
      <div className="container">
        <motion.div
          className="social-approach-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            OUR RESEARCH APPROACH
          </span>

          <h2>
            From Social Challenges to
            <span> Informed Policy Perspectives.</span>
          </h2>

          <p>
            Explore an illustrative journey showing how social development
            challenges can be examined through evidence, policy analysis
            and stakeholder engagement.
          </p>
        </motion.div>

        <div className="social-approach-content">
          <div className="social-approach-timeline">
            <div className="social-approach-progress">
              <motion.div
                className="social-approach-progress-fill"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>

            <div className="social-approach-stages">
              {researchStages.map((stage, index) => {
                const StageIcon = stage.icon;
                const isActive = activeStage === index;
                const isCompleted = index < activeStage;

                return (
                  <button
                    key={stage.number}
                    type="button"
                    className={`social-approach-stage ${
                      isActive ? "active" : ""
                    } ${isCompleted ? "completed" : ""}`}
                    onClick={() => setActiveStage(index)}
                    aria-pressed={isActive}
                  >
                    <span className="social-approach-stage-icon">
                      {isCompleted ? (
                        <CheckCircle2 size={20} />
                      ) : (
                        <StageIcon size={20} />
                      )}
                    </span>

                    <span className="social-approach-stage-text">
                      <span className="social-approach-stage-number">
                        STEP {stage.number}
                      </span>
                      <span className="social-approach-stage-title">
                        {stage.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.number}
              className="social-approach-detail"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="social-approach-detail-top">
                <span className="social-approach-detail-number">
                  {currentStage.number}
                </span>

                <span className="social-approach-detail-icon">
                  <ActiveIcon size={27} />
                </span>
              </div>

              <span className="social-approach-detail-label">
                RESEARCH STAGE {currentStage.number}
              </span>

              <h3>{currentStage.title}</h3>

              <p className="social-approach-detail-description">
                {currentStage.description}
              </p>

              <p className="social-approach-detail-body">
                {currentStage.details}
              </p>

              <div className="social-approach-focus">
                <h4>Areas of consideration</h4>

                <ul>
                  {currentStage.focus.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={17} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="social-approach-controls">
                <span>
                  {String(activeStage + 1).padStart(2, "0")} / 05
                </span>

                <div>
                  <button
                    type="button"
                    onClick={goToPrevious}
                    aria-label="Previous research stage"
                  >
                    <ArrowLeft size={19} />
                  </button>

                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next research stage"
                  >
                    <ArrowRight size={19} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="social-approach-note">
          The stages shown offer one way to think about policy research;
          the methods used depend on the research question and available
          evidence.
        </p>
      </div>
    </section>
  );
}
