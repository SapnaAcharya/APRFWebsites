
import {
  Newspaper,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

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
          <div className="aprf-bulletin-highlight-symbol">
            <Newspaper size={27} />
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

        <div className="aprf-bulletin-highlight-footer">
          <span>
            Stay connected with APRF&apos;s research and activities.
          </span>

          <a href="/contact" className="text-button">
            Contact APRF <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
