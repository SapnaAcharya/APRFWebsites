
import { CalendarDays } from "lucide-react";

export default function BulletinHighlights() {
  return (
    <section className="section aprf-bulletin-highlights">
      <div className="container">
        <div className="aprf-bulletin-section-heading">
          <div>
            <span className="section-label">
              FROM THE FOUNDATION
            </span>

            <h2 className="section-heading">
              Institutional <span className="green-text">Highlights.</span>
            </h2>

            <p className="section-description">
              Updates, activities, and developments from the
              Foundation.
            </p>
          </div>
        </div>

        <div className="aprf-bulletin-highlights-empty">
          <div className="abh-board" aria-hidden="true">
            {["economic", "social", "environmental"].map((tone) => (
              <span key={tone} className={`abh-card tone-${tone}`}>
                <i />
                <b />
                <b />
              </span>
            ))}
          </div>

          <div>
            <h3>Updates and Highlights Coming Soon</h3>

            <p>
              Verified institutional news, events, announcements,
              and research-related highlights will appear here.
            </p>
          </div>

          <div className="aprf-bulletin-highlight-meta">
            <CalendarDays size={16} />
            <span>Institutional Updates</span>
          </div>
        </div>
      </div>
    </section>
  );
}
