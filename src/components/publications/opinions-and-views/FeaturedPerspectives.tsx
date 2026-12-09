
import { ArrowUpRight, Quote } from "lucide-react";

export default function FeaturedPerspectives() {
  return (
    <section className="opinions-featured">
      <div className="container">
        <div className="opinions-featured-heading">
          <div>
            <span className="section-label">
              EDITORIAL SPOTLIGHT
            </span>

            <h2 className="section-heading">
              Featured{" "}
              <span className="green-text">Perspectives</span>
            </h2>
          </div>

          <p className="section-description">
            A space for selected opinions, commentary, and
            perspectives on important policy and development issues.
          </p>
        </div>

        <div className="opinions-featured-empty">
          <div className="opinions-featured-decoration">
            <Quote size={34} />
          </div>

          <span>FEATURED CONTRIBUTIONS</span>

          <h3>New Perspectives Coming Soon</h3>

          <p>
            Featured opinion pieces and expert perspectives will
            appear here as verified contributions become available.
          </p>

          <a href="#opinion-library">
            Explore the Opinion Library
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
