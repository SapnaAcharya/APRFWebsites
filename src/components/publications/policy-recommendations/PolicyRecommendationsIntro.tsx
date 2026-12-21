
import {
  Search,
  BarChart3,
  Compass,
  ArrowUpRight,
} from "lucide-react";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/* One icon per step, in order */
const STEP_ICONS = [Search, BarChart3, Compass];

export default function PolicyRecommendationsIntro({ text }: { text: PublicationsText["policyRecommendations"]["intro"] }) {
  return (
    <section className="section policy-rec-intro">
      <div className="container">
        <div className="policy-rec-intro-grid">
          <div className="policy-rec-intro-heading">
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>

            <p className="policy-rec-intro-lead">{text.lead}</p>
          </div>

          <div className="policy-rec-intro-content">
            {text.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <a
              href="#recommendation-domains"
              className="policy-rec-intro-link"
            >
              {text.linkText}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="policy-rec-process">
          <div className="policy-rec-process-heading">
            <span className="section-label">{text.processLabel}</span>

            <h3>{text.processHeading}</h3>
          </div>

          <div className="policy-rec-process-grid">
            {text.steps.map((step, index) => {
              const Icon = STEP_ICONS[index % STEP_ICONS.length];
              const number = String(index + 1).padStart(2, "0");

              return (
                <article
                  className="policy-rec-process-card"
                  key={index}
                >
                  <div className="policy-rec-process-top">
                    <span>{number}</span>

                    <div className="policy-rec-process-icon">
                      <Icon size={23} />
                    </div>
                  </div>

                  <h4>{step.title}</h4>

                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>

          <p className="policy-rec-process-note">{text.processNote}</p>
        </div>
      </div>
    </section>
  );
}
